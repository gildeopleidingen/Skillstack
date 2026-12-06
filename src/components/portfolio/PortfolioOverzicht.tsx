"use client";

import type { LeerrouteItem } from "./LeerroutesSectie";

export type PortfolioTaalItem = {
  slug: string;
  name: string;
  interesse: number;
  zelfbeoordeling: number;
  voltooideOpdrachten: number;
  actualiteit: number;
  score: string;
};

type PortfolioOverzichtProps = {
  naam: string;
  titel: string;
  bio: string;
  leerroutes: LeerrouteItem[];
  talen: PortfolioTaalItem[];
  principesNiveau: string;
  highlightTitel: string;
  highlightOmschrijving: string;
  inzendingLink: string;
  repoLink: string;
  previewLink: string;
  videoLink: string;
  videoBestandNaam: string;
};

function veiligeUrl(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("https://") || trimmed.startsWith("http://") || trimmed.startsWith("/")) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export function PortfolioOverzicht({
  naam,
  titel,
  bio,
  leerroutes,
  talen,
  principesNiveau,
  highlightTitel,
  highlightOmschrijving,
  inzendingLink,
  repoLink,
  previewLink,
  videoLink,
  videoBestandNaam,
}: PortfolioOverzichtProps) {
  const isUploadedVideo = videoBestandNaam.startsWith("/uploads/");

  const safeInzending = veiligeUrl(inzendingLink);
  const safeRepo = veiligeUrl(repoLink);
  const safePreview = veiligeUrl(previewLink);
  const safeVideo = veiligeUrl(videoLink);

  return (
    <section className="portfolio-preview rounded-lg border-2 border-zinc-300 bg-white p-6 space-y-5">
      <div>
        <h2 className="text-2xl font-bold">{naam || "Jouw Naam"}</h2>
        <p className="text-zinc-600">{titel || "Jouw Titel"}</p>
        <p className="mt-2">{bio || "Hier verschijnt je biografie..."}</p>
      </div>

      <div>
        <h3 className="font-semibold">Geselecteerde leerroutes:</h3>
        <ul className="list-disc pl-5">
          {leerroutes
            .filter((r) => r.zichtbaar)
            .map((r) => (
              <li key={r.id}>{r.naam}</li>
            ))}
        </ul>
      </div>

      <div className="rounded border bg-zinc-50 p-4">
        <h3 className="font-semibold">
          Beheersingsniveau programmeerprincipes (leerroute-overstijgend)
        </h3>
        <p className="mt-1 text-lg font-bold">{principesNiveau} / 5</p>
      </div>

      <div>
        <h3 className="font-semibold">Talen & Frameworks:</h3>
        <ul className="mt-1 space-y-1">
          {talen.map((taal) => (
            <li key={taal.slug} className="flex justify-between border-b pb-1 text-sm">
              <span>
                {taal.name}{" "}
                <span className="text-xs text-zinc-500">
                  (ervaring: {taal.voltooideOpdrachten}, actualiteit: {taal.actualiteit}/5)
                </span>
              </span>
              <span className="font-medium">Score: {taal.score} / 5</span>
            </li>
          ))}
        </ul>
      </div>

      {(highlightTitel || highlightOmschrijving) && (
        <div className="rounded border p-4 space-y-1">
          <h3 className="font-semibold">
            Highlight: {highlightTitel || "Uitgelichte opdracht"}
          </h3>
          <p className="text-sm text-zinc-700">{highlightOmschrijving}</p>
        </div>
      )}

      <div className="space-y-2 text-sm">
        <h3 className="font-semibold">Links & Media:</h3>

        {safeInzending && (
          <p>
            Inzending:{" "}
            <a
              href={safeInzending}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 underline"
            >
              {inzendingLink}
            </a>
          </p>
        )}

        {safeRepo && (
          <p>
            Repository:{" "}
            <a
              href={safeRepo}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 underline"
            >
              {repoLink}
            </a>
          </p>
        )}

        {safePreview && (
          <p>
            Live preview:{" "}
            <a
              href={safePreview}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 underline"
            >
              {previewLink}
            </a>
          </p>
        )}

        {safeVideo && (
          <p>
            Video link:{" "}
            <a
              href={safeVideo}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 underline"
            >
              {videoLink}
            </a>
          </p>
        )}

        {videoBestandNaam && <p>Geüploade video: {videoBestandNaam}</p>}

        {isUploadedVideo && (
          <video
            src={videoBestandNaam}
            controls
            className="mt-2 max-h-72 w-full rounded border bg-black"
          />
        )}

        {!safeInzending && !safeRepo && !safePreview && !safeVideo && !videoBestandNaam && (
          <p className="text-zinc-500">Nog geen links of video toegevoegd.</p>
        )}
      </div>
    </section>
  );
}