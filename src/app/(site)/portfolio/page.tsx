"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  LearningPathsSection,
  type LearningPathItem,
} from "../../../components/portfolio/LearningPathsSection";
import {
  PortfolioOverview,
  type HighlightItem as OverviewHighlightItem,
  type PortfolioLanguageItem,
} from "../../../components/portfolio/PortfolioOverview";

type HighlightRecord = {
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

type PortfolioFormState = {
  id?: string;
  name: string;
  title: string;
  bio: string;
  customCss: string;
  learningPaths: string[];
  languages: string[];
  techMetrics: TechMetric[];
  submissions: SubmissionItem[];
  highlightDescription: string;
  submissionUrl: string;
  repoUrl: string;
  previewUrl: string;
  videoUrl: string;
  videoFileName: string;
  updatedAt?: string;
};

const EMPTY_FORM: PortfolioFormState = {
  name: "",
  title: "",
  bio: "",
  customCss: "",
  learningPaths: [],
  languages: [],
  techMetrics: [],
  submissions: [],
  highlightDescription: "",
  submissionUrl: "",
  repoUrl: "",
  previewUrl: "",
  videoUrl: "",
  videoFileName: "",
};

function clampScale1to5(value: unknown, fallback = 3): number {
  const num = Number(value);
  if (Number.isNaN(num)) return fallback;
  return Math.min(5, Math.max(1, Math.round(num)));
}

function computeLanguageScore100(metric: TechMetric): number {
  const interestPart = (clampScale1to5(metric.interest) / 5) * 25;
  const selfRatingPart = (clampScale1to5(metric.selfRating) / 5) * 25;
  const recencyPart = (clampScale1to5(metric.recency) / 5) * 20;
  const experiencePart = Math.min(30, metric.completedCount * 5);
  return Math.round(
    Math.min(100, interestPart + selfRatingPart + recencyPart + experiencePart)
  );
}

function parseCommaOrArray(value: unknown): string[] {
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

function normalizePortfolioResponse(
  raw: Record<string, unknown> | null | undefined
): PortfolioFormState {
  if (!raw || typeof raw !== "object") return { ...EMPTY_FORM };

  return {
    id: typeof raw.id === "string" ? raw.id : undefined,
    name: String(raw.name ?? raw.naam ?? ""),
    title: String(raw.title ?? raw.titel ?? ""),
    bio: String(raw.bio ?? ""),
    customCss: String(raw.custom_css ?? raw.customCss ?? ""),
    learningPaths: parseCommaOrArray(raw.learning_paths ?? raw.leerroutes),
    languages: parseCommaOrArray(raw.languages ?? raw.talen),
    techMetrics: Array.isArray(raw.techMetrics)
      ? (raw.techMetrics as TechMetric[]).map((item) => ({
          ...item,
          interest: clampScale1to5(item.interest, 3),
          selfRating: clampScale1to5(item.selfRating, 3),
          opinion: typeof item.opinion === "string" ? item.opinion : "",
        }))
      : [],
    submissions: Array.isArray(raw.submissions)
      ? (raw.submissions as SubmissionItem[])
      : [],
    highlightDescription: String(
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
    updatedAt:
      typeof raw.updated_at === "string"
        ? raw.updated_at
        : typeof raw.updatedAt === "string"
        ? raw.updatedAt
        : undefined,
  };
}

export default function PortfolioPage() {
  const [form, setForm] = useState<PortfolioFormState>({ ...EMPTY_FORM });
  const [learningPathsInput, setLearningPathsInput] = useState("");
  const [languagesInput, setLanguagesInput] = useState("");
  const [hiddenPathIds, setHiddenPathIds] = useState<string[]>([]);
  const [videoFile, setVideoFile] = useState<File | null>(null);

  const [highlights, setHighlights] = useState<HighlightRecord[]>([]);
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

    async function loadPortfolioPage() {
      setIsLoading(true);
      try {
        const [portfolioRes, highlightsRes] = await Promise.all([
          fetch("/api/portfolio", { cache: "no-store" }),
          fetch("/api/highlight", { cache: "no-store" }),
        ]);

        if (portfolioRes.ok) {
          const portfolioJson = await portfolioRes.json();
          const record = Array.isArray(portfolioJson)
            ? portfolioJson[0]
            : portfolioJson?.portfolio ?? portfolioJson;

          if (active) {
            const normalized = normalizePortfolioResponse(record);
            setForm(normalized);
            setLearningPathsInput(normalized.learningPaths.join(", "));
            setLanguagesInput(normalized.languages.join(", "));
          }
        }

        if (highlightsRes.ok) {
          const highlightsJson = await highlightsRes.json();
          const list = Array.isArray(highlightsJson)
            ? highlightsJson
            : highlightsJson?.highlights ?? [];

          if (active) {
            setHighlights(
              list.map((item: Record<string, unknown>, idx: number) => ({
                id: String(item.uuid ?? item.id ?? idx),
                description: String(
                  item.description ?? item.omschrijving ?? ""
                ),
                submissionUrl:
                  typeof item.submissionUrl === "string"
                    ? item.submissionUrl
                    : undefined,
                createdAt:
                  typeof item.createdAt === "string"
                    ? item.createdAt
                    : undefined,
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

    loadPortfolioPage();
    return () => {
      active = false;
    };
  }, []);

  function updateField<K extends keyof PortfolioFormState>(
    key: K,
    value: PortfolioFormState[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function updateLanguageField(
    slug: string,
    field: "interest" | "selfRating" | "opinion",
    value: number | string
  ) {
    setForm((prev) => ({
      ...prev,
      techMetrics: prev.techMetrics.map((metric) =>
        metric.slug === slug
          ? {
              ...metric,
              interest:
                field === "interest"
                  ? clampScale1to5(value, metric.interest)
                  : metric.interest,
              selfRating:
                field === "selfRating"
                  ? clampScale1to5(value, metric.selfRating)
                  : metric.selfRating,
              opinion: field === "opinion" ? String(value) : metric.opinion,
            }
          : metric
      ),
    }));
  }

  const parsedPathNames = parseCommaOrArray(learningPathsInput);

  const learningPathItems: LearningPathItem[] = useMemo(() => {
    return parsedPathNames.map((pathName, idx) => {
      const id = `path-${idx}-${pathName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
      return {
        id,
        name: pathName,
        visible: !hiddenPathIds.includes(id),
      };
    });
  }, [parsedPathNames, hiddenPathIds]);

  function handleToggleLearningPath(id: string) {
    setHiddenPathIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  const overviewLanguages: PortfolioLanguageItem[] = useMemo(() => {
    return form.techMetrics.map((metric) => {
      const score100 = computeLanguageScore100(metric);
      const scoreOutOf5 = ((score100 / 100) * 5).toFixed(1);
      return {
        slug: metric.slug,
        name: metric.name,
        interest: clampScale1to5(metric.interest),
        selfRating: clampScale1to5(metric.selfRating),
        completedAssignments: metric.completedCount,
        recency: metric.recency,
        score: scoreOutOf5,
      };
    });
  }, [form.techMetrics]);

  const principlesLevel = useMemo(() => {
    const completedCount = form.submissions.filter(
      (sub) => sub.completedAt !== null
    ).length;
    const totalCount = form.submissions.length;

    if (totalCount === 0 && overviewLanguages.length === 0) {
      return "3.0";
    }

    const avgLanguageScore =
      overviewLanguages.length > 0
        ? overviewLanguages.reduce((sum, item) => sum + Number(item.score || 0), 0) /
          overviewLanguages.length
        : 3;

    const submissionFactor =
      totalCount > 0 ? (completedCount / totalCount) * 5 : avgLanguageScore;

    return ((avgLanguageScore * 0.6 + submissionFactor * 0.4)).toFixed(1);
  }, [form.submissions, overviewLanguages]);

  const overviewHighlights: OverviewHighlightItem[] = useMemo(() => {
    return highlights.map((item) => ({
      id: item.id,
      description: item.description,
    }));
  }, [highlights]);

  async function handleSavePortfolio(e: React.FormEvent) {
    e.preventDefault();
    setStatusMessage(null);
    setErrorMessage(null);
    setIsSavingPortfolio(true);

    const activePaths = learningPathItems
      .filter((item) => item.visible)
      .map((item) => item.name);
    const languages = parseCommaOrArray(languagesInput);
    const skillPreferences = form.techMetrics.map((metric) => ({
      slug: metric.slug,
      name: metric.name,
      interest: clampScale1to5(metric.interest),
      selfRating: clampScale1to5(metric.selfRating),
      opinion: metric.opinion,
    }));

    try {
      let res: Response;

      if (videoFile) {
        const formData = new FormData();
        formData.append("name", form.name);
        formData.append("title", form.title);
        formData.append("bio", form.bio);
        formData.append("custom_css", form.customCss);
        formData.append("learning_paths", JSON.stringify(activePaths));
        formData.append("languages", JSON.stringify(languages));
        formData.append("skillPreferences", JSON.stringify(skillPreferences));
        formData.append("highlight_description", form.highlightDescription);
        formData.append("submissionUrl", form.submissionUrl);
        formData.append("repoUrl", form.repoUrl);
        formData.append("previewUrl", form.previewUrl);
        formData.append("videoUrl", form.videoUrl);
        formData.append("videoFileName", form.videoFileName);
        formData.append("videoFile", videoFile);

        res = await fetch("/api/portfolio", {
          method: "POST",
          body: formData,
        });
      } else {
        const payload = {
          ...form,
          custom_css: form.customCss,
          learning_paths: activePaths,
          languages,
          skillPreferences,
          highlight_description: form.highlightDescription,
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

      const saved = normalizePortfolioResponse(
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

      const created: HighlightRecord = {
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

  return (
    <main className="portfolio-root min-h-screen bg-[#070b10] text-slate-100">
      {form.customCss.trim() && <style>{form.customCss}</style>}

      <div className="mx-auto max-w-5xl space-y-10 px-6 py-10">
        {isLoading && (
          <p className="text-sm text-slate-400">Portfolio laden...</p>
        )}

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

        <PortfolioOverview
          name={form.name}
          title={form.title}
          bio={form.bio}
          learningPaths={learningPathItems}
          languages={overviewLanguages}
          principlesLevel={principlesLevel}
          highlightDescription={form.highlightDescription}
          highlights={overviewHighlights}
          selectedHighlightId={selectedHighlightId}
          onFilterHighlightChange={setSelectedHighlightId}
          repoUrl={form.repoUrl}
          previewUrl={form.previewUrl}
          videoUrl={form.videoUrl}
          videoFileName={form.videoFileName}
        />

        <LearningPathsSection
          learningPaths={learningPathItems}
          onTogglePath={handleToggleLearningPath}
        />

        {/* Sliders (1-5) + eigen mening per taal */}
        <section className="space-y-4 rounded-2xl border border-slate-800 bg-[#0d131c] p-6">
          <h2 className="text-xl font-bold text-white">
            Programmeertalen & frameworks (1–5 sliders + eigen mening)
          </h2>

          {form.techMetrics.length === 0 ? (
            <p className="text-sm text-slate-400">
              Geen talen beschikbaar.
            </p>
          ) : (
            <div className="space-y-3">
              {form.techMetrics.map((metric) => {
                const score100 = computeLanguageScore100(metric);
                return (
                  <div
                    key={metric.slug}
                    className="space-y-3 rounded-xl border border-slate-800 bg-[#070b10] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="font-semibold text-white">
                          {metric.name}
                        </p>
                        <p className="text-xs text-slate-400">
                          Voltooid: {metric.completedCount}/
                          {metric.assignmentCount} · Actualiteit:{" "}
                          {metric.recency}/5
                        </p>
                      </div>
                      <span className="rounded-lg bg-emerald-500/15 px-3 py-1 text-sm font-bold text-emerald-300">
                        Score: {score100} / 100
                      </span>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="space-y-1 text-xs">
                        <div className="flex justify-between text-slate-300">
                          <span>Interesse</span>
                          <span className="font-semibold text-emerald-400">
                            {metric.interest} / 5
                          </span>
                        </div>
                        <input
                          type="range"
                          min={1}
                          max={5}
                          step={1}
                          value={metric.interest}
                          onChange={(e) =>
                            updateLanguageField(
                              metric.slug,
                              "interest",
                              Number(e.target.value)
                            )
                          }
                          className="w-full accent-emerald-400"
                        />
                      </label>

                      <label className="space-y-1 text-xs">
                        <div className="flex justify-between text-slate-300">
                          <span>Zelfbeoordeling</span>
                          <span className="font-semibold text-emerald-400">
                            {metric.selfRating} / 5
                          </span>
                        </div>
                        <input
                          type="range"
                          min={1}
                          max={5}
                          step={1}
                          value={metric.selfRating}
                          onChange={(e) =>
                            updateLanguageField(
                              metric.slug,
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
                        Eigen mening over {metric.name}
                      </label>
                      <input
                        type="text"
                        value={metric.opinion}
                        onChange={(e) =>
                          updateLanguageField(
                            metric.slug,
                            "opinion",
                            e.target.value
                          )
                        }
                        placeholder={`Jouw mening over ${metric.name}...`}
                        className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-sm text-white placeholder-slate-500"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Portfolio opslaan */}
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
              value={form.highlightDescription}
              onChange={(e) =>
                updateField("highlightDescription", e.target.value)
              }
              className="mt-1 w-full rounded-lg border border-slate-700 bg-[#070b10] px-3 py-2 text-sm text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300">
              Eigen CSS (`customCss`)
            </label>
            <textarea
              rows={3}
              value={form.customCss}
              onChange={(e) => updateField("customCss", e.target.value)}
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

        {/* Highlights */}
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
              {highlights.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.description || "Highlight"}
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
            {(selectedHighlightId === "all"
              ? highlights
              : highlights.filter((item) => item.id === selectedHighlightId)
            ).map((item) => (
              <li
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-[#070b10] px-4 py-3 text-sm text-slate-200"
              >
                <span>{item.description || "Highlight"}</span>
                {item.submissionUrl && (
                  <a
                    href={item.submissionUrl}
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