import { pool } from "@/lib/pool";

export async function GET() {
  try {
    const result = await pool.query(
      "SELECT slug, name FROM public.tech ORDER BY name;"
    );

    return Response.json(result.rows);
  } catch (error) {
    console.error("Failed to fetch tech:", error);
    return Response.json(
      { error: "Could not fetch tech" },
      { status: 500 }
    );
  }
}