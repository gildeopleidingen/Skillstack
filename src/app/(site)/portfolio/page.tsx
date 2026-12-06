"use client";

import { useEffect, useState } from "react";
import { LeerroutesSectie, type LeerrouteItem } from "@/components/portfolio/LeerroutesSectie";
import { PortfolioOverzicht } from "@/components/portfolio/PortfolioOverzicht";

type UserItem = {
  github_id: string | number | null;
  email: string | null;
};

type PathRow = Record<string, unknown>;

type TaalState = {
  slug: string;
  name: string;
  interesse: number;
  zelfbeoordeling: number;
  voltooideOpdrachten: number;
  actualiteit: number;
};

type StatsPerTech = Record<
  string,
  { voltooideOpdrachten: number; actualiteit: number }
>;

export default function PortfolioPage() {
  // 1. Personalization
  const [naam, setNaam] = useState("");
  const [titel, setTitel] = useState("");
  const [bio, setBio] = useState("");
  const [customCss, setCustomCss] = useState("");

  // 2. Learning paths (loaded from /api/path or the saved portfolio)
  const [leerroutes, setLeerroutes] = useState<LeerrouteItem[]>([]);

  // 3. Languages / frameworks (loaded from /api/tech or the saved portfolio)
  const [talen, setTalen] = useState<TaalState[]>([]);

  // 4. Highlights, extra links, and video upload
  const [highlightTitel, setHighlightTitel] = useState("");
  const [highlightOmschrijving, setHighlightOmschrijving] = useState("");
  const [inzendingLink, setInzendingLink] = useState("");
  const [repoLink, setRepoLink] = useState("");
  const [previewLink, setPreviewLink] = useState("");
  const [videoLink, setVideoLink] = useState("");
  const [videoBestandNaam, setVideoBestandNaam] = useState("");
  const [videoFile, setVideoFile] = useState<File | null>(null);

  // Save status
  const [isOpslaanBezig, setIsOpslaanBezig] = useState(false);
  const [melding, setMelding] = useState("");

  useEffect(() => {
    let heeftOpgeslagenPortfolio = false;

    async function laadPortfolio() {
      try {
        const res = await fetch("/api/portfolio", { cache: "no-store" });
        if (!res.ok) return;

        const data = await res.json();
        if (!data) return;

        heeftOpgeslagenPortfolio = true;
        setNaam(data.naam ?? "");
        setTitel(data.titel ?? "");
        setBio(data.bio ?? "");
        setCustomCss(data.custom_css ?? "");
        if (Array.isArray(data.leerroutes)) {
          setLeerroutes(data.leerroutes);
        }
        if (Array.isArray(data.talen)) {
          setTalen(
            data.talen.map((t: Partial<TaalState>) => ({
              slug: String(t.slug ?? "taal"),
              name: String(t.name ?? "Onbekend"),
              interesse: Number(t.interesse ?? 1),
              zelfbeoordeling: Number(t.zelfbeoordeling ?? 1),
              voltooideOpdrachten: Number(t.voltooideOpdrachten ?? 0),
              actualiteit: Number(t.actualiteit ?? 1),
            }))
          );
        }
        setHighlightTitel(data.highlight_titel ?? "");
        setHighlightOmschrijving(data.highlight_omschrijving ?? "");
        setInzendingLink(data.inzending_link ?? "");
        setRepoLink(data.repo_link ?? "");
        setPreviewLink(data.preview_link ?? "");
        setVideoLink(data.video_link ?? "");
        setVideoBestandNaam(data.video_bestand_naam ?? "");
      } catch (err) {
        console.error("Kon portfolio niet laden:", err);
      }
    }

    async function laadGebruiker() {
      try {
        const res = await fetch("/api/user", { cache: "no-store" });
        if (!res.ok) return;

        const users: UserItem[] = await res.json();
        if (users.length > 0 && !heeftOpgeslagenPortfolio) {
          const eerste = users[0];
          const standaardNaam =
            eerste.github_id ? String(eerste.github_id) : eerste.email ?? "";
          if (standaardNaam) {
            setNaam((huidigeNaam) => huidigeNaam || standaardNaam);
          }
        }
      } catch (err) {
        console.error("Kon gebruiker niet laden:", err);
      }
    }

    async function laadLeerroutes() {
      try {
        const res = await fetch("/api/path", { cache: "no-store" });
        if (!res.ok) return;

        const rows: PathRow[] = await res.json();
        if (Array.isArray(rows) && !heeftOpgeslagenPortfolio) {
          const omgezet = rows.map((row, idx) => {
            const titelWaarde =
              row.name ?? row.title ?? row.naam ?? `Leerroute ${idx + 1}`;
            const idWaarde = row.slug ?? row.uuid ?? row.id ?? `route-${idx + 1}`;
            return {
              id: String(idWaarde),
              naam: String(titelWaarde),
              zichtbaar: true,
            };
          });
          setLeerroutes(omgezet);
        }
      } catch (err) {
        console.error("Kon leerroutes niet laden:", err);
      }
    }

    async function laadTalenEnStats() {
      try {
        const [techRes, statsRes] = await Promise.all([
          fetch("/api/tech", { cache: "no-store" }),
          fetch("/api/stats", { cache: "no-store" }),
        ]);

        let perTech: StatsPerTech = {};
        if (statsRes.ok) {
          const statsData = await statsRes.json();
          perTech = statsData?.perTech ?? {};
        }

        if (techRes.ok) {
          const data: { slug: string; name: string }[] = await techRes.json();
          if (Array.isArray(data) && !heeftOpgeslagenPortfolio) {
            setTalen(
              data.map((item) => {
                const techStat = perTech[item.slug] ?? {
                  voltooideOpdrachten: 0,
                  actualiteit: 1,
                };
                return {
                  slug: item.slug,
                  name: item.name,
                  interesse: 1,
                  zelfbeoordeling: 1,
                  voltooideOpdrachten: Number(techStat.voltooideOpdrachten ?? 0),
                  actualiteit: Number(techStat.actualiteit ?? 1),
                };
              })
            );
          } else if (heeftOpgeslagenPortfolio && Object.keys(perTech).length > 0) {
            setTalen((huidige) =>
              huidige.map((t) => {
                const techStat = perTech[t.slug];
                if (!techStat) return t;
                return {
                  ...t,
                  voltooideOpdrachten: Number(techStat.voltooideOpdrachten ?? t.voltooideOpdrachten),
                  actualiteit: Number(techStat.actualiteit ?? t.actualiteit),
                };
              })
            );
          }
        }
      } catch (err) {
        console.error("Kon talen en stats niet laden:", err);
      }
    }

    async function laadAlles() {
      await laadPortfolio();
      await Promise.all([laadGebruiker(), laadLeerroutes(), laadTalenEnStats()]);
    }

    laadAlles();
  }, []);

  async function slaPortfolioOp() {
    setIsOpslaanBezig(true);
    setMelding("");

    try {
      let res: Response;

      if (videoFile) {
        const formData = new FormData();
        formData.append("naam", naam);
        formData.append("titel", titel);
        formData.append("bio", bio);
        formData.append("customCss", customCss);
        formData.append("leerroutes", JSON.stringify(leerroutes));
        formData.append("talen", JSON.stringify(talen));
        formData.append("highlightTitel", highlightTitel);
        formData.append("highlightOmschrijving", highlightOmschrijving);
        formData.append("inzendingLink", inzendingLink);
        formData.append("repoLink", repoLink);
        formData.append("previewLink", previewLink);
        formData.append("videoLink", videoLink);
        formData.append("videoBestandNaam", videoBestandNaam);
        formData.append("videoFile", videoFile);

        res = await fetch("/api/portfolio", {
          method: "POST",
          body: formData,
        });
      } else {
        res = await fetch("/api/portfolio", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            naam,
            titel,
            bio,
            customCss,
            leerroutes,
            talen,
            highlightTitel,
            highlightOmschrijving,
            inzendingLink,
            repoLink,
            previewLink,
            videoLink,
            videoBestandNaam,
          }),
        });
      }

      if (!res.ok) {
        setMelding("Opslaan mislukt.");
        return;
      }

      const opgeslagen = await res.json();
      if (opgeslagen?.video_bestand_naam) {
        setVideoBestandNaam(opgeslagen.video_bestand_naam);
      }
      setVideoFile(null);
      setMelding("Portfolio opgeslagen in de database!");
    } catch (err) {
      console.error("Fout bij opslaan:", err);
      setMelding("Er ging iets mis bij het opslaan.");
    } finally {
      setIsOpslaanBezig(false);
    }
  }

  // Score (1 - 5) based on interest, self-assessment, relevance, and experience
  const berekenScoreGetal = (
    interesse: number,
    zelfbeoordeling: number,
    ervaring: number,
    actualiteit: number
  ) => {
    const ervaringScore = Math.min(5, ervaring);
    const actualiteitScore = Math.min(5, Math.max(1, actualiteit));
    return (interesse + zelfbeoordeling + ervaringScore + actualiteitScore) / 4;
  };

  const berekenScore = (
    interesse: number,
    zelfbeoordeling: number,
    ervaring: number,
    actualiteit: number
  ) => {
    return berekenScoreGetal(interesse, zelfbeoordeling, ervaring, actualiteit).toFixed(1);
  };

  // Cross-learning-path mastery level for programming principles (1 - 5)
  const berekenPrincipesNiveau = () => {
    if (talen.length === 0) return "0.0";

    const gemiddeldeTalen =
      talen.reduce(
        (som, taal) =>
          som +
          berekenScoreGetal(
            taal.interesse,
            taal.zelfbeoordeling,
            taal.voltooideOpdrachten,
            taal.actualiteit
          ),
        0
      ) / talen.length;

    const zichtbareRoutes = leerroutes.filter((r) => r.zichtbaar).length;
    const routeBonus = Math.min(0.8, zichtbareRoutes * 0.4);
    const totaal = Math.min(5, gemiddeldeTalen * 0.85 + routeBonus);

    return totaal.toFixed(1);
  };

  const talenMetScore = talen.map((taal) => ({
    ...taal,
    score: berekenScore(
      taal.interesse,
      taal.zelfbeoordeling,
      taal.voltooideOpdrachten,
      taal.actualiteit
    ),
  }));

  return (
    <div className="min-h-screen bg-zinc-50 p-8 text-zinc-900">
      {/* Apply custom CSS */}
      {customCss && <style>{customCss}</style>}

      <div className="mx-auto max-w-4xl space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
          <div>
            <h1 className="text-3xl font-bold">Mijn Portfolio</h1>
            <p className="text-sm text-zinc-600">
              Stel hier je portfolio samen op basis van wat je hebt geleerd en gemaakt.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {melding && <span className="text-sm font-medium text-emerald-700">{melding}</span>}
            <button
              type="button"
              onClick={slaPortfolioOp}
              disabled={isOpslaanBezig}
              className="rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50"
            >
              {isOpslaanBezig ? "Opslaan..." : "Portfolio opslaan"}
            </button>
          </div>
        </header>

        {/* 1. Personalization */}
        <section className="rounded-lg bg-white p-6 shadow-sm space-y-4">
          <h2 className="text-xl font-semibold">1. Over mij</h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium">Naam</label>
              <input
                type="text"
                value={naam}
                onChange={(e) => setNaam(e.target.value)}
                placeholder="Bijv. Jafer Asad"
                className="mt-1 w-full rounded border p-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Titel</label>
              <input
                type="text"
                value={titel}
                onChange={(e) => setTitel(e.target.value)}
                placeholder="Bijv. Software Developer Student"
                className="mt-1 w-full rounded border p-2"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium">Biografie</label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Vertel kort iets over jezelf..."
              className="mt-1 w-full rounded border p-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Eigen CSS (optioneel)</label>
            <textarea
              rows={3}
              value={customCss}
              onChange={(e) => setCustomCss(e.target.value)}
              placeholder="Bijv. .portfolio-preview { background-color: #f0f9ff; }"
              className="mt-1 w-full rounded border p-2 font-mono text-sm"
            />
          </div>
        </section>

        {/* 2. Learning paths */}
        <LeerroutesSectie
          leerroutes={leerroutes}
          onToggle={(index) => {
            const kopie = [...leerroutes];
            kopie[index].zichtbaar = !kopie[index].zichtbaar;
            setLeerroutes(kopie);
          }}
        />

        {/* 3. Programming languages and frameworks */}
        <section className="rounded-lg bg-white p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-semibold">3. Talen & Frameworks (schaal 1-5)</h2>
            <span className="rounded bg-zinc-100 px-3 py-1 text-sm font-semibold">
              Programmeerprincipes: {berekenPrincipesNiveau()} / 5
            </span>
          </div>

          {talen.length === 0 && (
            <p className="text-sm text-zinc-500">
              Geen talen of frameworks gevonden in de database.
            </p>
          )}

          {talen.map((taal, index) => (
            <div key={taal.slug} className="rounded border p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-semibold">{taal.name}</span>
                <span className="rounded bg-zinc-100 px-3 py-1 text-sm font-medium">
                  Score:{" "}
                  {berekenScore(
                    taal.interesse,
                    taal.zelfbeoordeling,
                    taal.voltooideOpdrachten,
                    taal.actualiteit
                  )}{" "}
                  / 5
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm">Interesse (1-5): {taal.interesse}</label>
                  <input
                    type="range"
                    min={1}
                    max={5}
                    value={taal.interesse}
                    onChange={(e) => {
                      const kopie = [...talen];
                      kopie[index].interesse = Number(e.target.value);
                      setTalen(kopie);
                    }}
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm">Zelfbeoordeling (1-5): {taal.zelfbeoordeling}</label>
                  <input
                    type="range"
                    min={1}
                    max={5}
                    value={taal.zelfbeoordeling}
                    onChange={(e) => {
                      const kopie = [...talen];
                      kopie[index].zelfbeoordeling = Number(e.target.value);
                      setTalen(kopie);
                    }}
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* 4. Highlights and links */}
        <section className="rounded-lg bg-white p-6 shadow-sm space-y-4">
          <h2 className="text-xl font-semibold">4. Highlights & Projectlinks</h2>

          <div>
            <label className="block text-sm font-medium">Uitgelichte opdracht</label>
            <input
              type="text"
              value={highlightTitel}
              onChange={(e) => setHighlightTitel(e.target.value)}
              placeholder="Naam van de opdracht"
              className="mt-1 w-full rounded border p-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Persoonlijke omschrijving</label>
            <textarea
              rows={2}
              value={highlightOmschrijving}
              onChange={(e) => setHighlightOmschrijving(e.target.value)}
              placeholder="Waarom ben je trots op deze opdracht?"
              className="mt-1 w-full rounded border p-2"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium">Link naar inzending</label>
              <input
                type="url"
                value={inzendingLink}
                onChange={(e) => setInzendingLink(e.target.value)}
                placeholder="https://..."
                className="mt-1 w-full rounded border p-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">GitHub / Repository link</label>
              <input
                type="url"
                value={repoLink}
                onChange={(e) => setRepoLink(e.target.value)}
                placeholder="https://github.com/..."
                className="mt-1 w-full rounded border p-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Live preview link</label>
              <input
                type="url"
                value={previewLink}
                onChange={(e) => setPreviewLink(e.target.value)}
                placeholder="https://..."
                className="mt-1 w-full rounded border p-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Video / YouTube link</label>
              <input
                type="url"
                value={videoLink}
                onChange={(e) => setVideoLink(e.target.value)}
                placeholder="https://youtube.com/..."
                className="mt-1 w-full rounded border p-2"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium">Video bestand uploaden</label>
            <input
              type="file"
              accept="video/*"
              onChange={(e) => {
                const file = e.target.files?.[0] ?? null;
                setVideoFile(file);
                if (file) {
                  setVideoBestandNaam(file.name);
                }
              }}
              className="mt-1 block w-full text-sm"
            />
          </div>
        </section>

        {/* Live portfolio preview */}
        <PortfolioOverzicht
          naam={naam}
          titel={titel}
          bio={bio}
          leerroutes={leerroutes}
          talen={talenMetScore}
          principesNiveau={berekenPrincipesNiveau()}
          highlightTitel={highlightTitel}
          highlightOmschrijving={highlightOmschrijving}
          inzendingLink={inzendingLink}
          repoLink={repoLink}
          previewLink={previewLink}
          videoLink={videoLink}
          videoBestandNaam={videoBestandNaam}
        />
      </div>
    </div>
  );
}