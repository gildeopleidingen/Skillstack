import "server-only";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { pool } from "@/lib/pool";

export async function GET() {
  try {
    const result = await pool.query(
      "SELECT * FROM public.portfolio ORDER BY id DESC LIMIT 1"
    );

    if (result.rows.length === 0) {
      return NextResponse.json(null);
    }

    return NextResponse.json(result.rows[0]);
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
    const contentType = request.headers.get("content-type") || "";

    let naam = "";
    let titel = "";
    let bio = "";
    let customCss = "";
    let leerroutes: unknown[] = [];
    let talen: unknown[] = [];
    let highlightTitel = "";
    let highlightOmschrijving = "";
    let inzendingLink = "";
    let repoLink = "";
    let previewLink = "";
    let videoLink = "";
    let videoBestandNaam = "";

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();

      naam = String(formData.get("naam") ?? "");
      titel = String(formData.get("titel") ?? "");
      bio = String(formData.get("bio") ?? "");
      customCss = String(formData.get("customCss") ?? "");
      highlightTitel = String(formData.get("highlightTitel") ?? "");
      highlightOmschrijving = String(formData.get("highlightOmschrijving") ?? "");
      inzendingLink = String(formData.get("inzendingLink") ?? "");
      repoLink = String(formData.get("repoLink") ?? "");
      previewLink = String(formData.get("previewLink") ?? "");
      videoLink = String(formData.get("videoLink") ?? "");
      videoBestandNaam = String(formData.get("videoBestandNaam") ?? "");

      const rawLeerroutes = formData.get("leerroutes");
      const rawTalen = formData.get("talen");

      if (typeof rawLeerroutes === "string") {
        leerroutes = JSON.parse(rawLeerroutes);
      }
      if (typeof rawTalen === "string") {
        talen = JSON.parse(rawTalen);
      }

      const file = formData.get("videoFile");
      if (file && typeof file === "object" && "arrayBuffer" in file && file.size > 0) {
        const bytes = Buffer.from(await file.arrayBuffer());
        const safeName = `${Date.now()}-${String(file.name || "video.mp4").replace(
          /[^a-zA-Z0-9._-]/g,
          "_"
        )}`;
        const uploadDir = path.join(process.cwd(), "public", "uploads", "portfolio");
        await mkdir(uploadDir, { recursive: true });
        await writeFile(path.join(uploadDir, safeName), bytes);
        videoBestandNaam = `/uploads/portfolio/${safeName}`;
      }
    } else {
      const body = await request.json();

      naam = String(body.naam ?? "");
      titel = String(body.titel ?? "");
      bio = String(body.bio ?? "");
      customCss = String(body.customCss ?? "");
      leerroutes = Array.isArray(body.leerroutes) ? body.leerroutes : [];
      talen = Array.isArray(body.talen) ? body.talen : [];
      highlightTitel = String(body.highlightTitel ?? "");
      highlightOmschrijving = String(body.highlightOmschrijving ?? "");
      inzendingLink = String(body.inzendingLink ?? "");
      repoLink = String(body.repoLink ?? "");
      previewLink = String(body.previewLink ?? "");
      videoLink = String(body.videoLink ?? "");
      videoBestandNaam = String(body.videoBestandNaam ?? "");
    }

    const bestaand = await pool.query(
      "SELECT id FROM public.portfolio ORDER BY id DESC LIMIT 1"
    );

    if (bestaand.rows.length > 0) {
      const id = bestaand.rows[0].id;
      const updated = await pool.query(
        `UPDATE public.portfolio
         SET naam = $1,
             titel = $2,
             bio = $3,
             custom_css = $4,
             leerroutes = $5::jsonb,
             talen = $6::jsonb,
             highlight_titel = $7,
             highlight_omschrijving = $8,
             inzending_link = $9,
             repo_link = $10,
             preview_link = $11,
             video_link = $12,
             video_bestand_naam = $13,
             updated_at = NOW()
         WHERE id = $14
         RETURNING *`,
        [
          naam,
          titel,
          bio,
          customCss,
          JSON.stringify(leerroutes),
          JSON.stringify(talen),
          highlightTitel,
          highlightOmschrijving,
          inzendingLink,
          repoLink,
          previewLink,
          videoLink,
          videoBestandNaam,
          id,
        ]
      );

      return NextResponse.json(updated.rows[0]);
    }

    const inserted = await pool.query(
      `INSERT INTO public.portfolio (
         naam, titel, bio, custom_css, leerroutes, talen,
         highlight_titel, highlight_omschrijving,
         inzending_link, repo_link, preview_link, video_link, video_bestand_naam
       )
       VALUES ($1, $2, $3, $4, $5::jsonb, $6::jsonb, $7, $8, $9, $10, $11, $12, $13)
       RETURNING *`,
      [
        naam,
        titel,
        bio,
        customCss,
        JSON.stringify(leerroutes),
        JSON.stringify(talen),
        highlightTitel,
        highlightOmschrijving,
        inzendingLink,
        repoLink,
        previewLink,
        videoLink,
        videoBestandNaam,
      ]
    );

    return NextResponse.json(inserted.rows[0]);
  } catch (error) {
    console.error("Fout bij opslaan portfolio:", error);
    return NextResponse.json(
      { error: "Kon portfolio niet opslaan" },
      { status: 500 }
    );
  }
}