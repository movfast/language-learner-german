"use client";

import { useState } from "react";
import type { QuizQuestion } from "@/lib/types";

export function MultipleChoice({
  question,
  onAnswer,
}: {
  question: QuizQuestion;
  onAnswer: (correct: boolean) => void;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const answered = selected !== null;

  function handleSelect(option: string) {
    if (answered) return;
    setSelected(option);
  }

  return (
    <div className="flex flex-col gap-6">
      <h3 className="text-xl font-bold text-fg">{question.question}</h3>

      <div className="grid gap-3">
        {question.options?.map((option) => {
          let cls =
            "w-full rounded-xl border px-5 py-4 text-left font-medium transition-colors ";
          if (!answered) {
            cls +=
              "border-border bg-surface hover:border-accent hover:bg-accent-lightest text-fg cursor-pointer";
          } else if (option === question.correctAnswer) {
            cls += "border-green bg-green/10 text-green";
          } else if (option === selected) {
            cls += "border-red bg-red/10 text-red";
          } else {
            cls += "border-border bg-surface text-muted";
          }
          return (
            <button key={option} onClick={() => handleSelect(option)} className={cls}>
              {option}
            </button>
          );
        })}
      </div>

      {answered && (
        <div className="rounded-xl bg-surface-hover p-4">
          <p
            className={`mb-1 font-bold ${
              selected === question.correctAnswer ? "text-green" : "text-red"
            }`}
          >
            {selected === question.correctAnswer ? "Correct!" : "Incorrect"}
          </p>
          <p className="text-sm text-muted">{question.explanation}</p>
        </div>
      )}

      {answered && (
        <button
          onClick={() => onAnswer(selected === question.correctAnswer)}
          className="mx-auto rounded-full bg-accent px-8 py-3 text-sm font-bold text-white transition-colors hover:bg-accent-dark"
        >
          Next
        </button>
      )}
    </div>
  );
}
