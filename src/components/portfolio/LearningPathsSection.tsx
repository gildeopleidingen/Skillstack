"use client";

export type LearningPathItem = {
  id: string;
  name: string;
  visible: boolean;
};

type LearningPathsSectionProps = {
  learningPaths: LearningPathItem[];
  onTogglePath?: (id: string) => void;
};

export function LearningPathsSection({
  learningPaths,
  onTogglePath,
}: LearningPathsSectionProps) {
  return (
    <section className="space-y-4 rounded-2xl border border-slate-800 bg-[#0d131c] p-6">
      <div>
        <h2 className="text-xl font-bold text-white">Leerroutes</h2>
        <p className="text-xs text-slate-400">
          Kies welke leerroutes zichtbaar mogen zijn in het portfolio-overzicht.
        </p>
      </div>

      {learningPaths.length === 0 ? (
        <p className="text-sm text-slate-400">
          Geen leerroutes beschikbaar.
        </p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {learningPaths.map((learningPath) => (
            <label
              key={learningPath.id}
              className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#070b10] p-4 text-sm text-slate-200 transition hover:border-emerald-500/40"
            >
              <span className="font-medium text-white">{learningPath.name}</span>
              <input
                type="checkbox"
                checked={learningPath.visible}
                onChange={() => onTogglePath?.(learningPath.id)}
                className="h-4 w-4 accent-emerald-400"
              />
            </label>
          ))}
        </div>
      )}
    </section>
  );
}