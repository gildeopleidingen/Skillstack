
export default async function assignment(props: { params: Promise<{ slug: string }> }) {
        const params = await props.params;
        const slug = params.slug;
        const response = await fetch(`${process.env.API_URL}/assignment/${slug}`, {
                cache: "no-store", // fetch fresh data on each request
        });
        const assignment = await response.json();

        console.log('Specific assignment -- response: ', assignment);

        if (!response.ok) {
                throw new Error("Failed to fetch assignment");
        }

        return (
                <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
                        <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
                                <p>{assignment.title}</p>
                                <p>{assignment.description}</p>
                                <p>{assignment.assignment_type}</p>
                                <p>{assignment.tech_slug}</p>
                        </main>
                </div>
        );
}
