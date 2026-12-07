"use client";

export type LearningPathItem = {
  id: string;
  name: string;
  visible: boolean;
};

export type PortfolioLanguageItem = {
  slug: string;
  name: string;
  interest: number;
  selfRating: number;
  completedAssignments: number;
  recency: number;
  score: string;
};

export type HighlightItem = {
  id: string;
  description: string;
};

type PortfolioOverviewProps = {
  name: string;
  title: string;
  bio: string;
  learningPaths: LearningPathItem[];
  languages: PortfolioLanguageItem[];
  principlesLevel: string;
  highlightDescription: string;
  highlights?: HighlightItem[];
  selectedHighlightId?: string;
  onFilterHighlightChange?: (id: string) => void;
  repoUrl: string;
  previewUrl: string;
  videoUrl: string;
  videoFileName: string;
};

function sanitizeUrl(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("/")
  ) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export function PortfolioOverview({
  name,
  title,
  bio,
  learningPaths,
  languages,
  principlesLevel,
  highlightDescription,
  highlights = [],
  selectedHighlightId = "all",
  onFilterHighlightChange,
  repoUrl,
  previewUrl,
  videoUrl,
  videoFileName,
}: PortfolioOverviewProps) {
  const isUploadedVideo = videoFileName.startsWith("/uploads/");

  const safeRepoUrl = sanitizeUrl(repoUrl);
  const safePreviewUrl = sanitizeUrl(previewUrl);
  const safeVideoUrl = sanitizeUrl(videoUrl);

  const visiblePaths = learningPaths.filter((item) => item.visible);
  const totalCompletedAssignments = languages.reduce(
    (sum, item) => sum + Math.max(0, Number(item.completedAssignments || 0)),
    0
  );
  const averageRecency =
    languages.length > 0
      ? (
          languages.reduce(
            (sum, item) =>
              sum + Math.max(0, Math.min(5, Number(item.recency || 0))),
            0
          ) / languages.length
        ).toFixed(1)
      : "0.0";

  const principlesScore = Math.max(
    0,
    Math.min(5, Number(principlesLevel) || 0)
  );
  const principlesPercentage = Math.round((principlesScore / 5) * 100);

  const highlightList: HighlightItem[] =
    highlights.length > 0
      ? highlights
      : highlightDescription
      ? [
          {
            id: "current",
            description: highlightDescription,
          },
        ]
      : [];

  const filteredHighlights =
    !selectedHighlightId || selectedHighlightId === "all"
      ? highlightList
      : highlightList.filter((item) => item.id === selectedHighlightId);

  return (
    <section className="portfolio-preview space-y-12 rounded-2xl border border-emerald-500/20 bg-[#070b10] p-6 text-slate-100 shadow-2xl sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white">{name || "Portfolio"}</h2>
          {title && <p className="text-sm text-slate-400">{title}</p>}
        </div>
      </div>

      {/* KPI / Summary bar */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-800 bg-[#0d131c] p-5">
          <div className="text-3xl font-bold text-emerald-400">
            {visiblePaths.length}
          </div>
          <div className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-400">
            Actieve leerroutes
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#0d131c] p-5">
          <div className="text-3xl font-bold text-slate-100">
            {totalCompletedAssignments}
          </div>
          <div className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-400">
            Voltooide opdrachten
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#0d131c] p-5">
          <div className="text-3xl font-bold text-emerald-400">
            {languages.length}
          </div>
          <div className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-400">
            Talen & frameworks
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#0d131c] p-5">
          <div className="text-3xl font-bold text-slate-100">
            {principlesLevel}
          </div>
          <div className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-400">
            Principes score (/ 5)
          </div>
        </div>
      </div>

      {/* Selected learning paths */}
      <div className="space-y-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-400/80">
            LEERPADEN
          </p>
          <h3 className="mt-1 text-2xl font-bold text-white">Mijn leerroutes</h3>
          <p className="text-sm text-slate-400">
            Actieve en geselecteerde routes uit jouw profiel en leerpaden.
          </p>
        </div>

        {visiblePaths.length === 0 ? (
          <div className="rounded-xl border border-slate-800 bg-[#0d131c] p-5 text-sm text-slate-400">
            Geen zichtbare leerroutes geselecteerd.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-3">
            {visiblePaths.map((learningPath, index) => {
              const progressPercentage = Math.min(
                100,
                Math.max(20, 45 + index * 18)
              );
              return (
                <div
                  key={learningPath.id}
                  className="rounded-xl border border-slate-800 bg-[#0d131c] p-5 transition hover:border-emerald-500/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-xs font-bold text-emerald-400">
                      0{index + 1}
                    </span>
                    <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
                      Actief
                    </span>
                  </div>

                  <h4 className="mt-4 text-lg font-semibold text-white">
                    {learningPath.name}
                  </h4>
                  <p className="mt-1 text-xs text-slate-400">
                    Onderdeel van je geselecteerde portfolio-leerroutes.
                  </p>

                  <div className="mt-5">
                    <div className="mb-1.5 flex justify-between text-xs text-slate-400">
                      <span>Voortgang</span>
                      <span className="text-emerald-400">
                        {progressPercentage}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className="h-full rounded-full bg-emerald-400"
                        style={{ width: `${progressPercentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Languages & frameworks */}
      <div className="space-y-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-400/80">
            VAARDIGHEDEN
          </p>
          <h3 className="mt-1 text-2xl font-bold text-white">
            Waar ik sterk in ben
          </h3>
          <p className="text-sm text-slate-400">
            Score op basis van interesse, zelfbeoordeling, voltooide opdrachten
            en actualiteit.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-800 bg-[#0d131c]">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400">
                <th className="px-5 py-3.5">Taal / Framework</th>
                <th className="px-4 py-3.5">Interesse</th>
                <th className="px-4 py-3.5">Zelfbeoordeling</th>
                <th className="px-4 py-3.5">Ervaring</th>
                <th className="px-4 py-3.5">Actualiteit</th>
                <th className="px-5 py-3.5 text-right">Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {languages.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-6 text-center text-slate-400"
                  >
                    Nog geen talen of frameworks beschikbaar.
                  </td>
                </tr>
              ) : (
                languages.map((language) => {
                  const interestDots = Math.max(
                    1,
                    Math.min(5, Math.round(language.interest))
                  );
                  const selfRatingDots = Math.max(
                    1,
                    Math.min(5, Math.round(language.selfRating))
                  );
                  const experiencePercentage = Math.min(
                    100,
                    Math.max(0, (language.completedAssignments / 10) * 100)
                  );
                  const recencyPercentage = Math.min(
                    100,
                    Math.max(0, (language.recency / 5) * 100)
                  );

                  return (
                    <tr
                      key={language.slug}
                      className="hover:bg-slate-900/60"
                    >
                      <td className="px-5 py-4 font-semibold text-white">
                        {language.name}
                      </td>

                      <td className="px-4 py-4">
                        <div
                          className="flex items-center gap-1"
                          title={`${language.interest}/5`}
                        >
                          {[1, 2, 3, 4, 5].map((dot) => (
                            <span
                              key={dot}
                              className={`h-2.5 w-2.5 rounded-full ${
                                dot <= interestDots
                                  ? "bg-emerald-400"
                                  : "bg-slate-700"
                              }`}
                            />
                          ))}
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        <div
                          className="flex items-center gap-1"
                          title={`${language.selfRating}/5`}
                        >
                          {[1, 2, 3, 4, 5].map((dot) => (
                            <span
                              key={dot}
                              className={`h-2.5 w-2.5 rounded-full ${
                                dot <= selfRatingDots
                                  ? "bg-violet-400"
                                  : "bg-slate-700"
                              }`}
                            />
                          ))}
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-800">
                            <div
                              className="h-full rounded-full bg-sky-400"
                              style={{ width: `${experiencePercentage}%` }}
                            />
                          </div>
                          <span className="text-xs text-slate-300">
                            {language.completedAssignments}
                          </span>
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-800">
                            <div
                              className="h-full rounded-full bg-emerald-400"
                              style={{ width: `${recencyPercentage}%` }}
                            />
                          </div>
                          <span className="text-xs text-slate-300">
                            {language.recency}/5
                          </span>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-right">
                        <span className="inline-flex items-center justify-center rounded-full border border-emerald-400/50 bg-emerald-400/10 px-3 py-1 text-xs font-bold text-emerald-300">
                          {language.score} / 5
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Cross-path mastery */}
      <div className="space-y-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-400/80">
            PROGRAMMEERPRINCIPES
          </p>
          <h3 className="mt-1 text-2xl font-bold text-white">
            Beheersing over alle routes heen
          </h3>
          <p className="text-sm text-slate-400">
            Leerroute-overstijgende beheersing en gemiddelde actualiteit (
            {averageRecency}/5).
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <div className="space-y-4 rounded-xl border border-slate-800 bg-[#0d131c] p-5 lg:col-span-2">
            {languages.length === 0 ? (
              <p className="text-sm text-slate-400">
                Nog geen data voor beheersing.
              </p>
            ) : (
              languages.slice(0, 6).map((language) => {
                const numericScore = Math.max(
                  0,
                  Math.min(5, Number(language.score) || 0)
                );
                const barPercentage = Math.round((numericScore / 5) * 100);
                return (
                  <div key={language.slug}>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-200">
                        {language.name}
                      </span>
                      <span className="font-semibold text-emerald-400">
                        {barPercentage}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className="h-full rounded-full bg-emerald-400"
                        style={{ width: `${barPercentage}%` }}
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="flex flex-col items-center justify-center rounded-xl border border-slate-800 bg-[#0d131c] p-6 text-center">
            <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-emerald-400/80 bg-emerald-500/5">
              <div>
                <div className="text-2xl font-bold text-white">
                  {principlesLevel}
                </div>
                <div className="text-[10px] uppercase tracking-wider text-emerald-300">
                  van 5.0
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm font-semibold text-white">
              Beheersingsniveau ({principlesPercentage}%)
            </p>
            <p className="mt-1 text-xs text-slate-400">
              {bio || "Persoonlijke biografie en leerroute-overstijgende score."}
            </p>
          </div>
        </div>
      </div>

      {/* Highlights & Links / Media */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-400/80">
              HIGHLIGHTS & LINKS
            </p>
            <h3 className="mt-1 text-2xl font-bold text-white">
              Highlights en media
            </h3>
          </div>

          {onFilterHighlightChange && highlightList.length > 0 && (
            <select
              value={selectedHighlightId}
              onChange={(e) => onFilterHighlightChange(e.target.value)}
              className="rounded-lg border border-slate-700 bg-[#0d131c] px-3 py-1.5 text-xs text-slate-200"
            >
              <option value="all">Alles</option>
              {highlightList.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.description || "Highlight"}
                </option>
              ))}
            </select>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-3 rounded-xl border border-slate-800 bg-[#0d131c] p-5">
            <h4 className="text-sm font-semibold text-white">Highlights</h4>
            {filteredHighlights.length === 0 ? (
              <p className="text-xs text-slate-400">
                Geen highlights beschikbaar.
              </p>
            ) : (
              <ul className="space-y-2 text-xs text-slate-300">
                {filteredHighlights.map((item) => (
                  <li
                    key={item.id}
                    className="rounded border border-slate-800 p-3"
                  >
                    {item.description}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="space-y-2 rounded-xl border border-slate-800 bg-[#0d131c] p-5 text-xs text-slate-300">
            <h4 className="text-sm font-semibold text-white">Links & Media</h4>
            {safeRepoUrl && (
              <div>
                Repository:{" "}
                <a
                  href={safeRepoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-emerald-400 underline"
                >
                  {safeRepoUrl}
                </a>
              </div>
            )}
            {safePreviewUrl && (
              <div>
                Preview:{" "}
                <a
                  href={safePreviewUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-emerald-400 underline"
                >
                  {safePreviewUrl}
                </a>
              </div>
            )}
            {safeVideoUrl && (
              <div>
                Video:{" "}
                <a
                  href={safeVideoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-emerald-400 underline"
                >
                  {safeVideoUrl}
                </a>
              </div>
            )}
            {videoFileName && (
              <div>
                Bestand:{" "}
                <span className="text-slate-200">{videoFileName}</span>
                {isUploadedVideo ? " (geüpload)" : ""}
              </div>
            )}
            {!safeRepoUrl &&
              !safePreviewUrl &&
              !safeVideoUrl &&
              !videoFileName && (
                <p className="text-slate-400">
                  Geen links of media ingesteld.
                </p>
              )}
          </div>
        </div>
      </div>
    </section>
  );
}