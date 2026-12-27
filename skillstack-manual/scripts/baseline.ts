
import "dotenv/config";

import { sql } from "kysely";
import { db, closeDatabase } from "../database";

async function baseline() {
  // Verify that this database already has the expected schema.
  const tables = await sql<{ table_name: string }>`
    SELECT table_name
    FROM information_schema.tables
    WHERE table_schema = 'public'
      AND table_name IN (
        'user',
        'tech',
        'assignment',
        'assignment_test',
        'quest',
        'quest_node',
        'track',
        'path',
        'submission',
        'UserTechSelection',
        '_QuestTech'
      )
  `.execute(db);

  if (tables.rows.length !== 11) {
    throw new Error(
      `Expected 11 existing tables, found ${tables.rows.length}.`
    );
  }

  const enums = await sql<{ count: string }>`
    SELECT COUNT(*)::text AS count
    FROM pg_type t
    JOIN pg_namespace n ON n.oid = t.typnamespace
    WHERE n.nspname = 'public'
      AND t.typname IN (
        'assignment_type',
        'quest_node_type'
      )
  `.execute(db);

  if (Number(enums.rows[0]?.count) !== 2) {
    throw new Error("Expected PostgreSQL enums are missing.");
  }

  // Create Kysely's migration history table.
  await sql`
    CREATE TABLE IF NOT EXISTS public.kysely_migration (
      name varchar(255) NOT NULL PRIMARY KEY,
      timestamp varchar(255) NOT NULL
    )
  `.execute(db);

  // Mark the existing schema as already migrated.
  await db
    .insertInto("kysely_migration")
    .values({
      name: "001_initial",
      timestamp: new Date().toISOString(),
    })
    .onConflict((oc) => oc.column("name").doNothing())
    .execute();

  console.log("Existing database successfully baselined.");

await sql`
  INSERT INTO public.kysely_migration (name, timestamp)
  VALUES ('001_initial', ${new Date().toISOString()})
  ON CONFLICT (name) DO NOTHING
`.execute(db);
}

baseline()
  .catch((error: unknown) => {
    console.error("Baseline failed:", error);
    process.exitCode = 1;
  })
  .finally(closeDatabase);

