import { levels } from "@/data/levels";
import Link from "next/link";

const levelBg: Record<string, string> = {
  a1: "bg-a1",
  a2: "bg-a2",
  b1: "bg-b1",
  b2: "bg-b2",
  c1: "bg-c1",
  c2: "bg-c2",
};

export function generateStaticParams() {
  return [
    { level: "a1" },
    { level: "a2" },
    { level: "b1" },
    { level: "b2" },
    { level: "c1" },
    { level: "c2" },
  ];
}

export default async function LevelDetailPage({
  params,
}: {
  params: Promise<{ level: string }>;
}) {
  const { level: levelParam } = await params;
  const info = levels.find(
    (l) => l.level.toLowerCase() === levelParam.toLowerCase()
  );

  if (!info) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-16">
        <p className="text-center text-muted">Level not found.</p>
      </div>
    );
  }

  const bg = levelBg[levelParam] || "bg-accent";

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <Link
        href="/levels"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-dark"
      >
        &#8592; Back to Level Board
      </Link>

      <div className="mb-8 flex items-center gap-4">
        <span className={`rounded-full px-4 py-2 text-lg font-black text-white ${bg}`}>
          {info.level}
        </span>
        <div>
          <h1 className="text-3xl font-black text-fg">{info.name}</h1>
          <p className="text-muted">{info.vocabSize} &middot; {info.timeToReach}</p>
        </div>
      </div>

      <p className="mb-8 text-lg text-fg">{info.description}</p>

      <section className="mb-8">
        <h2 className="mb-4 text-xl font-bold text-fg">What you can do</h2>
        <ul className="space-y-2">
          {info.canDo.map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-fg">
              <span className="mt-1 text-accent">&#10003;</span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 text-xl font-bold text-fg">Grammar Topics</h2>
        <div className="flex flex-wrap gap-2">
          {info.grammarTopics.map((topic, i) => (
            <span
              key={i}
              className="rounded-full bg-accent-lightest px-3 py-1 text-sm font-medium text-accent-dark"
            >
              {topic}
            </span>
          ))}
        </div>
      </section>

      {info.level === "A1" && (
        <Link
          href="/lessons/a1"
          className="inline-flex h-12 items-center rounded-full bg-accent px-8 text-sm font-bold text-white transition-colors hover:bg-accent-dark"
        >
          Start A1 Lessons
        </Link>
      )}
    </div>
  );
}
