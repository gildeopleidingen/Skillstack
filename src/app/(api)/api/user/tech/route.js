import 'server-only';

import { NextResponse } from 'next/server';
import { connectDB, db } from '@/lib/db';
import { auth } from "@/auth"; // Replace with your auth helper

export async function GET() {
        const session = await auuth();

        if (!session?.user?.id) {
                return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const githubId = Number(session.user.id);
        if (!Number.isSafeInteger(githubId)) {
                return NextResponse.json({ error: "Invalid user ID" }, { status: 400 });
        }

        await connectDB();

        try {
                const selections = await db.userTechSelection.findMany({
                        where: { user_github_id: githubId },
                        include: { tech: true }
                });

                return NextResponse.json(selections.map(({ tech }) => tech));
        } catch (error) {
                console.error('Failed to get selected tech:', error);
                return NextResponse.json(
                        { error: 'Could not load selected technologies' },
                        { status: 500 }
                );
        }
};
