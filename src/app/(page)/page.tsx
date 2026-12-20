import { auth } from '@/auth';
import { TechSelector } from '@/components/tech-selector';
import { redirect } from 'next/navigation';
import { connectDB, db } from '@/lib/db';

/**
 * No place like home..
 *
 * Over here we need a tech selector
 **/
export default async function Home() {
        const session = await auth();

        if (!session?.user?.id) {
                redirect('/login');
        }

        const githubId = Number(session.user.id);
        if (!Number.isSafeInteger(githubId)) {
                throw new Error('Invalid user ID in session');
        }

        await connectDB();

        // Fetch all tech items and the user's selected techs in parallel
        const [items, selections] = await Promise.all([
                db.tech.findMany(),
                db.userTechSelection.findMany({
                        where: { user_github_id: githubId },
                        include: { tech: true }
                })
        ]);

        const selected = selections.map(({ tech }) => tech);

        return (
                <section className='mx-auto w-full max-w-3xl bg-white p-6 dark:bg-black'>
                        <main className='flex w-full max-w-3xl flex-1 flex-col items-center justify-between bg-white px-16 py-32 sm:items-start dark:bg-black'>
                                <h3 className='text-xl font-bold'>
                                        Tech selector
                                </h3>

                                <TechSelector
                                        items={items}
                                        selected={selected}
                                />
                        </main>
                </section>
        );
}
