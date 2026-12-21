import { auth } from '@/auth';
import { TechSelector } from '@/components/tech-selector';
import { QuestSelector } from '@/components/quest-selector';
import { redirect } from 'next/navigation';
import { connectDB, db } from '@/lib/db';
import { Quest } from '@/lib/Models';
import { getQuests, getTechs } from '../actions';

/**
 * No place like home..
 *
 * Over here we need a tech selector
 * After selecting tech we show the quests that are available for the selected techs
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

        const {items, selections} = await getTechs(githubId);

        const selected = selections.map(({ tech }) => tech);

        const quests: Quest[] = selected.length
                        ? (await getQuests(selected)).map((quest) => ({
                                ...quest,
                                name: quest.title,
                                tracks: quest.paths,
                        } as unknown as Quest))
                        : [];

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

                                <QuestSelector 
                                        quests={quests} 
                                        selected={selected} 
                                />
                        </main>
                </section>
        );
}
