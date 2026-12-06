import "server-only";
import { NextResponse } from "next/server";
import { pool } from "@/lib/pool";

export async function GET() {
  try {
    const result = await pool.query("SELECT * FROM public.path ORDER BY 1 ASC");
    return NextResponse.json(result.rows);
  } catch (error) {
    console.error("Fout bij ophalen van leerroutes (path):", error);
    return NextResponse.json(
      { error: "Kon leerroutes niet ophalen" },
      { status: 500 }
    );
  }
}