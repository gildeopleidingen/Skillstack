import "dotenv/config";
import { connectDB, db } from "@/lib/db";

const highlights = [
  {
    uuid: "01a1c5e3-1289-751b-9245-7729380c78b1",
    description: "Uitgelicht werk",
    customCss: "",
  },
];

export default async function highlightSeed(): Promise<void> {
  await connectDB();

  for (const h of highlights) {
    await db.highlight.upsert({
      where: { uuid: h.uuid },
      create: h,
      update: {},
    });
  }
}

if (require.main === module) {
  highlightSeed()
    .then(() => {
      console.log("Highlight seed klaar!");
      process.exit(0);
    })
    .catch((err) => {
      console.error("Highlight seed fout:", err);
      process.exit(1);
    });
}