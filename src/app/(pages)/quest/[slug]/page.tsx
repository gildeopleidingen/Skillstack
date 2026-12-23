// quest
import { getQuestData } from '@/app/actions';

type QuestPageProp = {
        params: QuestPageParam;
}

type QuestPageParam = {
        slug: string
} 

const QuestPage = async (props: QuestPageProp) => 
{
        // Get Slug
        const p:QuestPageParam = await props?.params;
        console.log(
                'app/(site)/quest/[slug]/page.tsx -- quest -- slug: ',
                p.slug
        );
        if (!p || !p.slug) {
                throw new Error('Missing slug');
        }

        const questData = await getQuestData(p.slug);
        console.log(
                'app/(site)/quest/[slug]/page.tsx -- quest -- questData: ',
                questData
        );

        return (
                <div className='flex flex-1 flex-col items-center justify-center bg-zinc-50 dark:bg-black'>
                        <main className='w-full max-w-3xl bg-white px-6 py-16 sm:px-16 dark:bg-black'>
                {questData?.name}
                <ul className="quest-tree">
                {
                        questData?.nodes.map(n => (
                                <li key={n.uuid} className="quest-node">
                                        {n.node_type} -- {n.title}
                                </li>
                        ))
                }
                </ul>

                        </main>
                </div>
        );
}

export default QuestPage;
