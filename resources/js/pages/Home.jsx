//import { TechSelector } from '@/components/tech-selector';
//import { QuestSelector } from '@/components/quest-selector';
import SiteLayout from '@/layouts/SiteLayout';

export default function Home({ items, selected, quests }) {
        return (
                <section className="mx-auto w-full max-w-3xl bg-white p-6 dark:bg-black">
                        <main className="flex w-full max-w-3xl flex-1 flex-col items-center justify-between bg-white px-16 py-32 sm:items-start dark:bg-black">
                                <h3 className="text-xl font-bold">Tech selector</h3>
                        </main>
                </section>
        );
}

Home.layout = (page) => <SiteLayout>{page}</SiteLayout>;
