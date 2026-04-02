"use client";

import { useState } from "react";
import type { QuizQuestion } from "@/lib/types";
import { shuffle } from "@/lib/utils";
import { MultipleChoice } from "./MultipleChoice";
import { FillInBlank } from "./FillInBlank";
import { QuizResult } from "./QuizResult";
import { ProgressBar } from "./ProgressBar";

export function QuizEngine({ questions: raw }: { questions: QuizQuestion[] }) {
  const [questions, setQuestions] = useState(() => shuffle(raw));
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  function handleAnswer(correct: boolean) {
    if (correct) setScore((s) => s + 1);
    if (index + 1 >= questions.length) {
      setDone(true);
    } else {
      setIndex((i) => i + 1);
    }
  }

  function retry() {
    setQuestions(shuffle(raw));
    setIndex(0);
    setScore(0);
    setDone(false);
  }

  if (done) {
    return <QuizResult score={score} total={questions.length} onRetry={retry} />;
  }

  const q = questions[index];

  return (
    <div className="mx-auto w-full max-w-xl">
      <ProgressBar current={index + 1} total={questions.length} />
      <p className="mb-6 mt-3 text-sm text-muted">
        Question {index + 1} of {questions.length}
      </p>
      {q.type === "multiple-choice" ? (
        <MultipleChoice key={q.id} question={q} onAnswer={handleAnswer} />
      ) : (
        <FillInBlank key={q.id} question={q} onAnswer={handleAnswer} />
      )}
    </div>
  );
}
