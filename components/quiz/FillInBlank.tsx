"use client";

import { useState } from "react";
import type { QuizQuestion } from "@/lib/types";

export function FillInBlank({
  question,
  onAnswer,
}: {
  question: QuizQuestion;
  onAnswer: (correct: boolean) => void;
}) {
  const [input, setInput] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const isCorrect =
    input.trim().toLowerCase() === question.correctAnswer.toLowerCase();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    setSubmitted(true);
  }

  return (
    <div className="flex flex-col gap-6">
      <h3 className="text-xl font-bold text-fg">{question.question}</h3>

      <form onSubmit={handleSubmit} className="flex gap-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={submitted}
          placeholder="Type your answer..."
          className="flex-1 rounded-xl border border-border bg-surface px-4 py-3 text-fg placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 disabled:opacity-60"
          autoFocus
        />
        {!submitted && (
          <button
            type="submit"
            className="rounded-xl bg-accent px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-accent-dark"
          >
            Check
          </button>
        )}
      </form>

      {submitted && (
        <div className="rounded-xl bg-surface-hover p-4">
          <p className={`mb-1 font-bold ${isCorrect ? "text-green" : "text-red"}`}>
            {isCorrect ? "Correct!" : `Incorrect — Answer: ${question.correctAnswer}`}
          </p>
          <p className="text-sm text-muted">{question.explanation}</p>
        </div>
      )}

      {submitted && (
        <button
          onClick={() => onAnswer(isCorrect)}
          className="mx-auto rounded-full bg-accent px-8 py-3 text-sm font-bold text-white transition-colors hover:bg-accent-dark"
        >
          Next
        </button>
      )}
    </div>
  );
}
