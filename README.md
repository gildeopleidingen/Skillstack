# Skillstack

A programming learning platform built with TypeScript, PostgreSQL and Kysely.

## Tech Stack

- TypeScript
- PostgreSQL
- Kysely – SQL query builder
- Kysely Migrator – Database migrations
- Kysely Codegen – TypeScript database types
- Node.js

## Requirements

- Node.js
- npm
- PostgreSQL

## Getting Started

### 1. Clone the repository

```sh
git clone <repository-url>
cd skillstack-manual
```

### 2. Install dependencies

```sh
npm install
```

### 3. Create a PostgreSQL database

```sh
createdb skillstack
```

Alternatively, use PostgreSQL:

```sql
CREATE DATABASE skillstack;
```

### 4. Configure environment variables

Create a `.env` file in the project root, see .env_example

```env
DATABASE_URL="postgres://username:password@localhost:5432/skillstack"
```

Replace the credentials with your PostgreSQL username and password.

### 5. Run database migrations

Initialize the database:

```sh
npm run db:migrate
```

This creates the database schema, including tables, relationships, indexes and PostgreSQL enums.

**Important:** Fresh installations must run migrations directly. Do not run `db:baseline`.

### 6. Generate TypeScript database types

```sh
npm run db:types
```

This generates TypeScript definitions from your PostgreSQL schema:

```text
database/types.ts
```

Run this command whenever the database schema changes.

### 7. Seed development data (optional)

Populate the database with example data:

```sh
npm run db:seed
```

This inserts example:

- Users
- Technologies
- Assignments
- Assignment tests
- Quests
- Quest nodes
- Tracks
- Paths
- Submissions

Seeding is intended for development environments.

### 8. Start the application

```sh
npm run dev
```

---

## Database Commands

| Command | Description |
|---|---|
| `npm run db:migrate` | Apply pending migrations |
| `npm run db:types` | Generate TypeScript database types |
| `npm run db:seed` | Insert development data |
| `npm run db:baseline` | Register an existing database as already migrated |

## Database Architecture

Skillstack uses PostgreSQL as its source of truth.

| Component | Responsibility |
|---|---|
| PostgreSQL | Database storage |
| Kysely | Type-safe SQL queries |
| Kysely Migrator | Schema migrations |
| Kysely Codegen | TypeScript type generation |
| Seed scripts | Development data |

## Database Migrations

Database migrations are located in:

```text
src/database/migrations/
```

Each migration represents a schema change.

### Creating a migration

Create a new migration file using the next sequential number.

Example:

```text
002_add_assignment_difficulty.ts
```

A migration contains two functions:

```typescript
import { sql, type Kysely } from "kysely";

export async function up(db: Kysely<any>): Promise<void> {
  await sql`
    ALTER TABLE assignment
    ADD COLUMN difficulty integer NOT NULL DEFAULT 1
  `.execute(db);
}

export async function down(db: Kysely<any>): Promise<void> {
  await sql`
    ALTER TABLE assignment
    DROP COLUMN difficulty
  `.execute(db);
}
```

Apply the migration:

```sh
npm run db:migrate
```

Regenerate database types:

```sh
npm run db:types
```

### Migration rules

- Never modify migrations that have already been applied.
- Always commit migration files to Git.
- Always back up production databases before migrations.
- Use `up()` for applying changes.
- Use `down()` for reverting changes when safe.

## Existing Database (Prisma to Kysely)

If you already have a database created using the previous Prisma setup, you must baseline it instead of applying the initial migration.

### Migration procedure

1. Back up your existing database.
2. Verify that the existing schema matches `001_initial.ts`.
3. Run:

```sh
npm run db:baseline
```

4. Generate TypeScript types:

```sh
npm run db:types
```

The baseline command registers the existing schema in Kysely's migration history without recreating tables or deleting data.

**Never run `db:baseline` on a fresh database.**

## OpenBSD Notes

PostgreSQL and Kysely can be used on OpenBSD.

Install PostgreSQL using the OpenBSD package manager:

```sh
doas pkg_add postgresql-server
```

Initialize and configure PostgreSQL according to the installed package's instructions.

Start PostgreSQL using the appropriate OpenBSD service configuration.

Check the PostgreSQL installation:

```sh
psql --version
```

## Environment Variables

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |

Never commit `.env` files or database credentials to Git.

## Development Guidelines

- PostgreSQL is the source of truth.
- Use Kysely for database queries.
- Use migrations for schema changes.
- Generate TypeScript types from the actual database.
- Keep development seed data separate from production data.
- Avoid destructive database operations.
- Back up important data regularly.

