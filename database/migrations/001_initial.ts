
import { sql, type Kysely } from "kysely";

export async function up(db: Kysely<any>): Promise<void> {
  await sql.raw(`
    CREATE TYPE public.assignment_type AS ENUM (
      'learning',
      'exercise',
      'problem'
    );

    CREATE TYPE public.quest_node_type AS ENUM (
      'section',
      'lesson',
      'assignment'
    );

    CREATE TABLE public."user" (
      github_id integer NOT NULL,
      username text NOT NULL,
      full_name text NOT NULL,
      email text NOT NULL,
      avatar_url text NOT NULL,
      company text,
      location text,
      "createdAt" timestamptz(6)
        DEFAULT CURRENT_TIMESTAMP NOT NULL,
      CONSTRAINT user_pkey PRIMARY KEY (github_id)
    );

    CREATE TABLE public.tech (
      slug text NOT NULL,
      name text NOT NULL,
      CONSTRAINT tech_pkey PRIMARY KEY (slug)
    );

    CREATE TABLE public.assignment (
      uuid uuid NOT NULL,
      title text NOT NULL,
      slug text NOT NULL,
      description text NOT NULL,
      icon text NOT NULL,
      assignment_type public.assignment_type NOT NULL,
      tech_slug text,
      version integer DEFAULT 1 NOT NULL,
      CONSTRAINT assignment_pkey PRIMARY KEY (uuid)
    );

    CREATE TABLE public.assignment_test (
      uuid uuid NOT NULL,
      assignment_uuid uuid NOT NULL,
      name text NOT NULL,
      code text NOT NULL,
      CONSTRAINT assignment_test_pkey PRIMARY KEY (uuid)
    );

    CREATE TABLE public.quest (
      uuid uuid NOT NULL,
      name text NOT NULL,
      slug text NOT NULL,
      CONSTRAINT quest_pkey PRIMARY KEY (uuid)
    );

    CREATE TABLE public.track (
      uuid uuid NOT NULL,
      "order" integer NOT NULL,
      name text NOT NULL,
      quest_uuid uuid NOT NULL,
      CONSTRAINT track_pkey PRIMARY KEY (uuid)
    );

    CREATE TABLE public.quest_node (
      uuid uuid NOT NULL,
      quest_uuid uuid NOT NULL,
      parent_uuid uuid,
      "position" integer NOT NULL,
      node_type public.quest_node_type NOT NULL,
      title text NOT NULL,
      assignment_uuid uuid,
      CONSTRAINT quest_node_pkey PRIMARY KEY (uuid)
    );

    CREATE TABLE public.path (
      uuid uuid NOT NULL,
      "order" integer NOT NULL,
      track_uuid uuid NOT NULL,
      assignment_uuid uuid NOT NULL,
      CONSTRAINT path_pkey PRIMARY KEY (uuid)
    );

    CREATE TABLE public.submission (
      uuid uuid NOT NULL,
      user_id integer NOT NULL,
      assignment_uuid uuid NOT NULL,
      submitted_code text NOT NULL,
      completed_at timestamp(0) without time zone,
      result text,
      score integer,
      CONSTRAINT submission_pkey PRIMARY KEY (uuid)
    );

    CREATE TABLE public."UserTechSelection" (
      user_github_id integer NOT NULL,
      tech_slug text NOT NULL,
      CONSTRAINT "UserTechSelection_pkey"
        PRIMARY KEY (user_github_id, tech_slug)
    );

    CREATE TABLE public."_QuestTech" (
      "A" uuid NOT NULL,
      "B" text NOT NULL,
      CONSTRAINT "_QuestTech_AB_pkey"
        PRIMARY KEY ("A", "B")
    );

    -- Unique indexes
    CREATE UNIQUE INDEX user_username_key
      ON public."user" (username);

    CREATE UNIQUE INDEX user_email_key
      ON public."user" (email);

    CREATE UNIQUE INDEX assignment_slug_key
      ON public.assignment (slug);

    CREATE UNIQUE INDEX quest_node_uuid_quest_uuid_key
      ON public.quest_node (uuid, quest_uuid);

    -- Other indexes
    CREATE INDEX quest_node_quest_uuid_parent_uuid_position_idx
      ON public.quest_node (quest_uuid, parent_uuid, "position");

    CREATE INDEX "_QuestTech_B_index"
      ON public."_QuestTech" ("B");

    -- Foreign keys
    ALTER TABLE public."UserTechSelection"
      ADD CONSTRAINT "UserTechSelection_user_github_id_fkey"
      FOREIGN KEY (user_github_id)
      REFERENCES public."user" (github_id)
      ON UPDATE CASCADE ON DELETE CASCADE;

    ALTER TABLE public."UserTechSelection"
      ADD CONSTRAINT "UserTechSelection_tech_slug_fkey"
      FOREIGN KEY (tech_slug)
      REFERENCES public.tech (slug)
      ON UPDATE CASCADE ON DELETE CASCADE;

    ALTER TABLE public."_QuestTech"
      ADD CONSTRAINT "_QuestTech_A_fkey"
      FOREIGN KEY ("A")
      REFERENCES public.quest (uuid)
      ON UPDATE CASCADE ON DELETE CASCADE;

    ALTER TABLE public."_QuestTech"
      ADD CONSTRAINT "_QuestTech_B_fkey"
      FOREIGN KEY ("B")
      REFERENCES public.tech (slug)
      ON UPDATE CASCADE ON DELETE CASCADE;

    ALTER TABLE public.assignment
      ADD CONSTRAINT assignment_tech_slug_fkey
      FOREIGN KEY (tech_slug)
      REFERENCES public.tech (slug)
      ON UPDATE CASCADE ON DELETE SET NULL;

    ALTER TABLE public.assignment_test
      ADD CONSTRAINT assignment_test_assignment_uuid_fkey
      FOREIGN KEY (assignment_uuid)
      REFERENCES public.assignment (uuid)
      ON UPDATE CASCADE ON DELETE RESTRICT;

    ALTER TABLE public.path
      ADD CONSTRAINT path_assignment_uuid_fkey
      FOREIGN KEY (assignment_uuid)
      REFERENCES public.assignment (uuid)
      ON UPDATE CASCADE ON DELETE RESTRICT;

    ALTER TABLE public.path
      ADD CONSTRAINT path_track_uuid_fkey
      FOREIGN KEY (track_uuid)
      REFERENCES public.track (uuid)
      ON UPDATE CASCADE ON DELETE RESTRICT;

    ALTER TABLE public.quest_node
      ADD CONSTRAINT quest_node_quest_uuid_fkey
      FOREIGN KEY (quest_uuid)
      REFERENCES public.quest (uuid)
      ON UPDATE CASCADE ON DELETE CASCADE;

    ALTER TABLE public.quest_node
      ADD CONSTRAINT quest_node_parent_uuid_quest_uuid_fkey
      FOREIGN KEY (parent_uuid, quest_uuid)
      REFERENCES public.quest_node (uuid, quest_uuid)
      ON UPDATE CASCADE ON DELETE CASCADE;

    ALTER TABLE public.quest_node
      ADD CONSTRAINT quest_node_assignment_uuid_fkey
      FOREIGN KEY (assignment_uuid)
      REFERENCES public.assignment (uuid)
      ON UPDATE CASCADE ON DELETE SET NULL;

    ALTER TABLE public.submission
      ADD CONSTRAINT submission_user_id_fkey
      FOREIGN KEY (user_id)
      REFERENCES public."user" (github_id)
      ON UPDATE CASCADE ON DELETE RESTRICT;

    ALTER TABLE public.submission
      ADD CONSTRAINT submission_assignment_uuid_fkey
      FOREIGN KEY (assignment_uuid)
      REFERENCES public.assignment (uuid)
      ON UPDATE CASCADE ON DELETE RESTRICT;

    ALTER TABLE public.track
      ADD CONSTRAINT track_quest_uuid_fkey
      FOREIGN KEY (quest_uuid)
      REFERENCES public.quest (uuid)
      ON UPDATE CASCADE ON DELETE RESTRICT;
  `).execute(db);
}

export async function down(db: Kysely<any>): Promise<void> {
  await sql.raw(`
    DROP TABLE public."UserTechSelection";
    DROP TABLE public."_QuestTech";
    DROP TABLE public.submission;
    DROP TABLE public.path;
    DROP TABLE public.quest_node;
    DROP TABLE public.track;
    DROP TABLE public.assignment_test;
    DROP TABLE public.assignment;
    DROP TABLE public.quest;
    DROP TABLE public.tech;
    DROP TABLE public."user";

    DROP TYPE public.quest_node_type;
    DROP TYPE public.assignment_type;
  `).execute(db);
}

