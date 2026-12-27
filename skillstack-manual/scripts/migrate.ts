import "dotenv/config";

import { promises as fs } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

import {
  Migrator,
  type Migration,
  type MigrationProvider,
} from "kysely/migration";

import { db, closeDatabase } from "../database";

class FileMigrationProvider implements MigrationProvider {
  async getMigrations(): Promise<Record<string, Migration>> {
    const folder = path.resolve(
      process.cwd(),
      "database/migrations"
    );

    const files = await fs.readdir(folder);

    const migrations: Record<string, Migration> = {};

    for (const file of files.sort()) {
      if (!file.endsWith(".ts") && !file.endsWith(".js")) {
        continue;
      }

      const name = file.replace(/\.(ts|js)$/, "");

      const migration = await import(
        pathToFileURL(path.join(folder, file)).href
      );

      migrations[name] = {
        up: migration.up,
        down: migration.down,
      };
    }

    return migrations;
  }
}

async function migrate() {
  const migrator = new Migrator({
    db,
    provider: new FileMigrationProvider(),
  });

  const { error, results } = await migrator.migrateToLatest();

  for (const result of results ?? []) {
    console.log(`${result.status}: ${result.migrationName}`);
  }

  if (error) {
    throw error;
  }

  console.log("Migrations completed successfully.");
}

migrate()
  .catch((error: unknown) => {
    console.error("Migration failed:", error);
    process.exitCode = 1;
  })
  .finally(closeDatabase);

