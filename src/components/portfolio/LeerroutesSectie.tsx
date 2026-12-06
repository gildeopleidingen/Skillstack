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
    <section className="rounded-lg bg-white p-6 shadow-sm space-y-3">
      <h2 className="text-xl font-semibold">2. Gemaakte leerroutes</h2>
      {leerroutes.map((route, index) => (
        <label key={route.id} className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={route.zichtbaar}
            onChange={() => onToggle(index)}
          />
          <span>{route.naam}</span>
        </label>
      ))}
    </section>
  );
}