
import "dotenv/config";

import { db, closeDatabase } from "../index";

import { users } from "./data/users";
import { tech } from "./data/tech";
import { assignments } from "./data/assignments";
import { assignmentTests } from "./data/assignment-tests";
import {
  quests,
  questTech,
  questNodes,
  tracks,
  paths,
} from "./data/quests";
import { submissions } from "./data/submissions";

const nodeUUID = (suffix: string) =>
  `a2a1c5e3-1289-751b-9245-7729380c${suffix}`;

const assignmentUUID = (suffix: string) =>
  `01a1c5e3-1289-751b-9245-7729380c${suffix}`;

async function seed() {
  // These are development/demo records, not production fixtures.
  if (process.env.NODE_ENV === "production") {
    throw new Error("Demo seeding is disabled in production.");
  }

  await db.transaction().execute(async (trx) => {
    // 1. Users
    for (const user of users) {
      await trx
        .insertInto("user")
        .values({
          ...user,
          company: null,
          location: null,
        })
        .onConflict((oc) =>
          oc.column("github_id").doNothing()
        )
        .execute();
    }

    // 2. Technologies
    for (const item of tech) {
      await trx
        .insertInto("tech")
        .values(item)
        .onConflict((oc) =>
          oc.column("slug").doUpdateSet({
            name: item.name,
          })
        )
        .execute();
    }

    // 3. Assignments
    for (const item of assignments) {
      await trx
        .insertInto("assignment")
        .values({
          ...item,
          tech_slug: item.tech_slug ?? null,
        })
        .onConflict((oc) =>
          oc.column("uuid").doUpdateSet({
            title: item.title,
            slug: item.slug,
            description: item.description,
            icon: item.icon,
            assignment_type: item.assignment_type,
            tech_slug: item.tech_slug ?? null,
          })
        )
        .execute();
    }

    // 4. Assignment tests
    for (const item of assignmentTests) {
      await trx
        .insertInto("assignment_test")
        .values(item)
        .onConflict((oc) =>
          oc.column("uuid").doUpdateSet({
            assignment_uuid: item.assignment_uuid,
            name: item.name,
            code: item.code,
          })
        )
        .execute();
    }

    // 5. Quests
    for (const item of quests) {
      await trx
        .insertInto("quest")
        .values(item)
        .onConflict((oc) =>
          oc.column("uuid").doUpdateSet({
            name: item.name,
            slug: item.slug,
          })
        )
        .execute();
    }

    // 6. Quest <-> Tech relationships
    for (const [questId, techSlug] of questTech) {
      await trx
        .insertInto("_QuestTech")
        .values({
          A: questId,
          B: techSlug,
        })
        .onConflict((oc) =>
          oc.constraint("_QuestTech_AB_pkey").doNothing()
        )
        .execute();
    }

    // 7. Quest nodes
    for (const [suffix, parent, position, type, title, assignment] of questNodes) {
      const nodeNumber = Number(suffix);

      const questId =
        nodeNumber <= 7909
          ? "e1a1c5e3-1289-751b-9245-7729380c79f8"
          : "e1a1c5e3-1289-751b-9245-7729380c79f7";

      await trx
        .insertInto("quest_node")
        .values({
          uuid: nodeUUID(suffix),
          quest_uuid: questId,
          parent_uuid: parent ? nodeUUID(parent) : null,
          position,
          node_type: type,
          title,
          assignment_uuid: assignment
            ? assignmentUUID(assignment)
            : null,
        })
        .onConflict((oc) =>
          oc.column("uuid").doUpdateSet({
            quest_uuid: questId,
            parent_uuid: parent ? nodeUUID(parent) : null,
            position,
            node_type: type,
            title,
            assignment_uuid: assignment
              ? assignmentUUID(assignment)
              : null,
          })
        )
        .execute();
    }

    // 8. Tracks
    for (const item of tracks) {
      await trx
        .insertInto("track")
        .values(item)
        .onConflict((oc) =>
          oc.column("uuid").doUpdateSet({
            name: item.name,
            quest_uuid: item.quest_uuid,
            order: item.order,
          })
        )
        .execute();
    }

    // 9. Paths
    for (const item of paths) {
      await trx
        .insertInto("path")
        .values(item)
        .onConflict((oc) =>
          oc.column("uuid").doUpdateSet({
            track_uuid: item.track_uuid,
            assignment_uuid: item.assignment_uuid,
            order: item.order,
          })
        )
        .execute();
    }

    // 10. Demo submissions
    // Existing submissions are never overwritten.
    for (const item of submissions) {
      await trx
        .insertInto("submission")
        .values(item)
        .onConflict((oc) =>
          oc.column("uuid").doNothing()
        )
        .execute();
    }
  });
}

seed()
  .then(() => {
    console.log("Database seeding completed successfully.");
  })
  .catch((error: unknown) => {
    console.error("Database seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await closeDatabase();
  });

