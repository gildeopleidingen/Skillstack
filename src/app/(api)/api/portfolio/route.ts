import "server-only";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { connectDB, db } from "@/lib/db";

const PORTFOLIO_MARKER = "SKILLSTACK_PORTFOLIO_V1:";

type SkillPreference = {
  slug: string;
  name?: string;
  interest: number; // 1-5
  selfRating: number; // 1-5 (hoe goed je bent)
  opinion?: string; // eigen mening / notitie bij deze taal
};

type StoredPortfolioPayload = {
  name: string;
  title: string;
  bio: string;
  custom_css: string;
  learning_paths: string[];
  languages: string[];
  skillPreferences: SkillPreference[];
  highlight_description: string;
  submissionUrl: string;
  repoUrl: string;
  previewUrl: string;
  videoUrl: string;
  videoFileName: string;
};

const FALLBACK_TECHS = [
  { slug: "html", name: "HTML" },
  { slug: "css", name: "CSS" },
  { slug: "javascript", name: "JavaScript" },
  { slug: "typescript", name: "TypeScript" },
  { slug: "php", name: "PHP" },
  { slug: "csharp", name: "C#" },
  { slug: "python", name: "Python" },
  { slug: "sql", name: "SQL" },
];

function clampRating(val: unknown, fallback = 3): number {
  const n = Number(val);
  if (Number.isNaN(n)) return fallback;
  return Math.min(5, Math.max(1, Math.round(n)));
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

function encodePortfolioStorage(data: StoredPortfolioPayload): string {
  return `${PORTFOLIO_MARKER}${JSON.stringify(data)}`;
}

function decodePortfolioStorage(
  rawCustomCss: string | null | undefined,
  fallbackDescription: string
): StoredPortfolioPayload {
  const empty: StoredPortfolioPayload = {
    name: "",
    title: "",
    bio: "",
    custom_css: "",
    learning_paths: [],
    languages: [],
    skillPreferences: [],
    highlight_description: fallbackDescription,
    submissionUrl: "",
    repoUrl: "",
    previewUrl: "",
    videoUrl: "",
    videoFileName: "",
  };

  if (!rawCustomCss || !rawCustomCss.startsWith(PORTFOLIO_MARKER)) {
    return { ...empty, custom_css: rawCustomCss ?? "" };
  }

  try {
    const parsed = JSON.parse(rawCustomCss.slice(PORTFOLIO_MARKER.length));
    return {
      name: String(parsed?.name ?? ""),
      title: String(parsed?.title ?? ""),
      bio: String(parsed?.bio ?? ""),
      custom_css: String(parsed?.custom_css ?? ""),
      learning_paths: parseStringList(parsed?.learning_paths),
      languages: parseStringList(parsed?.languages),
      skillPreferences: Array.isArray(parsed?.skillPreferences)
        ? parsed.skillPreferences.map((sp: Record<string, unknown>) => ({
            slug: String(sp.slug ?? ""),
            name: typeof sp.name === "string" ? sp.name : undefined,
            interest: clampRating(sp.interest, 3),
            selfRating: clampRating(sp.selfRating, 3),
            opinion: typeof sp.opinion === "string" ? sp.opinion : "",
          }))
        : [],
      highlight_description: String(
        parsed?.highlight_description ?? fallbackDescription
      ),
      submissionUrl: String(parsed?.submissionUrl ?? ""),
      repoUrl: String(parsed?.repoUrl ?? ""),
      previewUrl: String(parsed?.previewUrl ?? ""),
      videoUrl: String(parsed?.videoUrl ?? ""),
      videoFileName: String(parsed?.videoFileName ?? ""),
    };
  } catch {
    return empty;
  }
}

export async function GET() {
  try {
    await connectDB();

    const [records, techs, submissions] = await Promise.all([
      db.highlight.findMany({ orderBy: { createdAt: "desc" } }),
      db.tech.findMany({
        include: {
          assignments: {
            include: {
              paths: true,
              submissions: {
                orderBy: { completed_at: "desc" },
              },
            },
          },
        },
        orderBy: { name: "asc" },
      }),
      db.submission.findMany({
        include: {
          assignment: {
            include: {
              tech: true,
              paths: true,
            },
          },
        },
        orderBy: { completed_at: "desc" },
      }),
    ]);

    const portfolioRecord = records.find((r) =>
      String(r.customCss ?? "").startsWith(PORTFOLIO_MARKER)
    );

    const decoded = decodePortfolioStorage(
      portfolioRecord?.customCss,
      portfolioRecord?.description ?? ""
    );

    const dbPathsSet = new Set<string>(decoded.learning_paths);
    for (const sub of submissions) {
      for (const p of sub.assignment?.paths ?? []) {
        const pathRecord = p as {
          uuid?: string;
          track_uuid?: string;
          order?: number;
        };
        const label = pathRecord.track_uuid
          ? `Track ${pathRecord.track_uuid} (stap ${pathRecord.order ?? 1})`
          : pathRecord.uuid
          ? `Leerroute ${pathRecord.uuid}`
          : "";
        if (label) dbPathsSet.add(label);
      }
    }

    const techSource =
      techs.length > 0
        ? techs.map((t) => ({
            slug: t.slug,
            name: t.name,
            assignmentCount: (t.assignments ?? []).length,
            completedCount: (t.assignments ?? [])
              .flatMap((a) => a.submissions ?? [])
              .filter((s) => s.completed_at !== null).length,
            latestCompleted: (t.assignments ?? [])
              .flatMap((a) => a.submissions ?? [])
              .filter((s) => s.completed_at !== null)
              .map((s) => s.completed_at)
              .filter((d): d is Date => d instanceof Date)
              .sort((a, b) => b.getTime() - a.getTime())[0],
          }))
        : FALLBACK_TECHS.map((ft) => ({
            slug: ft.slug,
            name: ft.name,
            assignmentCount: 0,
            completedCount: 0,
            latestCompleted: undefined,
          }));

    const techMetrics = techSource.map((t) => {
      const pref = decoded.skillPreferences.find((p) => p.slug === t.slug);
      const interest = pref ? clampRating(pref.interest, 3) : 3;
      const selfRating = pref ? clampRating(pref.selfRating, 3) : 3;
      const opinion = pref?.opinion ?? "";

      const daysSinceLast = t.latestCompleted
        ? Math.max(
            0,
            (Date.now() - t.latestCompleted.getTime()) / (1000 * 60 * 60 * 24)
          )
        : 999;

      const recency =
        daysSinceLast <= 14
          ? 5
          : daysSinceLast <= 30
          ? 4
          : daysSinceLast <= 90
          ? 3
          : daysSinceLast <= 180
          ? 2
          : 1;

      return {
        slug: t.slug,
        name: t.name,
        assignmentCount: t.assignmentCount,
        completedCount: t.completedCount,
        recency,
        interest,
        selfRating,
        opinion,
      };
    });

    const realSubmissions = submissions.map((s) => ({
      uuid: s.uuid,
      assignmentUuid: s.assignment_uuid,
      assignmentTitle: s.assignment?.title ?? "",
      assignmentSlug: s.assignment?.slug ?? "",
      assignmentType: s.assignment?.assignment_type ?? "",
      techName: s.assignment?.tech?.name ?? s.assignment?.tech_slug ?? "",
      completedAt: s.completed_at,
      result: s.result,
      score: s.score,
      repoUrl: s.repoUrl ?? "",
      previewUrl: s.previewUrl ?? "",
      videoUrl: s.videoUrl ?? "",
      videoFileName: s.videoFileName ?? "",
    }));

    return NextResponse.json({
      id: portfolioRecord?.uuid,
      ...decoded,
      learning_paths: Array.from(dbPathsSet),
      languages:
        decoded.languages.length > 0
          ? decoded.languages
          : techSource.map((t) => t.name),
      techMetrics,
      submissions: realSubmissions,
      description: decoded.highlight_description,
      updated_at: portfolioRecord?.updatedAt,
      updatedAt: portfolioRecord?.updatedAt,
    });
  } catch (error) {
    console.error("Fout bij ophalen portfolio:", error);
    return NextResponse.json(
      { error: "Kon portfolio niet ophalen" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    await connectDB();
    const contentType = request.headers.get("content-type") || "";

    let payload: StoredPortfolioPayload = {
      name: "",
      title: "",
      bio: "",
      custom_css: "",
      learning_paths: [],
      languages: [],
      skillPreferences: [],
      highlight_description: "",
      submissionUrl: "",
      repoUrl: "",
      previewUrl: "",
      videoUrl: "",
      videoFileName: "",
    };

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();

      payload = {
        name: String(formData.get("naam") ?? formData.get("name") ?? "").trim(),
        title: String(formData.get("titel") ?? formData.get("title") ?? "").trim(),
        bio: String(formData.get("bio") ?? "").trim(),
        custom_css: String(
          formData.get("customCss") ?? formData.get("custom_css") ?? ""
        ),
        learning_paths: parseStringList(
          formData.get("leerroutes") ?? formData.get("learning_paths")
        ),
        languages: parseStringList(
          formData.get("talen") ?? formData.get("languages")
        ),
        skillPreferences: [],
        highlight_description: String(
          formData.get("highlightOmschrijving") ??
            formData.get("highlight_description") ??
            formData.get("description") ??
            ""
        ).trim(),
        submissionUrl: String(
          formData.get("submissionUrl") ?? formData.get("submission_url") ?? ""
        ).trim(),
        repoUrl: String(
          formData.get("repoLink") ?? formData.get("repoUrl") ?? ""
        ).trim(),
        previewUrl: String(
          formData.get("previewLink") ?? formData.get("previewUrl") ?? ""
        ).trim(),
        videoUrl: String(
          formData.get("videoLink") ?? formData.get("videoUrl") ?? ""
        ).trim(),
        videoFileName: String(
          formData.get("videoBestandNaam") ?? formData.get("videoFileName") ?? ""
        ).trim(),
      };

      const rawPrefs = formData.get("skillPreferences");
      if (typeof rawPrefs === "string" && rawPrefs.trim()) {
        const parsedPrefs = JSON.parse(rawPrefs);
        if (Array.isArray(parsedPrefs)) {
          payload.skillPreferences = parsedPrefs.map(
            (sp: Record<string, unknown>) => ({
              slug: String(sp.slug ?? ""),
              name: typeof sp.name === "string" ? sp.name : undefined,
              interest: clampRating(sp.interest, 3),
              selfRating: clampRating(sp.selfRating, 3),
              opinion: typeof sp.opinion === "string" ? sp.opinion : "",
            })
          );
        }
      }

      const file = formData.get("videoFile");
      if (
        file &&
        typeof file === "object" &&
        "arrayBuffer" in file &&
        file.size > 0
      ) {
        const bytes = Buffer.from(await file.arrayBuffer());
        const safeName = `${Date.now()}-${String(
          file.name || "video.mp4"
        ).replace(/[^a-zA-Z0-9._-]/g, "_")}`;
        const uploadDir = path.join(
          process.cwd(),
          "public",
          "uploads",
          "portfolio"
        );
        await mkdir(uploadDir, { recursive: true });
        await writeFile(path.join(uploadDir, safeName), bytes);
        payload.videoFileName = `/uploads/portfolio/${safeName}`;
      }
    } else {
      const body = await request.json();

      payload = {
        name: String(body.naam ?? body.name ?? "").trim(),
        title: String(body.titel ?? body.title ?? "").trim(),
        bio: String(body.bio ?? "").trim(),
        custom_css: String(body.customCss ?? body.custom_css ?? ""),
        learning_paths: parseStringList(
          body.leerroutes ?? body.learning_paths
        ),
        languages: parseStringList(body.talen ?? body.languages),
        skillPreferences: Array.isArray(body.skillPreferences)
          ? body.skillPreferences.map((sp: Record<string, unknown>) => ({
              slug: String(sp.slug ?? ""),
              name: typeof sp.name === "string" ? sp.name : undefined,
              interest: clampRating(sp.interest, 3),
              selfRating: clampRating(sp.selfRating, 3),
              opinion: typeof sp.opinion === "string" ? sp.opinion : "",
            }))
          : [],
        highlight_description: String(
          body.highlightOmschrijving ??
            body.highlight_description ??
            body.description ??
            ""
        ).trim(),
        submissionUrl: String(
          body.submissionUrl ?? body.submission_url ?? ""
        ).trim(),
        repoUrl: String(body.repoLink ?? body.repoUrl ?? "").trim(),
        previewUrl: String(body.previewLink ?? body.previewUrl ?? "").trim(),
        videoUrl: String(body.videoLink ?? body.videoUrl ?? "").trim(),
        videoFileName: String(
          body.videoBestandNaam ?? body.videoFileName ?? ""
        ).trim(),
      };
    }

    const allRecords = await db.highlight.findMany({
      orderBy: { createdAt: "desc" },
    });
    const existingPortfolio = allRecords.find((r) =>
      String(r.customCss ?? "").startsWith(PORTFOLIO_MARKER)
    );

    const encodedCss = encodePortfolioStorage(payload);
    const dbDescription =
      payload.highlight_description || payload.name || "Portfolio";

    const saved = existingPortfolio
      ? await db.highlight.update({
          where: { uuid: existingPortfolio.uuid },
          data: {
            description: dbDescription,
            customCss: encodedCss,
          },
        })
      : await db.highlight.create({
          data: {
            description: dbDescription,
            customCss: encodedCss,
          },
        });

    return NextResponse.json({
      id: saved.uuid,
      ...payload,
      description: payload.highlight_description,
      updated_at: saved.updatedAt,
      updatedAt: saved.updatedAt,
    });
  } catch (error) {
    console.error("Fout bij opslaan portfolio:", error);
    return NextResponse.json(
      { error: "Kon portfolio niet opslaan" },
      { status: 500 }
    );
  }
}