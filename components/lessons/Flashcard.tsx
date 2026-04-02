"use client";

import { useState } from "react";
import type { VocabularyCard, GrammarCard } from "@/lib/types";

interface VocabFlashcardProps {
  card: VocabularyCard;
  variant: "vocabulary";
}

interface GrammarFlashcardProps {
  card: GrammarCard;
  variant: "grammar";
}

type FlashcardProps = VocabFlashcardProps | GrammarFlashcardProps;

export function Flashcard(props: FlashcardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="perspective mx-auto w-full max-w-md cursor-pointer"
      onClick={() => setFlipped(!flipped)}
      onKeyDown={(e) => {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          setFlipped(!flipped);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label="Flip card"
    >
      <div
        className={`preserve-3d relative h-72 w-full transition-transform duration-500 ${
          flipped ? "rotate-y-180" : ""
        }`}
      >
        {/* Front */}
        <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-border bg-surface p-8 shadow-md">
          {props.variant === "vocabulary" ? (
            <>
              <span className="mb-2 rounded-full bg-accent-lightest px-3 py-1 text-xs font-semibold text-accent-dark">
                {props.card.category}
              </span>
              <p className="text-4xl font-bold text-fg">{props.card.german}</p>
              <p className="mt-4 text-sm text-muted">Click to reveal</p>
            </>
          ) : (
            <>
              <span className="mb-2 rounded-full bg-accent-lightest px-3 py-1 text-xs font-semibold text-accent-dark">
                Grammar
              </span>
              <p className="text-2xl font-bold text-fg">{props.card.title}</p>
              <p className="mt-4 text-sm text-muted">Click to reveal</p>
            </>
          )}
        </div>

        {/* Back */}
        <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-accent bg-accent-lightest p-8 shadow-md">
          {props.variant === "vocabulary" ? (
            <>
              <p className="mb-4 text-3xl font-bold text-accent-dark">
                {props.card.english}
              </p>
              <div className="w-full rounded-lg bg-surface p-4 text-left">
                <p className="text-sm font-medium text-fg">
                  {props.card.exampleDe}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {props.card.exampleEn}
                </p>
              </div>
            </>
          ) : (
            <div className="w-full overflow-y-auto text-left">
              <p className="mb-3 text-sm text-fg">{props.card.explanation}</p>
              <ul className="mb-3 space-y-1">
                {props.card.rules.map((rule, i) => (
                  <li key={i} className="text-sm text-fg">
                    &bull; {rule}
                  </li>
                ))}
              </ul>
              {props.card.examples.map((ex, i) => (
                <div key={i} className="mb-1 rounded bg-surface px-3 py-1.5">
                  <p className="text-sm font-medium text-fg">{ex.german}</p>
                  <p className="text-xs text-muted">{ex.english}</p>
                </div>
              ))}
              {props.card.tip && (
                <p className="mt-2 text-xs italic text-accent-dark">
                  Tip: {props.card.tip}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
