// quests
import 'server-only';
// database
import {pool} from "@/lib/pool";

// Get all the quest
export async function GET() {
  try {
        // Select only fields that are safe to return.
        const result = await pool.query(
                `SELECT uuid, name, slug from quest;`
        );

        return Response.json(result.rows);
  } catch (error) {
    console.error("Failed to fetch quests:", error);
    return Response.json(
      { error: "Could not fetch quests" },
      { status: 500 }
    );
  }
}
