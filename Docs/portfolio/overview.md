# Portfolio Overview (#10)

This document summarizes how the student portfolio feature is wired up to live application data and database storage.

## Data & Persistence

- Portfolio configuration, selected learning paths, language ratings/scores, highlights, and links are loaded and persisted through the API and database (`public.portfolio`, `public.tech`, `public.submission`, `public.assignment`, and `/api/path`).
- Uploaded video files are stored on disk, while video metadata and portfolio records are stored in the database.
- Dynamic statistics (`api/stats`) calculate experience and recency from database records, falling back to submission counts when direct technology slug matches are absent.

## Database Table (`public.portfolio`)

Run the following SQL script in DBeaver or `psql` to create the `public.portfolio` table if it does not exist yet:

```sql
CREATE TABLE IF NOT EXISTS public.portfolio (
  //id SERIAL PRIMARY KEY,
  //naam TEXT NOT NULL DEFAULT '',
  //titel TEXT NOT NULL DEFAULT '',
  //bio TEXT NOT NULL DEFAULT '',
  custom_css TEXT NOT NULL DEFAULT '',
  leerroutes JSONB NOT NULL DEFAULT '[]'::jsonb,
  talen JSONB NOT NULL DEFAULT '[]'::jsonb,
  highlight_titel TEXT NOT NULL DEFAULT '',
  highlight_omschrijving TEXT NOT NULL DEFAULT '',
  inzending_link TEXT NOT NULL DEFAULT '',
  repo_link TEXT NOT NULL DEFAULT '',
  preview_link TEXT NOT NULL DEFAULT '',
  video_link TEXT NOT NULL DEFAULT '',
  video_bestand_naam TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

