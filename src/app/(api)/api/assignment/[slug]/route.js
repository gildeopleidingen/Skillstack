// assignment
import 'server-only';

// database
import { connectDB, db } from "@/lib/db";
import { NextResponse } from "next/server";

// Get all the assignment from a path
// Endpoint example: /api/assignment/hello-world  (hello world is slug)
export async function GET(request, {params}) {
        await connectDB();
        const slug = await params;
        try {
                const result = await db.assignment.findUniqueOrThrow({where: {slug: slug.slug}});
                return NextResponse.json(result);
        } catch (error) {
                return NextResponse.json({error: "Deze opdracht bestaat niet (meer)"}, {status: 404});
        }
}
