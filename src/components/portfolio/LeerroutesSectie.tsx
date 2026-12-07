"use client";

export type LeerrouteItem = {
  id: string;
  naam: string;
  zichtbaar: boolean;
};

type LeerroutesSectieProps = {
  leerroutes: LeerrouteItem[];
  onToggle: (index: number) => void;
};

export function LeerroutesSectie({ leerroutes, onToggle }: LeerroutesSectieProps) {
  return (
    <section className="rounded-xl border border-slate-800 bg-[#0d131c] p-6 text-slate-100 space-y-4">
      <h2 className="text-xl font-semibold text-white">2. Gemaakte leerroutes</h2>

      {leerroutes.length === 0 ? (
        <p className="text-sm text-slate-400">Geen leerroutes gevonden.</p>
      ) : (
        <div className="space-y-2.5">
          {leerroutes.map((route, index) => (
            <label
              key={route.id}
              className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-800/90 bg-[#070b11] px-4 py-3 text-sm text-slate-200 transition hover:border-emerald-500/40"
            >
              <input
                type="checkbox"
                checked={route.zichtbaar}
                onChange={() => onToggle(index)}
                className="h-4 w-4 rounded border-slate-600 bg-slate-900 accent-emerald-400"
              />
              <span className="font-medium">{route.naam}</span>
            </label>
          ))}
        </div>
      )}
    </section>
  );
}