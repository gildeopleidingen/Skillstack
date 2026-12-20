'use server';

import { auth } from '@/auth';
import { db, connectDB } from '@/lib/db';

export async function getCategories() {
        await connectDB();

        const categories = await db.assignment.findMany();

        return categories;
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
