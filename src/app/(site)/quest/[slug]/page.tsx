
export default async function quest({params}) {

	// Get Slug
        const p = await params;
        console.log('app/(site)/quest/[slug]/page.tsx -- quest -- slug: ', p.slug);
        if( !p || !p.slug) {
                throw new Error("Missing slug");
        }

        // Api call to get track and paths
        const response = await fetch(process.env.API_URL + "/quest/" + p.slug );
        const questData = await response.json();
        console.log('app/(site)/quest/[slug]/page.tsx -- quest -- questData: ', questData);


        return (
                <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
                        <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
                               <ul className="quest-tree">
                                {
                                        questData.map(
                                                (q) => (
                                                        <li className="quest-node" key={q.quest_uuid}>
                                                               <div className="quest-card quest-card--root">
                                                                        {q.quest_name}
                                                                </div>
                                                                <br />
                                                                <ul className="track-tree">

                                                                {q.tracks.map(t => (
                                                                        <li className="track-node" key={t.track_uuid}>
                                                                                <div className="quest-card">
                                                                                        <div>{t.track_name}</div>
                                                                                        <ul>
                                                                                        {
                                                                                                t.paths.map(p => (
                                                                                                        <li key={p.uuid}>
                                                                                                                <ul>
                                                                                                                {
                                                                                                                        <li key={p.assigment_uuid}>bla</li>
                                                                                                                }
                                                                                                                </ul>
                                                                                                        </li>

                                                                                                ))
                                                                                        }
                                                                                        </ul>
                                                                                </div>
                                                                        </li>
                                                                        ))
                                                                }
                                                                </ul>
                                                        </li>
                                                )
                                        )
                                }
                                </ul>

                        </main>
                </div>
        );
};
