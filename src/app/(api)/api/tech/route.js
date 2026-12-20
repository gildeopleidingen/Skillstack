// tech api route
import 'server-only';

// database
import { connectDB, db } from "@/lib/db";
import { NextResponse } from "next/server";

// Get all the tech
// Endpoint example: /api/tech
export async function GET(request, {params}) {
        await connectDB();
        try {
                const result = await db.tech.findMany();
                return NextResponse.json(result);
        } catch (error) {
                return NextResponse.json({error: "Er is een fout opgetreden"}, {status: 500});
        }
}
