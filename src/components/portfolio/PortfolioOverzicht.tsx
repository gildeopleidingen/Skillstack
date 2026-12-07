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
  if (
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("/")
  ) {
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

  const zichtbareRoutes = leerroutes.filter((r) => r.zichtbaar);
  const totaalVoltooideOpdrachten = talen.reduce(
    (som, t) => som + Math.max(0, Number(t.voltooideOpdrachten || 0)),
    0
  );
  const gemiddeldeActualiteit =
    talen.length > 0
      ? (
          talen.reduce((som, t) => som + Math.max(0, Math.min(5, Number(t.actualiteit || 0))), 0) /
          talen.length
        ).toFixed(1)
      : "0.0";

  const principesGetal = Math.max(0, Math.min(5, Number(principesNiveau) || 0));
  const principesPercentage = Math.round((principesGetal / 5) * 100);

  return (
    <section className="portfolio-preview space-y-12 rounded-2xl border border-emerald-500/20 bg-[#070b10] p-6 sm:p-8 text-slate-100 shadow-2xl">
      {/* KPI / Overzichtsbalk (4 kaarten uit wireframe) */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-800 bg-[#0d131c] p-5">
          <div className="text-3xl font-bold text-emerald-400">
            {zichtbareRoutes.length}
          </div>
          <div className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-400">
            Actieve leerroutes
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#0d131c] p-5">
          <div className="text-3xl font-bold text-slate-100">
            {totaalVoltooideOpdrachten}
          </div>
          <div className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-400">
            Voltooide opdrachten
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#0d131c] p-5">
          <div className="text-3xl font-bold text-emerald-400">
            {talen.length}
          </div>
          <div className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-400">
            Talen & frameworks
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#0d131c] p-5">
          <div className="text-3xl font-bold text-slate-100">
            {principesNiveau}
          </div>
          <div className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-400">
            Principes score (/ 5)
          </div>
        </div>
      </div>

      {/* Geselecteerde leerroutes */}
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

        {zichtbareRoutes.length === 0 ? (
          <div className="rounded-xl border border-slate-800 bg-[#0d131c] p-5 text-sm text-slate-400">
            Geen zichtbare leerroutes geselecteerd.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-3">
            {zichtbareRoutes.map((route, idx) => {
              const progressPct = Math.min(100, Math.max(20, 45 + idx * 18));
              return (
                <div
                  key={route.id}
                  className="rounded-xl border border-slate-800 bg-[#0d131c] p-5 transition hover:border-emerald-500/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-xs font-bold text-emerald-400">
                      0{idx + 1}
                    </span>
                    <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
                      Actief
                    </span>
                  </div>

                  <h4 className="mt-4 text-lg font-semibold text-white">{route.naam}</h4>
                  <p className="mt-1 text-xs text-slate-400">
                    Onderdeel van je geselecteerde portfolio-leerroutes.
                  </p>

                  <div className="mt-5">
                    <div className="mb-1.5 flex justify-between text-xs text-slate-400">
                      <span>Voortgang</span>
                      <span className="text-emerald-400">{progressPct}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className="h-full rounded-full bg-emerald-400"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Waar ik sterk in ben (Tabel met interesse, zelfbeoordeling, ervaring, actualiteit & score) */}
      <div className="space-y-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-400/80">
            VAARDIGHEDEN
          </p>
          <h3 className="mt-1 text-2xl font-bold text-white">Waar ik sterk in ben</h3>
          <p className="text-sm text-slate-400">
            Score op basis van interesse, zelfbeoordeling, voltooide opdrachten en actualiteit.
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
              {talen.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-6 text-center text-slate-400">
                    Nog geen talen of frameworks beschikbaar.
                  </td>
                </tr>
              ) : (
                talen.map((taal) => {
                  const interesseDots = Math.max(1, Math.min(5, Math.round(taal.interesse)));
                  const zelfDots = Math.max(1, Math.min(5, Math.round(taal.zelfbeoordeling)));
                  const ervaringPct = Math.min(100, Math.max(0, (taal.voltooideOpdrachten / 10) * 100));
                  const actualiteitPct = Math.min(100, Math.max(0, (taal.actualiteit / 5) * 100));

                  return (
                    <tr key={taal.slug} className="hover:bg-slate-900/60">
                      <td className="px-5 py-4 font-semibold text-white">{taal.name}</td>

                      <td className="px-4 py-4">
                        <div className="flex items-center gap-1" title={`${taal.interesse}/5`}>
                          {[1, 2, 3, 4, 5].map((n) => (
                            <span
                              key={n}
                              className={`h-2.5 w-2.5 rounded-full ${
                                n <= interesseDots ? "bg-emerald-400" : "bg-slate-700"
                              }`}
                            />
                          ))}
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        <div className="flex items-center gap-1" title={`${taal.zelfbeoordeling}/5`}>
                          {[1, 2, 3, 4, 5].map((n) => (
                            <span
                              key={n}
                              className={`h-2.5 w-2.5 rounded-full ${
                                n <= zelfDots ? "bg-violet-400" : "bg-slate-700"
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
                              style={{ width: `${ervaringPct}%` }}
                            />
                          </div>
                          <span className="text-xs text-slate-300">{taal.voltooideOpdrachten}</span>
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-800">
                            <div
                              className="h-full rounded-full bg-emerald-400"
                              style={{ width: `${actualiteitPct}%` }}
                            />
                          </div>
                          <span className="text-xs text-slate-300">{taal.actualiteit}/5</span>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-right">
                        <span className="inline-flex items-center justify-center rounded-full border border-emerald-400/50 bg-emerald-400/10 px-3 py-1 text-xs font-bold text-emerald-300">
                          {taal.score} / 5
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

      {/* Beheersing over alle routes heen (Balken links + ringscore rechts) */}
      <div className="space-y-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-400/80">
            PROGRAMMEERPRINCIPES
          </p>
          <h3 className="mt-1 text-2xl font-bold text-white">Beheersing over alle routes heen</h3>
          <p className="text-sm text-slate-400">
            Leerroute-overstijgende beheersing en gemiddelde actualiteit ({gemiddeldeActualiteit}/5).
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <div className="space-y-4 rounded-xl border border-slate-800 bg-[#0d131c] p-5 lg:col-span-2">
            {talen.length === 0 ? (
              <p className="text-sm text-slate-400">Nog geen data voor beheersing.</p>
            ) : (
              talen.slice(0, 6).map((taal) => {
                const scoreNum = Math.max(0, Math.min(5, Number(taal.score) || 0));
                const pct = Math.round((scoreNum / 5) * 100);
                return (
                  <div key={taal.slug}>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-200">{taal.name}</span>
                      <span className="font-semibold text-emerald-400">{pct}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className="h-full rounded-full bg-emerald-400"
                        style={{ width: `${pct}%` }}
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
                <div className="text-2xl font-bold text-white">{principesNiveau}</div>
                <div className="text-[10px] uppercase tracking-wider text-emerald-300">
                  van 5.0
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm font-semibold text-white">
              Beheersingsniveau ({principesPercentage}%)
            </p>
            <p className="mt-1 text-xs text-slate-400">
              {bio || "Persoonlijke biografie en leerroute-overstijgende score."}
            </p>
          </div>
        </div>
      </div>

      {/* Opdrachten waar ik trots op ben & Links / Media */}
      <div className="space-y-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-400/80">
            HIGHLIGHTS & PROJECTEN
          </p>
          <h3 className="mt-1 text-2xl font-bold text-white">Opdrachten waar ik trots op ben</h3>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-800 bg-[#0d131c] p-5 space-y-3">
            <span className="inline-block rounded bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400">
              UITGELICHTE OPDRACHT
            </span>
            <h4 className="text-lg font-bold text-white">
              {highlightTitel || "Uitgelichte opdracht"}
            </h4>
            <div className="rounded-lg border-l-2 border-emerald-400 bg-slate-900/80 p-3.5 text-sm text-slate-300">
              {highlightOmschrijving || "Nog geen persoonlijke omschrijving ingevuld."}
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#0d131c] p-5 space-y-3">
            <span className="inline-block rounded bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400">
              LINKS & MEDIA
            </span>
            <h4 className="text-lg font-bold text-white">Zie het zelf werken</h4>

            <div className="space-y-2 text-sm">
              {safeInzending && (
                <p>
                  <span className="text-slate-400">Inzending: </span>
                  <a
                    href={safeInzending}
                    target="_blank"
                    rel="noreferrer"
                    className="text-emerald-400 underline hover:text-emerald-300"
                  >
                    {inzendingLink}
                  </a>
                </p>
              )}

              {safeRepo && (
                <p>
                  <span className="text-slate-400">Repository: </span>
                  <a
                    href={safeRepo}
                    target="_blank"
                    rel="noreferrer"
                    className="text-emerald-400 underline hover:text-emerald-300"
                  >
                    {repoLink}
                  </a>
                </p>
              )}

              {safePreview && (
                <p>
                  <span className="text-slate-400">Live preview: </span>
                  <a
                    href={safePreview}
                    target="_blank"
                    rel="noreferrer"
                    className="text-emerald-400 underline hover:text-emerald-300"
                  >
                    {previewLink}
                  </a>
                </p>
              )}

              {safeVideo && (
                <p>
                  <span className="text-slate-400">Video link: </span>
                  <a
                    href={safeVideo}
                    target="_blank"
                    rel="noreferrer"
                    className="text-emerald-400 underline hover:text-emerald-300"
                  >
                    {videoLink}
                  </a>
                </p>
              )}

              {videoBestandNaam && (
                <p className="text-xs text-slate-400">
                  Geüploade video: <span className="text-slate-200">{videoBestandNaam}</span>
                </p>
              )}

              {isUploadedVideo && (
                <video
                  src={videoBestandNaam}
                  controls
                  className="mt-2 max-h-64 w-full rounded-lg border border-slate-800 bg-black"
                />
              )}

              {!safeInzending && !safeRepo && !safePreview && !safeVideo && !videoBestandNaam && (
                <p className="text-slate-400">Nog geen links of video toegevoegd.</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Profielkop onderin / samenvatting */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/90 pt-4 text-xs text-slate-400">
        <span>
          <strong className="text-slate-200">{naam || "Jouw Naam"}</strong> —{" "}
          {titel || "Jouw Titel"}
        </span>
        <span>SkillStack Portfolio</span>
      </div>
    </section>
  );
}