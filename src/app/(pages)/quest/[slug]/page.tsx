// quest
import { getQuestData } from '@/app/actions';

export default async function quest({ params }) {
        // Get Slug
        const p = await params;
        console.log(
                'app/(site)/quest/[slug]/page.tsx -- quest -- slug: ',
                p.slug
        );
        if (!p || !p.slug) {
                throw new Error('Missing slug');
        }

        // Api call to get track and paths
        // const response = await fetch(process.env.API_URL + "/quest/" + p.slug );
        // const questData = await response.json();
        // Removed the above fetch call and replaced it with a direct call to getQuestData for better performance and to avoid unnecessary network requests.
        const questData = await getQuestData(p.slug);
        console.log(
                'app/(site)/quest/[slug]/page.tsx -- quest -- questData: ',
                questData
        );

        return (
                <div className='flex flex-1 flex-col items-center justify-center bg-zinc-50 dark:bg-black'>

                	
                        <main className='w-full max-w-3xl bg-white px-6 py-16 sm:px-16 dark:bg-black'>
                        	  {questData[0]?.name}
                                {/*<ul className='quest-tree'>
                                        <li
                                                className='quest-node'
                                                key={questData.uuid}
                                        >
                                                <div className='quest-card quest-card--root'>
                                                        {questData[0]?.title}
                                                </div>

                                             {   <ul className='track-tree'>
                                                        {questData?.tracks?.map(
                                                                track => (
                                                                        <li
                                                                                className='track-node'
                                                                                key={
                                                                                        track.track_uuid
                                                                                }
                                                                        >
                                                                                <div className='quest-card'>
                                                                                        <div>
                                                                                                {
                                                                                                        track.track_name
                                                                                                }
                                                                                        </div>

                                                                                        <ul>
                                                                                                {track.paths.map(
                                                                                                        path => (
                                                                                                                <li
                                                                                                                        key={
                                                                                                                                path.uuid
                                                                                                                        }
                                                                                                                >
                                                                                                                        {
                                                                                                                                path.assignment_uuid
                                                                                                                        }
                                                                                                                </li>
                                                                                                        )
                                                                                                )}
                                                                                        </ul>
                                                                                </div>
                                                                        </li>
                                                                )
                                                        )}
                                                </ul>}
                                        </li>
                                </ul>*/}
                        </main>
                </div>
        );
}
