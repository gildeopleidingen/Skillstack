import "dotenv/config";
import { connectDB, db } from "@/lib/db";

const quest = [
        {
                uuid: "e1a1c5e3-1289-751b-9245-7729380c79f8",
                name: "Hello programmer quest",
                slug: "hello-programmer",
        },
        {
                uuid: "e1a1c5e3-1289-751b-9245-7729380c79f7",
                name: "Python foundations",
                slug: "python-foundations",
        },
        {
                uuid: "e1a1c5e3-1289-751b-9245-7729380c79f6",
                name: "JavaScript essentials",
                slug: "javascript-essentials",
        },
        {
                uuid: "e1a1c5e3-1289-751b-9245-7729380c79f5",
                name: "Modern web with TypeScript",
                slug: "typescript-web",
        },
        {
                uuid: "e1a1c5e3-1289-751b-9245-7729380c79f4",
                name: "Programming fundamentals",
                slug: "programming-fundamentals",
        },
] as const;

const questTech = [
        {
                quest_uuid: "e1a1c5e3-1289-751b-9245-7729380c79f8",
                tech_slug: "python",
        },
        {
                quest_uuid: "e1a1c5e3-1289-751b-9245-7729380c79f8",
                tech_slug: "cpp",
        },
        {
                quest_uuid: "e1a1c5e3-1289-751b-9245-7729380c79f7",
                tech_slug: "python",
        },
        {
                quest_uuid: "e1a1c5e3-1289-751b-9245-7729380c79f6",
                tech_slug: "javascript",
        },
        {
                quest_uuid: "e1a1c5e3-1289-751b-9245-7729380c79f5",
                tech_slug: "javascript",
        },
        {
                quest_uuid: "e1a1c5e3-1289-751b-9245-7729380c79f5",
                tech_slug: "typescript",
        },
        {
                quest_uuid: "e1a1c5e3-1289-751b-9245-7729380c79f4",
                tech_slug: "Programming Fundamentals",
        },
] as const;

const questNodes = [
        {
                uuid: "a2a1c5e3-1289-751b-9245-7729380c7901",
                quest_uuid: "e1a1c5e3-1289-751b-9245-7729380c79f8",
                parent_uuid: null,
                position: 1,
                node_type: "section",
                title: "Getting started",
                assignment_uuid: null,
        },
        {
                uuid: "a2a1c5e3-1289-751b-9245-7729380c7902",
                quest_uuid: "e1a1c5e3-1289-751b-9245-7729380c79f8",
                parent_uuid: "a2a1c5e3-1289-751b-9245-7729380c7901",
                position: 1,
                node_type: "lesson",
                title: "What is programming?",
                assignment_uuid: null,
        },
        {
                uuid: "a2a1c5e3-1289-751b-9245-7729380c7903",
                quest_uuid: "e1a1c5e3-1289-751b-9245-7729380c79f8",
                parent_uuid: "a2a1c5e3-1289-751b-9245-7729380c7901",
                position: 2,
                node_type: "assignment",
                title: "Say hello to the world",
                assignment_uuid: "01a1c5e3-1289-751b-9245-7729380c79f9",
        },
        {
                uuid: "a2a1c5e3-1289-751b-9245-7729380c7904",
                quest_uuid: "e1a1c5e3-1289-751b-9245-7729380c79f8",
                parent_uuid: null,
                position: 2,
                node_type: "section",
                title: "Core concepts",
                assignment_uuid: null,
        },
        {
                uuid: "a2a1c5e3-1289-751b-9245-7729380c7905",
                quest_uuid: "e1a1c5e3-1289-751b-9245-7729380c79f8",
                parent_uuid: "a2a1c5e3-1289-751b-9245-7729380c7904",
                position: 1,
                node_type: "section",
                title: "Working with strings",
                assignment_uuid: null,
        },
        {
                uuid: "a2a1c5e3-1289-751b-9245-7729380c7906",
                quest_uuid: "e1a1c5e3-1289-751b-9245-7729380c79f8",
                parent_uuid: "a2a1c5e3-1289-751b-9245-7729380c7905",
                position: 1,
                node_type: "assignment",
                title: "Build an A1Z26 cipher",
                assignment_uuid: "01a1c5e3-1289-751b-9245-7729380c79d8",
        },
        {
                uuid: "a2a1c5e3-1289-751b-9245-7729380c7907",
                quest_uuid: "e1a1c5e3-1289-751b-9245-7729380c79f8",
                parent_uuid: "a2a1c5e3-1289-751b-9245-7729380c7904",
                position: 2,
                node_type: "assignment",
                title: "Print Hello World in C++",
                assignment_uuid: "01a1c5e3-1289-751b-9245-7729380c79d9",
        },
        {
                uuid: "a2a1c5e3-1289-751b-9245-7729380c7908",
                quest_uuid: "e1a1c5e3-1289-751b-9245-7729380c79f8",
                parent_uuid: null,
                position: 3,
                node_type: "section",
                title: "Final challenge",
                assignment_uuid: null,
        },
        {
                uuid: "a2a1c5e3-1289-751b-9245-7729380c7909",
                quest_uuid: "e1a1c5e3-1289-751b-9245-7729380c79f8",
                parent_uuid: "a2a1c5e3-1289-751b-9245-7729380c7908",
                position: 1,
                node_type: "assignment",
                title: "Build a password vault",
                assignment_uuid: "01a1c5e3-1289-751b-9245-7729380c79aa",
        },
        {
                uuid: "a2a1c5e3-1289-751b-9245-7729380c7910",
                quest_uuid: "e1a1c5e3-1289-751b-9245-7729380c79f7",
                parent_uuid: null,
                position: 1,
                node_type: "section",
                title: "Start here",
                assignment_uuid: null,
        },
        {
                uuid: "a2a1c5e3-1289-751b-9245-7729380c7911",
                quest_uuid: "e1a1c5e3-1289-751b-9245-7729380c79f7",
                parent_uuid: "a2a1c5e3-1289-751b-9245-7729380c7910",
                position: 1,
                node_type: "assignment",
                title: "Say hello to the world",
                assignment_uuid: "01a1c5e3-1289-751b-9245-7729380c79f9",
        },
        {
                uuid: "a2a1c5e3-1289-751b-9245-7729380c7912",
                quest_uuid: "e1a1c5e3-1289-751b-9245-7729380c79f7",
                parent_uuid: null,
                position: 2,
                node_type: "section",
                title: "Text processing",
                assignment_uuid: null,
        },
        {
                uuid: "a2a1c5e3-1289-751b-9245-7729380c7913",
                quest_uuid: "e1a1c5e3-1289-751b-9245-7729380c79f7",
                parent_uuid: "a2a1c5e3-1289-751b-9245-7729380c7912",
                position: 1,
                node_type: "assignment",
                title: "Build an A1Z26 cipher",
                assignment_uuid: "01a1c5e3-1289-751b-9245-7729380c79d8",
        },
] as const;

const track = [
        {
                uuid: "e1a1c5e2-1289-751b-9245-7729380c79f8",
                name: "Hello programmer lvl1",
                quest_uuid: "e1a1c5e3-1289-751b-9245-7729380c79f8",
                order: 1
        },
        {
                uuid: "e1a1c5e2-1289-751b-9245-7729380c79f9",
                name: "Hello programmer lvl2",
                quest_uuid: "e1a1c5e3-1289-751b-9245-7729380c79f8",
                order: 2
        },
];

const path = [
        {
                uuid: "c4a1c5e2-1289-751b-9245-7729380c79f9",
                track_uuid: "e1a1c5e2-1289-751b-9245-7729380c79f8",
                assignment_uuid: "01a1c5e3-1289-751b-9245-7729380c79d9",
                order: 1
        },
        {
                uuid: "c4a1c5e2-1289-751b-9245-7729380c79f8",
                track_uuid: "e1a1c5e2-1289-751b-9245-7729380c79f8",
                assignment_uuid: "01a1c5e3-1289-751b-9245-7729380c79d8",
                order: 2
        },
];

export default async function questSeed(): Promise<void> {
        await connectDB();
        for (const d of quest) {
                await db.quest.upsert({
                        where: { uuid: d.uuid },
                        create: d,
                        update: {},
                });
        }

        for (const d of quest) {
                const techs = questTech
                        .filter(relation => relation.quest_uuid === d.uuid)
                        .map(relation => ({ slug: relation.tech_slug }));

                await db.quest.update({
                        where: { uuid: d.uuid },
                        data: {
                                techs: { set: techs },
                        },
                });
        }

        for (const d of questNodes) {
                await db.quest_node.upsert({
                        where: { uuid: d.uuid },
                        create: d,
                        update: {
                                quest_uuid: d.quest_uuid,
                                parent_uuid: d.parent_uuid,
                                position: d.position,
                                node_type: d.node_type,
                                title: d.title,
                                assignment_uuid: d.assignment_uuid,
                        },
                });
        }

        for (const d of track) {
                await db.track.upsert({
                        where: { uuid: d.uuid },
                        create: d,
                        update: {},
                });
        }

        for (const d of path) {
                await db.path.upsert({
                        where: { uuid: d.uuid },
                        create: d,
                        update: {},
                });
        }
}
