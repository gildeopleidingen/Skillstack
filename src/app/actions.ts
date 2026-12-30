'use server';
import { auth } from '@/auth';
import { db, connectDB } from '@/lib/db';
import type { Tech }  from "@/lib/Models";
/// import type { Tech } from "../generated/models";
// import type { User } from "../generated/models";

export async function getCategories() {
        await connectDB();
        const categories = await db.assignment.findMany();
        return categories;
}

export async function getTechs(githubId: number) {
        await connectDB();

        // Fetch all tech items and the user's selected techs in parallel
        const [items, selections] = await Promise.all([
                db.tech.findMany(),
                db.userTechSelection.findMany({
                        where: { user_github_id: githubId },
                        include: { tech: true }
                })
        ]);

        return { items, selections };
}

export async function getQuests(selected: Tech[]) {
        await connectDB();

        const quests = await db.quest.findMany({
                where: {
                        techs: {
                                some: {
                                        slug: {
                                                in: selected.map(tech => tech.slug),
                                        },
                                },
                        },
                },
        });

        return quests;
}

export async function getQuestData(slug: string) {
        await connectDB();
        
        // So overhere we need the quest logic
        const quest = await db.quest.findMany({
                where: {slug},
        });

        const q = quest[0];

        const questData = await db.quest.findUnique({
                where: { uuid: q.uuid },
                include: {
                        nodes: {
                                include: {
                                        assignment: true,
                                        parent: true,
                                        children: true,
                                },
                                orderBy: { position: "asc" },
                        }
                }
        });

        return questData;
}

export async function saveTech(selectedSlugs: string[]) {
        const session = await auth();

        if (!session?.user?.id) {
                throw new Error('Unauthorized');
        }

        const githubId = Number(session.user.id);
        if (!Number.isSafeInteger(githubId)) {
                throw new Error('Invalid user ID');
        }

        if (
                !Array.isArray(selectedSlugs) ||
                !selectedSlugs.every(slug => typeof slug === 'string')
        ) {
                throw new Error('Invalid technology selection');
        }

        await connectDB();

        // Remove duplicates and reject slugs that don't exist.
        const uniqueSlugs = [...new Set(selectedSlugs)];
        const techs = await db.tech.findMany({
                where: { slug: { in: uniqueSlugs } },
                select: { slug: true }
        });

        if (techs.length !== uniqueSlugs.length) {
                throw new Error('One or more technologies are invalid');
        }

        await db.$transaction(async tx => {
                await tx.userTechSelection.deleteMany({
                        where: { user_github_id: githubId }
                });

                if (uniqueSlugs.length > 0) {
                        await tx.userTechSelection.createMany({
                                data: uniqueSlugs.map(slug => ({
                                        user_github_id: githubId,
                                        tech_slug: slug
                                }))
                        });
                }
        });

        return { success: true };
}
