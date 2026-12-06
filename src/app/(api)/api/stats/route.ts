import "server-only";
import { NextResponse } from "next/server";
import { pool } from "@/lib/pool";

type GenericRow = Record<string, unknown>;

function extractDate(row: GenericRow): number | null {
  const candidates = [
    row.updated_at,
    row.submitted_at,
    row.created_at,
    row.date,
    row.timestamp,
  ];

  for (const val of candidates) {
    if (!val) continue;
    const parsed = new Date(String(val)).getTime();
    if (!Number.isNaN(parsed)) {
      return parsed;
    }
  }
  return null;
}

function calcActualiteitFromTimestamp(ts: number | null, fallbackCount: number): number {
  if (ts) {
    const dagenGeleden = (Date.now() - ts) / (1000 * 60 * 60 * 24);
    if (dagenGeleden <= 7) return 5;
    if (dagenGeleden <= 30) return 4;
    if (dagenGeleden <= 90) return 3;
    return 2;
  }
  return fallbackCount > 0 ? 3 : 1;
}

export async function GET() {
  try {
    let techs: { slug: string; name: string }[] = [];
    let submissions: GenericRow[] = [];
    let assignments: GenericRow[] = [];

    try {
      const techRes = await pool.query("SELECT * FROM public.tech ORDER BY 1 ASC");
      techs = techRes.rows.map((row: GenericRow, idx: number) => ({
        slug: String(row.slug ?? row.id ?? `tech-${idx + 1}`),
        name: String(row.name ?? row.title ?? row.naam ?? row.slug ?? `Tech ${idx + 1}`),
      }));
    } catch {
      // Geen tech-rijen of afwijkende structuur
    }

    try {
      const subRes = await pool.query("SELECT * FROM public.submission");
      submissions = subRes.rows;
    } catch {
      // Negeer bij afwijkende tabel/kolommen
    }

    try {
      const assignRes = await pool.query("SELECT * FROM public.assignment");
      assignments = assignRes.rows;
    } catch {
      // Negeer bij afwijkende tabel/kolommen
    }

    const totalSubmissions = submissions.length;
    const totalAssignments = assignments.length;

    const perTech: Record<
      string,
      { voltooideOpdrachten: number; actualiteit: number; laatsteActiviteit: string | null }
    > = {};

    for (const tech of techs) {
      const needles = [tech.slug.toLowerCase(), tech.name.toLowerCase()].filter(Boolean);

      let matchedCount = 0;
      let latestTs: number | null = null;

      for (const row of submissions) {
        const tekst = JSON.stringify(row).toLowerCase();
        if (needles.some((needle) => needle.length > 1 && tekst.includes(needle))) {
          matchedCount += 1;
          const rowTs = extractDate(row);
          if (rowTs && (!latestTs || rowTs > latestTs)) {
            latestTs = rowTs;
          }
        }
      }

      for (const row of assignments) {
        const tekst = JSON.stringify(row).toLowerCase();
        if (needles.some((needle) => needle.length > 1 && tekst.includes(needle))) {
          const rowTs = extractDate(row);
          if (rowTs && (!latestTs || rowTs > latestTs)) {
            latestTs = rowTs;
          }
        }
      }

      // Als er geen directe tekstmatch per taal is, gebruik het werkelijke totaal uit de DB
      const ervaring = matchedCount > 0 ? matchedCount : totalSubmissions;
      const actualiteit = calcActualiteitFromTimestamp(latestTs, ervaring);

      perTech[tech.slug] = {
        voltooideOpdrachten: ervaring,
        actualiteit,
        latestActivity: latestTs ? new Date(latestTs).toISOString() : null,
      } as never;

      perTech[tech.slug] = {
        voltooideOpdrachten: ervaring,
        actualiteit,
        laatsteActiviteit: latestTs ? new Date(latestTs).toISOString() : null,
      };
    }

    return NextResponse.json({
      totalSubmissions,
      totalAssignments,
      perTech,
    });
  } catch (error) {
    console.error("Fout bij ophalen database-stats:", error);
    return NextResponse.json(
      { error: "Kon database-statistieken niet ophalen" },
      { status: 500 }
    );
  }
}