// assignment
import 'server-only';

// quest/{slug}
// database
import {pool} from "@/lib/pool";

// database
import { connectDB, db } from "@/lib/db";
import { NextResponse } from "next/server";


/**
 * We return the slug information with all paths and tracks and assigments (only name/slug)
 */
export async function GET(request, { params }) {
  try {
    const { slug } = await params;

    if (!slug) {
      return Response.json(
        { error: "Please provide a slug to get the information for the quest" },
        { status: 400 }
      );
    }

    const result = await pool.query(
      `
        SELECT
          q.uuid AS quest_uuid,
          q.name AS quest_name,
          q.slug AS quest_slug,

          t.uuid AS track_uuid,
          t."order" AS track_order,
          t.name AS track_name,

          p.uuid AS path_uuid,
          p."order" AS path_order,

          p.assignment_uuid AS assignment_uuid
        FROM quest AS q
        LEFT JOIN track AS t
          ON t.quest_uuid = q.uuid
        LEFT JOIN path AS p
          ON p.track_uuid = t.uuid
        WHERE q.slug = $1
        ORDER BY q.name, t."order", p."order";
      `,
      [slug]
    );

    const questsById = new Map();

    for (const row of result.rows) {
      let quest = questsById.get(row.quest_uuid);

      if (!quest) {
        quest = {
          quest_uuid: row.quest_uuid,
          quest_name: row.quest_name,
          quest_slug: row.quest_slug,
          tracks: [],
        };
        questsById.set(row.quest_uuid, quest);
      }

      let track = quest.tracks.find(
        (item) => item.track_uuid === row.track_uuid
      );

      if (!track && row.track_uuid) {
        track = {
          track_uuid: row.track_uuid,
          track_order: row.track_order,
          track_name: row.track_name,
          paths: [],
        };
        quest.tracks.push(track);
      }

      // TODO have to look into, should we group these?
      if (track && row.path_uuid) {
        track.paths.push({
                  path_uuid: row.path_uuid,
                  path_order: row.path_order,
                  assignment: row.assignment_uuid
                    ? {
                        assignment_uuid: row.assignment_uuid,
                        assignment_name: row.assignment_name,
                        assignment_slug: row.assignment_slug,
                      }
                    : null,
        });
      }
    }

    return Response.json([...questsById.values()]);
  } catch (error) {
    console.error("Failed to fetch quest information: ", error);
    return Response.json(
      { error: "Could not fetch quest information" },
      { status: 500 }
    );
  }
}
