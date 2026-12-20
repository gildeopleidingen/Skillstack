import { auth } from "@/auth";
import { LanguageSelector } from "@/components/language-selector";
import { redirect } from "next/navigation";


async function getTech() {
        const tech = await fetch( `${process.env.API_URL}/tech` );
        console.log("app/(site)/roadmap.ts -- tech: ", tech);

        if (!tech.ok) {
                throw new Error("Failed to fetch tech");
        }

        const techData = await tech.json();
        console.log("app/(site)/roadmap.ts -- techData: ", techData);
        return techData;
}

/**
 * No place like home..
 *
 * Overhere we need a language selector
 * and the quests
 **/
export default async function Home() {
        const session = await auth()

        // TODO do this in middleware??? or howto do this every request??
        if (!session?.user) {
                redirect("/login")
        }

        const response = await fetch( `${process.env.API_URL}/quests` );
        console.log("app/(site)/roadmap.ts -- response: ", response);

        if (!response.ok) {
                throw new Error("Failed to fetch quests");
        }

        

        const quests = await response.json();
        console.log("app/(site)/roadmap.ts -- quests: ", quests);

        return (
                <section className="mx-auto w-full max-w-3xl bg-white p-6 dark:bg-black">
                        <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
                                Tech selector ....

                                <LanguageSelector items={await getTech()} selected={[]} />
                                
                                {/* <ul>
                                {
                                        quests.map(q => (
                                                <li key={q.uuid}>
                                                        <a href={"/quest/" + q.slug}>{q.name} click me!!!!!!!!!!</a>
                                                </li>
                                        ))
                                }
                                </ul> */}

                        </main>

                </section>
        )
}
