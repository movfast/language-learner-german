import Link from "next/link";
import type { CEFRLevel } from "@/lib/types";

const allLevels: { level: CEFRLevel; name: string; active: boolean }[] = [
  { level: "A1", name: "Beginner", active: true },
  { level: "A2", name: "Elementary", active: false },
  { level: "B1", name: "Intermediate", active: false },
  { level: "B2", name: "Upper Intermediate", active: false },
  { level: "C1", name: "Advanced", active: false },
  { level: "C2", name: "Mastery", active: false },
];

const levelBg: Record<string, string> = {
  A1: "bg-a1",
  A2: "bg-a2",
  B1: "bg-b1",
  B2: "bg-b2",
  C1: "bg-c1",
  C2: "bg-c2",
};

export default function LessonsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <h1 className="mb-2 text-4xl font-black tracking-tight text-fg">Lessons</h1>
      <p className="mb-12 text-lg text-muted">Choose your level to start learning.</p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {allLevels.map(({ level, name, active }) => {
          const bg = levelBg[level] || "bg-accent";
          if (active) {
            return (
              <Link
                key={level}
                href={`/lessons/${level.toLowerCase()}`}
                className="group flex flex-col items-center rounded-2xl border border-border bg-surface p-10 transition-all hover:-translate-y-1 hover:border-accent hover:shadow-lg"
              >
                <span className={`mb-4 rounded-full px-4 py-1.5 text-lg font-black text-white ${bg}`}>
                  {level}
                </span>
                <h2 className="mb-1 text-xl font-bold text-fg group-hover:text-accent">
                  {name}
                </h2>
                <p className="text-sm text-muted">Start learning</p>
              </Link>
            );
          }
          return (
            <div
              key={level}
              className="flex flex-col items-center rounded-2xl border border-border bg-surface p-10 opacity-50"
            >
              <span className={`mb-4 rounded-full px-4 py-1.5 text-lg font-black text-white ${bg}`}>
                {level}
              </span>
              <h2 className="mb-1 text-xl font-bold text-fg">{name}</h2>
              <p className="text-sm text-muted">Coming Soon</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
