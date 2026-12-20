"use server";

import { db, connectDB } from "@/lib/db";


export async function getCategories()
{
	await connectDB();

        const categories = await db.assignment.findMany();

        return categories;
}


export async function saveSelectedCategoryTypes(categoryId: number)
{
	await connectDB();

        const categories = await db.categories.findMany();

        return categories;
}

export async function saveLanguages(selectedSlugs: string[])
{
        await connectDB();

        // Save the selected languages for the user in the database.
        // This is just a placeholder implementation; you should replace it with your actual logic.
        console.log("Saving selected languages:", selectedSlugs);

        // Example: Update the user's preferred languages in the database.
        // await db.user.update({
        //         where: { id: userId },
        //         data: { preferredLanguages: selectedSlugs },
        // });

        return { success: true };
}       