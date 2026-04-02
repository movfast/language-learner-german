"use client";

import Link from "next/link";
import { FlashcardDeck } from "@/components/lessons/FlashcardDeck";
import {
  a1Grammar,
  a2Grammar,
  b1Grammar,
  b2Grammar,
  c1Grammar,
  c2Grammar,
} from "@/data/grammar";
import type { GrammarCard } from "@/lib/types";

const grammarByLevel: Record<string, GrammarCard[]> = {
  a1: a1Grammar,
  a2: a2Grammar,
  b1: b1Grammar,
  b2: b2Grammar,
  c1: c1Grammar,
  c2: c2Grammar,
};

export function GrammarView({ level }: { level: string }) {
  const cards = grammarByLevel[level] || [];

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <Link
        href={`/lessons/${level}`}
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-dark"
      >
        &#8592; Back to {level.toUpperCase()}
      </Link>
      <h1 className="mb-2 text-4xl font-black tracking-tight text-fg">
        Grammar — {level.toUpperCase()}
      </h1>
      <p className="mb-12 text-lg text-muted">{cards.length} topics</p>

      {cards.length > 0 ? (
        <FlashcardDeck cards={cards} variant="grammar" />
      ) : (
        <p className="text-center text-muted">
          No grammar content available for this level yet.
        </p>
      )}
    </div>
  );
}
