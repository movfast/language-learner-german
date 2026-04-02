import Link from "next/link";
import type { LevelInfo } from "@/lib/types";

const levelColors: Record<string, string> = {
  a1: "border-l-a1 text-a1",
  a2: "border-l-a2 text-a2",
  b1: "border-l-b1 text-b1",
  b2: "border-l-b2 text-b2",
  c1: "border-l-c1 text-c1",
  c2: "border-l-c2 text-c2",
};

const levelBg: Record<string, string> = {
  a1: "bg-a1",
  a2: "bg-a2",
  b1: "bg-b1",
  b2: "bg-b2",
  c1: "bg-c1",
  c2: "bg-c2",
};

export function LevelCard({ level }: { level: LevelInfo }) {
  const key = level.level.toLowerCase();
  const colorCls = levelColors[key] || "";
  const bgCls = levelBg[key] || "bg-accent";

  return (
    <Link
      href={`/levels/${level.level.toLowerCase()}`}
      className={`group flex flex-col rounded-2xl border border-border border-l-4 bg-surface p-6 transition-all hover:-translate-y-1 hover:shadow-lg ${colorCls}`}
    >
      <div className="mb-3 flex items-center gap-3">
        <span className={`rounded-full px-3 py-1 text-sm font-black text-white ${bgCls}`}>
          {level.level}
        </span>
        <h3 className="text-xl font-bold text-fg">{level.name}</h3>
      </div>
      <p className="mb-4 text-sm text-muted">{level.description}</p>
      <div className="mb-3 flex flex-wrap gap-2">
        <span className="rounded-full bg-accent-lightest px-2.5 py-0.5 text-xs font-medium text-accent-dark">
          {level.vocabSize}
        </span>
        <span className="rounded-full bg-accent-lightest px-2.5 py-0.5 text-xs font-medium text-accent-dark">
          {level.timeToReach}
        </span>
      </div>
      <ul className="space-y-1">
        {level.canDo.slice(0, 3).map((item, i) => (
          <li key={i} className="text-xs text-muted">
            &bull; {item}
          </li>
        ))}
      </ul>
    </Link>
  );
}
