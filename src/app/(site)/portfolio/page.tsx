"use client";

import React, { useEffect, useState } from "react";

type HighlightItem = {
  id: string;
  description: string;
  submissionUrl?: string;
  createdAt?: string;
};

type TechMetric = {
  slug: string;
  name: string;
  assignmentCount: number;
  completedCount: number;
  recency: number;
  interest: number;
  selfRating: number;
  opinion: string;
};

type SubmissionItem = {
  uuid: string;
  assignmentUuid: string;
  assignmentTitle: string;
  assignmentSlug: string;
  assignmentType: string;
  techName: string;
  completedAt: string | null;
  result: string | null;
  score: number | null;
  repoUrl: string;
  previewUrl: string;
  videoUrl: string;
  videoFileName: string;
};

type PortfolioData = {
  id?: string;
  name: string;
  title: string;
  bio: string;
  custom_css: string;
  learning_paths: string[];
  languages: string[];
  techMetrics: TechMetric[];
  submissions: SubmissionItem[];
  highlight_description: string;
  submissionUrl: string;
  repoUrl: string;
  previewUrl: string;
  videoUrl: string;
  videoFileName: string;
  updated_at?: string;
};

const EMPTY_PORTFOLIO: PortfolioData = {
  name: "",
  title: "",
  bio: "",
  custom_css: "",
  learning_paths: [],
  languages: [],
  techMetrics: [],
  submissions: [],
  highlight_description: "",
  submissionUrl: "",
  repoUrl: "",
  previewUrl: "",
  videoUrl: "",
  videoFileName: "",
};

function clamp1to5(val: unknown, fallback = 3): number {
  const n = Number(val);
  if (Number.isNaN(n)) return fallback;
  return Math.min(5, Math.max(1, Math.round(n)));
}

function computeTechScore(m: TechMetric): number {
  const interestScore = (clamp1to5(m.interest) / 5) * 25;
  const selfScore = (clamp1to5(m.selfRating) / 5) * 25;
  const recencyScore = (clamp1to5(m.recency) / 5) * 20;
  const experienceScore = Math.min(30, m.completedCount * 5);
  return Math.round(
    Math.min(100, interestScore + selfScore + recencyScore + experienceScore)
  );
}

function parseStringList(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof value === "string" && value.trim()) {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) {
        return parsed.map((item) => String(item).trim()).filter(Boolean);
      }
    } catch {
      return value
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
    }
  }
  return [];
}

function normalizePortfolio(
  raw: Record<string, unknown> | null | undefined
): PortfolioData {
  if (!raw || typeof raw !== "object") return { ...EMPTY_PORTFOLIO };

  return {
    id: typeof raw.id === "string" ? raw.id : undefined,
    name: String(raw.name ?? raw.naam ?? ""),
    title: String(raw.title ?? raw.titel ?? ""),
    bio: String(raw.bio ?? ""),
    custom_css: String(raw.custom_css ?? raw.customCss ?? ""),
    learning_paths: parseStringList(raw.learning_paths ?? raw.leerroutes),
    languages: parseStringList(raw.languages ?? raw.talen),
    techMetrics: Array.isArray(raw.techMetrics)
      ? (raw.techMetrics as TechMetric[]).map((m) => ({
          ...m,
          interest: clamp1to5(m.interest, 3),
          selfRating: clamp1to5(m.selfRating, 3),
          opinion: typeof m.opinion === "string" ? m.opinion : "",
        }))
      : [],
    submissions: Array.isArray(raw.submissions)
      ? (raw.submissions as SubmissionItem[])
      : [],
    highlight_description: String(
      raw.highlight_description ??
        raw.highlightOmschrijving ??
        raw.description ??
        ""
    ),
    submissionUrl: String(raw.submissionUrl ?? raw.submission_url ?? ""),
    repoUrl: String(raw.repoUrl ?? raw.repo_url ?? raw.repoLink ?? ""),
    previewUrl: String(
      raw.previewUrl ?? raw.preview_url ?? raw.previewLink ?? ""
    ),
    videoUrl: String(raw.videoUrl ?? raw.video_url ?? raw.videoLink ?? ""),
    videoFileName: String(
      raw.videoFileName ?? raw.video_file_name ?? raw.videoBestandNaam ?? ""
    ),
    updated_at:
      typeof raw.updated_at === "string"
        ? raw.updated_at
        : typeof raw.updatedAt === "string"
        ? raw.updatedAt
        : undefined,
  };
}

export default function PortfolioPage() {
  const [form, setForm] = useState<PortfolioData>({ ...EMPTY_PORTFOLIO });
  const [learningPathsInput, setLearningPathsInput] = useState("");
  const [languagesInput, setLanguagesInput] = useState("");
  const [videoFile, setVideoFile] = useState<File | null>(null);

  const [highlights, setHighlights] = useState<HighlightItem[]>([]);
  const [selectedHighlightId, setSelectedHighlightId] = useState<string>("all");
  const [newHighlightDescription, setNewHighlightDescription] = useState("");
  const [newHighlightSubmissionUrl, setNewHighlightSubmissionUrl] = useState("");

  const [isLoading, setIsLoading] = useState(true);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSavingPortfolio, setIsSavingPortfolio] = useState(false);
  const [isAddingHighlight, setIsAddingHighlight] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadFromDatabase() {
      setIsLoading(true);
      try {
        const [portfolioRes, highlightsRes] = await Promise.all([
          fetch("/api/portfolio", { cache: "no-store" }),
          fetch("/api/highlight", { cache: "no-store" }),
        ]);

        if (portfolioRes.ok) {
          const pData = await portfolioRes.json();
          const record = Array.isArray(pData)
            ? pData[0]
            : pData?.portfolio ?? pData;
          if (active) {
            const normalized = normalizePortfolio(record);
            setForm(normalized);
            setLearningPathsInput(normalized.learning_paths.join(", "));
            setLanguagesInput(normalized.languages.join(", "));
          }
        }

        if (highlightsRes.ok) {
          const hData = await highlightsRes.json();
          const list = Array.isArray(hData) ? hData : hData?.highlights ?? [];
          if (active) {
            setHighlights(
              list.map((h: Record<string, unknown>, idx: number) => ({
                id: String(h.uuid ?? h.id ?? idx),
                description: String(h.description ?? h.omschrijving ?? ""),
                submissionUrl:
                  typeof h.submissionUrl === "string"
                    ? h.submissionUrl
                    : undefined,
                createdAt:
                  typeof h.createdAt === "string" ? h.createdAt : undefined,
              }))
            );
          }
        }
      } catch (err) {
        console.error("Failed to load portfolio data:", err);
        if (active) {
          setErrorMessage("Kon gegevens niet laden uit de database.");
        }
      } finally {
        if (active) setIsLoading(false);
      }
    }

    loadFromDatabase();
    return () => {
      active = false;
    };
  }, []);

  function updateField<K extends keyof PortfolioData>(
    key: K,
    value: PortfolioData[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function updateTechField(
    slug: string,
    field: "interest" | "selfRating" | "opinion",
    val: number | string
  ) {
    setForm((prev) => ({
      ...prev,
      techMetrics: prev.techMetrics.map((m) =>
        m.slug === slug
          ? {
              ...m,
              interest:
                field === "interest" ? clamp1to5(val, m.interest) : m.interest,
              selfRating:
                field === "selfRating"
                  ? clamp1to5(val, m.selfRating)
                  : m.selfRating,
              opinion: field === "opinion" ? String(val) : m.opinion,
            }
          : m
      ),
    }));
  }

  async function handleSavePortfolio(e: React.FormEvent) {
    e.preventDefault();
    setStatusMessage(null);
    setErrorMessage(null);
    setIsSavingPortfolio(true);

    const learningPaths = parseStringList(learningPathsInput);
    const languages = parseStringList(languagesInput);
    const skillPrefs = form.techMetrics.map((m) => ({
      slug: m.slug,
      name: m.name,
      interest: clamp1to5(m.interest),
      selfRating: clamp1to5(m.selfRating),
      opinion: m.opinion,
    }));

    try {
      let res: Response;

      if (videoFile) {
        const fd = new FormData();
        fd.append("name", form.name);
        fd.append("title", form.title);
        fd.append("bio", form.bio);
        fd.append("custom_css", form.custom_css);
        fd.append("learning_paths", JSON.stringify(learningPaths));
        fd.append("languages", JSON.stringify(languages));
        fd.append("skillPreferences", JSON.stringify(skillPrefs));
        fd.append("highlight_description", form.highlight_description);
        fd.append("submissionUrl", form.submissionUrl);
        fd.append("repoUrl", form.repoUrl);
        fd.append("previewUrl", form.previewUrl);
        fd.append("videoUrl", form.videoUrl);
        fd.append("videoFileName", form.videoFileName);
        fd.append("videoFile", videoFile);

        res = await fetch("/api/portfolio", {
          method: "POST",
          body: fd,
        });
      } else {
        const payload = {
          ...form,
          learning_paths: learningPaths,
          languages,
          skillPreferences: skillPrefs,
        };

        res = await fetch("/api/portfolio", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.error || "Kon portfolio niet opslaan.");
      }

      const saved = normalizePortfolio(
        Array.isArray(data) ? data[0] : data?.portfolio ?? data
      );
      setForm((prev) => ({
        ...prev,
        ...saved,
        techMetrics:
          saved.techMetrics.length > 0 ? saved.techMetrics : prev.techMetrics,
        submissions:
          saved.submissions.length > 0 ? saved.submissions : prev.submissions,
      }));
      setVideoFile(null);
      setStatusMessage("Portfolio opgeslagen.");
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Opslaan mislukt."
      );
    } finally {
      setIsSavingPortfolio(false);
    }
  }

  async function handleAddHighlight(e: React.FormEvent) {
    e.preventDefault();
    setStatusMessage(null);
    setErrorMessage(null);

    const description = newHighlightDescription.trim();
    const submissionUrl = newHighlightSubmissionUrl.trim();

    if (!description) {
      setErrorMessage("Vul een omschrijving in voor de highlight.");
      return;
    }

    setIsAddingHighlight(true);
    try {
      const res = await fetch("/api/highlight", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          description,
          submissionUrl: submissionUrl || undefined,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.error || "Kon highlight niet toevoegen.");
      }

      const created: HighlightItem = {
        id: String(data?.uuid ?? data?.id ?? Date.now()),
        description: String(
          data?.description ?? data?.omschrijving ?? description
        ),
        submissionUrl:
          typeof data?.submissionUrl === "string"
            ? data.submissionUrl
            : submissionUrl || undefined,
        createdAt:
          typeof data?.createdAt === "string" ? data.createdAt : undefined,
      };

      setHighlights((prev) => [created, ...prev]);
      setNewHighlightDescription("");
      setNewHighlightSubmissionUrl("");
      setStatusMessage("Highlight opgeslagen in de database.");
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Highlight toevoegen mislukt."
      );
    } finally {
      setIsAddingHighlight(false);
    }
  }

  const visibleHighlights =
    selectedHighlightId === "all"
      ? highlights
      : highlights.filter((h) => h.id === selectedHighlightId);

  const displayPaths = parseStringList(learningPathsInput);

  return (
    <main className="portfolio-root min-h-screen bg-[#070b10] text-slate-100">
      {form.custom_css.trim() && <style>{form.custom_css}</style>}

      <div className="mx-auto max-w-5xl space-y-10 px-6 py-10">
        {/* Profiel / Header */}
        <header className="rounded-2xl border border-slate-800 bg-[#0d131c] p-6">
          <span className="inline-block rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
            SkillStack Portfolio
          </span>
          <h1 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            {form.name || (isLoading ? "Laden..." : "Nog geen naam ingesteld")}
          </h1>
          <p className="mt-1 text-sm font-medium text-emerald-400">
            {form.title || ""}
          </p>
          {form.bio && (
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {form.bio}
            </p>
          )}

          <div className="mt-4 flex flex-wrap gap-3 text-xs">
            {form.repoUrl && (
              <a
                href={form.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-slate-200"
              >
                Repository
              </a>
            )}
            {form.previewUrl && (
              <a
                href={form.previewUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-slate-200"
              >
                Preview
              </a>
            )}
            {form.submissionUrl && (
              <a
                href={form.submissionUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-emerald-300"
              >
                Inzending
              </a>
            )}
            {(form.videoUrl || form.videoFileName) && (
              <a
                href={form.videoUrl || form.videoFileName}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-slate-200"
              >
                Video
              </a>
            )}
          </div>
        </header>

        {statusMessage && (
          <p className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
            {statusMessage}
          </p>
        )}
        {errorMessage && (
          <p className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
            {errorMessage}
          </p>
        )}

        {/* Leerroutes uit DB */}
        <section className="space-y-3 rounded-2xl border border-slate-800 bg-[#0d131c] p-6">
          <h2 className="text-xl font-bold text-white">Leerroutes</h2>
          {displayPaths.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {displayPaths.map((p, idx) => (
                <div
                  key={`${p}-${idx}`}
                  className="rounded-xl border border-slate-800 bg-[#070b10] p-4 text-sm font-medium text-white"
                >
                  {p}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-400">
              Geen leerroutes in de database gevonden.
            </p>
          )}
        </section>

        {/* Programmeertalen / frameworks met sliders (1-5) + mening */}
        <section className="space-y-4 rounded-2xl border border-slate-800 bg-[#0d131c] p-6">
          <h2 className="text-xl font-bold text-white">
            Programmeertalen & frameworks (1–5 sliders + eigen mening)
          </h2>

          {form.techMetrics.length > 0 ? (
            <div className="space-y-3">
              {form.techMetrics.map((m) => {
                const score = computeTechScore(m);
                return (
                  <div
                    key={m.slug}
                    className="space-y-3 rounded-xl border border-slate-800 bg-[#070b10] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="font-semibold text-white">{m.name}</p>
                        <p className="text-xs text-slate-400">
                          Voltooid: {m.completedCount}/{m.assignmentCount} ·
                          Actualiteit: {m.recency}/5
                        </p>
                      </div>
                      <span className="rounded-lg bg-emerald-500/15 px-3 py-1 text-sm font-bold text-emerald-300">
                        Score: {score} / 100
                      </span>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="space-y-1 text-xs">
                        <div className="flex justify-between text-slate-300">
                          <span>Interesse</span>
                          <span className="font-semibold text-emerald-400">
                            {m.interest} / 5
                          </span>
                        </div>
                        <input
                          type="range"
                          min={1}
                          max={5}
                          step={1}
                          value={m.interest}
                          onChange={(e) =>
                            updateTechField(
                              m.slug,
                              "interest",
                              Number(e.target.value)
                            )
                          }
                          className="w-full accent-emerald-400"
                        />
                      </label>

                      <label className="space-y-1 text-xs">
                        <div className="flex justify-between text-slate-300">
                          <span>Hoe goed ben je hierin (zelfbeoordeling)</span>
                          <span className="font-semibold text-emerald-400">
                            {m.selfRating} / 5
                          </span>
                        </div>
                        <input
                          type="range"
                          min={1}
                          max={5}
                          step={1}
                          value={m.selfRating}
                          onChange={(e) =>
                            updateTechField(
                              m.slug,
                              "selfRating",
                              Number(e.target.value)
                            )
                          }
                          className="w-full accent-emerald-400"
                        />
                      </label>
                    </div>

                    <div>
                      <label className="block text-xs text-slate-400">
                        Jouw mening / hoe vind je het werken met {m.name}?
                      </label>
                      <input
                        type="text"
                        value={m.opinion}
                        onChange={(e) =>
                          updateTechField(m.slug, "opinion", e.target.value)
                        }
                        placeholder={`Jouw mening over ${m.name}...`}
                        className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-sm text-white placeholder-slate-500"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-slate-400">
              Geen talen beschikbaar.
            </p>
          )}
        </section>

        {/* Echte inzendingen uit DB */}
        <section className="space-y-3 rounded-2xl border border-slate-800 bg-[#0d131c] p-6">
          <h2 className="text-xl font-bold text-white">
            Inzendingen uit database ({form.submissions.length})
          </h2>
          {form.submissions.length > 0 ? (
            <ul className="space-y-2">
              {form.submissions.map((sub) => (
                <li
                  key={sub.uuid}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-[#070b10] px-4 py-3 text-sm"
                >
                  <div>
                    <p className="font-medium text-white">
                      {sub.assignmentTitle || sub.assignmentSlug}
                    </p>
                    <p className="text-xs text-slate-400">
                      Type: {sub.assignmentType || "—"} · Tech:{" "}
                      {sub.techName || "—"} · Status:{" "}
                      {sub.completedAt ? "Voltooid" : "Bezig"}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-xs">
                    {typeof sub.score === "number" && (
                      <span className="text-emerald-400">
                        Score: {sub.score}
                      </span>
                    )}
                    {(sub.previewUrl || sub.repoUrl) && (
                      <a
                        href={sub.previewUrl || sub.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-emerald-300 underline"
                      >
                        Bekijk →
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-slate-400">
              Geen `submission`-records in de database gevonden.
            </p>
          )}
        </section>

        {/* Portfolio opslaan -> POST /api/portfolio */}
        <form
          onSubmit={handleSavePortfolio}
          className="space-y-5 rounded-2xl border border-slate-800 bg-[#0d131c] p-6"
        >
          <h2 className="text-xl font-bold text-white">Portfolio opslaan</h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-slate-300">
                Naam
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => updateField("name", e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070b10] px-3 py-2 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300">
                Titel
              </label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => updateField("title", e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070b10] px-3 py-2 text-sm text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300">
              Biografie
            </label>
            <textarea
              rows={3}
              value={form.bio}
              onChange={(e) => updateField("bio", e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070b10] px-3 py-2 text-sm text-white"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-slate-300">
                Leerroutes (komma-gescheiden)
              </label>
              <input
                type="text"
                value={learningPathsInput}
                onChange={(e) => setLearningPathsInput(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070b10] px-3 py-2 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300">
                Talen (komma-gescheiden)
              </label>
              <input
                type="text"
                value={languagesInput}
                onChange={(e) => setLanguagesInput(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070b10] px-3 py-2 text-sm text-white"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-slate-300">
                Repository URL
              </label>
              <input
                type="text"
                value={form.repoUrl}
                onChange={(e) => updateField("repoUrl", e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070b10] px-3 py-2 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300">
                Preview URL
              </label>
              <input
                type="text"
                value={form.previewUrl}
                onChange={(e) => updateField("previewUrl", e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070b10] px-3 py-2 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300">
                Video / YouTube URL
              </label>
              <input
                type="text"
                value={form.videoUrl}
                onChange={(e) => updateField("videoUrl", e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070b10] px-3 py-2 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300">
                Video bestand uploaden
              </label>
              <input
                type="file"
                accept="video/*"
                onChange={(e) => setVideoFile(e.target.files?.[0] ?? null)}
                className="mt-1 block w-full rounded-lg border border-slate-700 bg-[#070b10] px-3 py-2 text-xs text-slate-300"
              />
              {form.videoFileName && (
                <p className="mt-1 text-xs text-emerald-400">
                  Huidig bestand: {form.videoFileName}
                </p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-300">
                Inzending URL
              </label>
              <input
                type="text"
                value={form.submissionUrl}
                onChange={(e) => updateField("submissionUrl", e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070b10] px-3 py-2 text-sm text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300">
              Uitgelichte omschrijving
            </label>
            <textarea
              rows={2}
              value={form.highlight_description}
              onChange={(e) =>
                updateField("highlight_description", e.target.value)
              }
              className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070b10] px-3 py-2 text-sm text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300">
              Eigen CSS (`custom_css`)
            </label>
            <textarea
              rows={3}
              value={form.custom_css}
              onChange={(e) => updateField("custom_css", e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070b10] px-3 py-2 font-mono text-xs text-white"
            />
          </div>

          <button
            type="submit"
            disabled={isSavingPortfolio}
            className="rounded-lg bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-300 disabled:opacity-50"
          >
            {isSavingPortfolio ? "Opslaan..." : "Save portfolio"}
          </button>
        </form>

        {/* Highlights -> GET/POST /api/highlight */}
        <section className="space-y-4 rounded-2xl border border-slate-800 bg-[#0d131c] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold text-white">Highlights</h2>

            <select
              aria-label="Filter highlight"
              value={selectedHighlightId}
              onChange={(e) => setSelectedHighlightId(e.target.value)}
              className="rounded-lg border border-slate-700 bg-[#070b10] px-3 py-1.5 text-sm text-slate-200"
            >
              <option value="all">Alle highlights</option>
              {highlights.map((h) => (
                <option key={h.id} value={h.id}>
                  {h.description || "Highlight"}
                </option>
              ))}
            </select>
          </div>

          <form
            onSubmit={handleAddHighlight}
            className="grid gap-3 sm:grid-cols-12"
          >
            <input
              type="text"
              value={newHighlightDescription}
              onChange={(e) => setNewHighlightDescription(e.target.value)}
              placeholder="Nieuwe highlight omschrijving..."
              className="rounded-lg border border-slate-700 bg-[#070b10] px-3 py-2 text-sm text-white placeholder-slate-500 sm:col-span-6"
            />
            <input
              type="text"
              value={newHighlightSubmissionUrl}
              onChange={(e) => setNewHighlightSubmissionUrl(e.target.value)}
              placeholder="Link naar inzending (optioneel)..."
              className="rounded-lg border border-slate-700 bg-[#070b10] px-3 py-2 text-sm text-white placeholder-slate-500 sm:col-span-4"
            />
            <button
              type="submit"
              disabled={isAddingHighlight}
              className="rounded-lg bg-emerald-400 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-300 disabled:opacity-50 sm:col-span-2"
            >
              {isAddingHighlight ? "Toevoegen..." : "+ Add"}
            </button>
          </form>

          <ul className="space-y-2 pt-2">
            {visibleHighlights.map((h) => (
              <li
                key={h.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-[#070b10] px-4 py-3 text-sm text-slate-200"
              >
                <span>{h.description || "Highlight"}</span>
                {h.submissionUrl && (
                  <a
                    href={h.submissionUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-medium text-emerald-400 underline"
                  >
                    Inzending →
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}