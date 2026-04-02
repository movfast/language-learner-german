import Link from "next/link";

const lessonTypes = [
  {
    type: "vocabulary",
    title: "Vocabulary Cards",
    description: "Learn new words with interactive flashcards",
    icon: "🗂️",
  },
  {
    type: "grammar",
    title: "Grammar Rules",
    description: "Master essential grammar patterns",
    icon: "📝",
  },
  {
    type: "quiz",
    title: "Quiz",
    description: "Test your knowledge with interactive questions",
    icon: "🎯",
  },
];

export function generateStaticParams() {
  return [{ level: "a1" }, { level: "a2" }, { level: "b1" }, { level: "b2" }, { level: "c1" }, { level: "c2" }];
}

export default async function LevelLessonPage({
  params,
}: {
  params: Promise<{ level: string }>;
}) {
  const { level } = await params;
  const upper = level.toUpperCase();

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <Link
        href="/lessons"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-dark"
      >
        &#8592; Back to levels
      </Link>
      <h1 className="mb-2 text-4xl font-black tracking-tight text-fg">
        Level {upper}
      </h1>
      <p className="mb-12 text-lg text-muted">Choose a lesson type.</p>

      <div className="grid gap-6 sm:grid-cols-3">
        {lessonTypes.map((lt) => (
          <Link
            key={lt.type}
            href={`/lessons/${level}/${lt.type}`}
            className="group flex flex-col items-center rounded-2xl border border-border bg-surface p-10 text-center transition-all hover:-translate-y-1 hover:border-accent hover:shadow-lg"
          >
            <span className="mb-4 text-4xl">{lt.icon}</span>
            <h2 className="mb-2 text-xl font-bold text-fg group-hover:text-accent">
              {lt.title}
            </h2>
            <p className="text-sm text-muted">{lt.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
