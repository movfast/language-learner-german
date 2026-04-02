import { levels } from "@/data/levels";
import { LevelCard } from "@/components/levels/LevelCard";

export default function LevelsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <h1 className="mb-2 text-4xl font-black tracking-tight text-fg">
        CEFR Level Board
      </h1>
      <p className="mb-12 text-lg text-muted">
        The Common European Framework of Reference for Languages — from Beginner
        to Mastery.
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        {levels.map((level) => (
          <LevelCard key={level.level} level={level} />
        ))}
      </div>
    </div>
  );
}
