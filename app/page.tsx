import Link from "next/link";

const quickActions = [
  {
    href: "/lessons",
    title: "Lessons",
    description: "Vocabulary cards, grammar rules, and interactive quizzes",
    icon: "📚",
  },
  {
    href: "/levels",
    title: "Level Board",
    description: "Explore CEFR levels from A1 Beginner to C2 Mastery",
    icon: "📊",
  },
  {
    href: "/reading",
    title: "Reading",
    description: "German novellas for adults with hover translations and read-aloud",
    icon: "📖",
  },
  {
    href: "/chat",
    title: "Chat",
    description: "Practice German conversation with Deutsch-Bot",
    icon: "💬",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-accent-lightest to-bg" />
        <div className="relative z-10">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-accent-dark">
            From English to German
          </p>
          <h1 className="mb-6 text-6xl font-black leading-[1.05] tracking-tight text-fg sm:text-7xl md:text-8xl lg:text-9xl">
            Learn
            <br />
            <span className="text-accent">German</span>
          </h1>
          <p className="mx-auto mb-10 max-w-lg text-lg text-muted">
            An interactive dashboard to master German — from your very first
            &quot;Hallo&quot; to reading real novellas.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/lessons"
              className="inline-flex h-12 items-center rounded-full bg-accent px-8 text-sm font-bold text-white transition-colors hover:bg-accent-dark"
            >
              START LEARNING
            </Link>
            <Link
              href="/levels"
              className="inline-flex h-12 items-center rounded-full border-2 border-accent px-8 text-sm font-bold text-accent transition-colors hover:bg-accent hover:text-white"
            >
              VIEW LEVELS
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="mx-auto w-full max-w-7xl px-6 py-20">
        <h2 className="mb-10 text-center text-3xl font-bold tracking-tight text-fg">
          Start Your Journey
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {quickActions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="group flex flex-col rounded-2xl border border-border bg-surface p-8 transition-all hover:-translate-y-1 hover:border-accent hover:shadow-lg"
            >
              <span className="mb-4 text-4xl">{action.icon}</span>
              <h3 className="mb-2 text-xl font-bold text-fg group-hover:text-accent">
                {action.title}
              </h3>
              <p className="text-muted">{action.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* German phrase of the day */}
      <section className="mx-auto w-full max-w-7xl px-6 pb-20">
        <div className="rounded-2xl bg-accent p-10 text-center text-white">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest opacity-80">
            Phrase of the Day
          </p>
          <p className="mb-2 text-3xl font-bold">&quot;Übung macht den Meister.&quot;</p>
          <p className="text-lg opacity-90">Practice makes perfect.</p>
        </div>
      </section>
    </div>
  );
}
