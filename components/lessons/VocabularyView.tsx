"use client";

import Link from "next/link";
import { FlashcardDeck } from "@/components/lessons/FlashcardDeck";
import { a1Vocabulary } from "@/data/vocabulary";
import type { VocabularyCard } from "@/lib/types";

const vocabByLevel: Record<string, VocabularyCard[]> = {
  a1: a1Vocabulary,
};

export function VocabularyView({ level }: { level: string }) {
  const cards = vocabByLevel[level] || [];

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <Link
        href={`/lessons/${level}`}
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-dark"
      >
        &#8592; Back to {level.toUpperCase()}
      </Link>
      <h1 className="mb-2 text-4xl font-black tracking-tight text-fg">
        Vocabulary — {level.toUpperCase()}
      </h1>
      <p className="mb-12 text-lg text-muted">{cards.length} cards</p>

      {cards.length > 0 ? (
        <FlashcardDeck cards={cards} variant="vocabulary" />
      ) : (
        <p className="text-center text-muted">
          No vocabulary available for this level yet.
        </p>
      )}
    </div>
  );
}
