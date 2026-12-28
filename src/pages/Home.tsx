import { useEffect, useState } from "react";
//import auth from "../auth";

export default function Home() {

        /*const session = await auth();

        if (!session?.user?.id) {
                redirect('/login');
        }

        const githubId = Number(session.user.id);
        if (!Number.isSafeInteger(githubId)) {
                throw new Error('Invalid user ID in session');
        }

 */


    const [skills, setSkills] = useState([]);

    useEffect(() => {
        async function fetchSkills() {
            try {
                const response = await fetch(
                    "http://localhost:3000/api/v1/skills"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch skills");
                }

                const data = await response.json();

                setSkills(data.data);
                console.log(data);
            } catch (error) {
                console.error(error);
            }
        }

        fetchSkills();
    }, []);

    return (
        <div>
            <h1 className="text-2xl font-bold">
                Skillstack home
            </h1>

            <p>Loaded skills: {skills.length}</p>
        </div>
    );
}
