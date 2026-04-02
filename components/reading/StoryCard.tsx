import Link from "next/link";
import type { Story } from "@/lib/types";

const levelColors: Record<string, string> = {
  A1: "bg-a1",
  A2: "bg-a2",
  B1: "bg-b1",
  B2: "bg-b2",
  C1: "bg-c1",
  C2: "bg-c2",
};

export function StoryCard({ story }: { story: Story }) {
  const wordCount = story.paragraphs.reduce(
    (sum, p) => sum + p.sentences.reduce((s, sent) => s + sent.length, 0),
    0
  );

  return (
    <Link
      href={`/reading/${story.slug}`}
      className="group flex flex-col rounded-2xl border border-border bg-surface p-6 transition-all hover:-translate-y-1 hover:border-accent hover:shadow-lg"
    >
      <div className="mb-3 flex items-center gap-2">
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-bold text-white ${
            levelColors[story.level] || "bg-accent"
          }`}
        >
          {story.level}
        </span>
        <span className="text-xs text-muted">{wordCount} words</span>
      </div>
      <h3 className="mb-2 text-xl font-bold text-fg group-hover:text-accent">
        {story.title}
      </h3>
      <p className="text-sm text-muted">{story.description}</p>
      <span className="mt-4 text-sm font-semibold text-accent group-hover:text-accent-dark">
        Read &rarr;
      </span>
    </Link>
  );
}
