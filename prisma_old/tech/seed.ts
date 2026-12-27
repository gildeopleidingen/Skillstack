import 'dotenv/config';
import { connectDB, db } from '@/lib/db';

const tech = [
        {
                slug: 'python',
                name: 'Python'
        },
        {
                slug: 'cpp',
                name: 'C++'
        },
        {
                slug: 'javascript',
                name: 'JavaScript'
        },
        {
                slug: 'typescript',
                name: 'TypeScript'
        },
        {
                slug: 'Programming Fundamentals',
                name: 'Programming Fundamentals'
        }
];

export default async function techSeed(): Promise<void> {
        await connectDB();
        for (const d of tech) {
                await db.tech.upsert({
                        where: { slug: d.slug },
                        create: d,
                        update: {}
                });
        }
}
