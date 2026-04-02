"use client";

import { useCallback, useEffect, useState } from "react";
import { Flashcard } from "./Flashcard";
import { shuffle } from "@/lib/utils";
import type { VocabularyCard, GrammarCard } from "@/lib/types";

interface VocabDeckProps {
  cards: VocabularyCard[];
  variant: "vocabulary";
}

interface GrammarDeckProps {
  cards: GrammarCard[];
  variant: "grammar";
}

type FlashcardDeckProps = VocabDeckProps | GrammarDeckProps;

export function FlashcardDeck(props: FlashcardDeckProps) {
  const [cards, setCards] = useState<(VocabularyCard | GrammarCard)[]>(props.cards);
  const [index, setIndex] = useState(0);

  const prev = useCallback(() => {
    setIndex((i) => (i > 0 ? i - 1 : cards.length - 1));
  }, [cards.length]);

  const next = useCallback(() => {
    setIndex((i) => (i < cards.length - 1 ? i + 1 : 0));
  }, [cards.length]);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [prev, next]);

  function handleShuffle() {
    setCards(shuffle([...props.cards]));
    setIndex(0);
  }

  if (cards.length === 0) {
    return <p className="text-center text-muted">No cards available.</p>;
  }

  const card = cards[index];

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Card counter */}
      <p className="text-sm font-medium text-muted">
        {index + 1} / {cards.length}
      </p>

      {/* Flashcard */}
      {props.variant === "vocabulary" ? (
        <Flashcard
          key={(card as VocabularyCard).id + index}
          card={card as VocabularyCard}
          variant="vocabulary"
        />
      ) : (
        <Flashcard
          key={(card as GrammarCard).id + index}
          card={card as GrammarCard}
          variant="grammar"
        />
      )}

      {/* Controls */}
      <div className="flex items-center gap-4">
        <button
          onClick={prev}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-fg transition-colors hover:bg-accent-lightest"
          aria-label="Previous card"
        >
          &#8592;
        </button>
        <button
          onClick={handleShuffle}
          className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
        >
          Shuffle
        </button>
        <button
          onClick={next}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-fg transition-colors hover:bg-accent-lightest"
          aria-label="Next card"
        >
          &#8594;
        </button>
      </div>

      <p className="text-xs text-muted">
        Use ← → arrow keys to navigate, click card to flip
      </p>
    </div>
  );
}
