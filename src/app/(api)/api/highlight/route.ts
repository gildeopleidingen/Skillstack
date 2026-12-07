import "server-only";
import { NextResponse } from "next/server";
import { connectDB, db } from "@/lib/db";

const PORTFOLIO_MARKER = "SKILLSTACK_PORTFOLIO_V1:";
const META_PREFIX = "SUBMISSION_URL:";

function packHighlightCss(customCss: string, submissionUrl: string): string {
  const cleanUrl = submissionUrl.trim();
  const metaLine = cleanUrl ? `${META_PREFIX}${cleanUrl}\n` : "";
  return `${metaLine}${customCss}`;
}

function unpackHighlightCss(raw: string | null | undefined): {
  customCss: string;
  submissionUrl: string;
} {
  const text = String(raw ?? "");
  if (!text.startsWith(META_PREFIX)) {
    return { customCss: text, submissionUrl: "" };
  }
  const newlineIdx = text.indexOf("\n");
  if (newlineIdx === -1) {
    return {
      customCss: "",
      submissionUrl: text.slice(META_PREFIX.length).trim(),
    };
  }
  return {
    submissionUrl: text.slice(META_PREFIX.length, newlineIdx).trim(),
    customCss: text.slice(newlineIdx + 1),
  };
}

export async function GET() {
  try {
    await connectDB();
    const items = await db.highlight.findMany({
      orderBy: { createdAt: "desc" },
    });

    const realHighlights = items.filter(
      (h) => !String(h.customCss ?? "").startsWith(PORTFOLIO_MARKER)
    );

    return NextResponse.json(
      realHighlights.map((h) => {
        const unpacked = unpackHighlightCss(h.customCss);
        return {
          uuid: h.uuid,
          id: h.uuid,
          description: h.description,
          submissionUrl: unpacked.submissionUrl,
          customCss: unpacked.customCss,
          createdAt: h.createdAt,
          updatedAt: h.updatedAt,
        };
      })
    );
  } catch (error) {
    console.error("Fout bij ophalen highlights:", error);
    return NextResponse.json(
      { error: "Kon highlights niet ophalen" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    await connectDB();
    const body = await request.json();
    const description = String(body.description ?? "").trim();
    const submissionUrl = String(
      body.submissionUrl ?? body.submission_url ?? ""
    ).trim();
    const rawCss = String(body.customCss ?? body.custom_css ?? "");

    if (!description) {
      return NextResponse.json(
        { error: "Description is verplicht" },
        { status: 400 }
      );
    }

    const created = await db.highlight.create({
      data: {
        description,
        customCss: packHighlightCss(rawCss, submissionUrl),
      },
    });

    const unpacked = unpackHighlightCss(created.customCss);

    return NextResponse.json(
      {
        uuid: created.uuid,
        id: created.uuid,
        description: created.description,
        submissionUrl: unpacked.submissionUrl,
        customCss: unpacked.customCss,
        createdAt: created.createdAt,
        updatedAt: created.updatedAt,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Fout bij toevoegen highlight:", error);
    return NextResponse.json(
      { error: "Kon highlight niet toevoegen" },
      { status: 500 }
    );
  }
}