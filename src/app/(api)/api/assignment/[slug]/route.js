// assignment
/**
 * Assignments are things a user can do in a path..
 * An assignment is part of a path, a path is part of a track a track is part of a learningpath
 **/
import 'server-only';

// database
import {pool} from "@/lib/pool";

// Get all the assignment from a path
// Endpoint: /api/assignment/4  ( 4 is path 4)
export async function GET(request, {params}) {
  try {
        const slug = await params;
        if(!slug || slug < 0) {
                return Response.json(
                      { error: "Please provide a slug"}, {status: 203}
                )
        }

        // Select only fields that are safe to return.
        const result = await pool.query(
                `SELECT * from assignment WHERE slug=$1;`, [slug]
        );

        return Response.json(result.rows);
  } catch (error) {
    console.error("Failed to fetch assigment:", error);
    return Response.json(
      { error: "Could not fetch tracks" },
      { status: 500 }
    );
  }
}
