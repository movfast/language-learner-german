"use client";

import type { Story } from "@/lib/types";
import { TranslatableWord } from "./TranslatableWord";
import Link from "next/link";

const levelColors: Record<string, string> = {
  A1: "bg-a1",
  A2: "bg-a2",
  B1: "bg-b1",
  B2: "bg-b2",
  C1: "bg-c1",
  C2: "bg-c2",
};

export function StoryReader({ story }: { story: Story }) {
  return (
    <div className="mx-auto max-w-2xl">
      <Link
        href="/reading"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-dark"
      >
        &#8592; Back to stories
      </Link>

      <div className="mb-8 flex items-center gap-3">
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold text-white ${
            levelColors[story.level] || "bg-accent"
          }`}
        >
          {story.level}
        </span>
        <h1 className="text-3xl font-black text-fg">{story.title}</h1>
      </div>

      <p className="mb-8 text-muted">{story.description}</p>

      <div className="rounded-2xl border border-border bg-surface p-8">
        <p className="mb-6 text-xs text-muted">
          Hover over any word to see its English translation
        </p>
        {story.paragraphs.map((para, pi) => (
          <p key={pi} className="mb-6 text-lg leading-relaxed last:mb-0">
            {para.sentences.map((sentence, si) => (
              <span key={si}>
                {sentence.map((word, wi) => (
                  <span key={wi}>
                    <TranslatableWord word={word} />
                    {wi < sentence.length - 1 ? " " : ""}
                  </span>
                ))}
                {si < para.sentences.length - 1 ? " " : ""}
              </span>
            ))}
          </p>
        ))}
      </div>
    </div>
  );
}
