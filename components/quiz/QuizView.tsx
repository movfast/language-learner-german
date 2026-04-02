"use client";

import Link from "next/link";
import { QuizEngine } from "@/components/quiz/QuizEngine";
import {
  a1Quizzes,
  a2Quizzes,
  b1Quizzes,
  b2Quizzes,
  c1Quizzes,
  c2Quizzes,
} from "@/data/quizzes";
import type { QuizQuestion } from "@/lib/types";

const quizzesByLevel: Record<string, QuizQuestion[]> = {
  a1: a1Quizzes,
  a2: a2Quizzes,
  b1: b1Quizzes,
  b2: b2Quizzes,
  c1: c1Quizzes,
  c2: c2Quizzes,
};

export function QuizView({ level }: { level: string }) {
  const questions = quizzesByLevel[level] || [];

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <Link
        href={`/lessons/${level}`}
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-dark"
      >
        &#8592; Back to {level.toUpperCase()}
      </Link>
      <h1 className="mb-2 text-4xl font-black tracking-tight text-fg">
        Quiz — {level.toUpperCase()}
      </h1>
      <p className="mb-12 text-lg text-muted">{questions.length} questions</p>

      {questions.length > 0 ? (
        <QuizEngine questions={questions} />
      ) : (
        <p className="text-center text-muted">
          No quiz available for this level yet.
        </p>
      )}
    </div>
  );
}
