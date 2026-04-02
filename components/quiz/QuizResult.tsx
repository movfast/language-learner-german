"use client";

export function QuizResult({
  score,
  total,
  onRetry,
}: {
  score: number;
  total: number;
  onRetry: () => void;
}) {
  const pct = Math.round((score / total) * 100);
  const color = pct >= 80 ? "text-green" : pct >= 50 ? "text-yellow" : "text-red";
  const message =
    pct >= 80
      ? "Ausgezeichnet! Excellent work!"
      : pct >= 50
        ? "Gut gemacht! Good effort!"
        : "Weiter üben! Keep practicing!";

  return (
    <div className="flex flex-col items-center gap-6 py-10">
      <div className="flex h-32 w-32 items-center justify-center rounded-full border-4 border-accent bg-accent-lightest">
        <span className={`text-4xl font-black ${color}`}>{pct}%</span>
      </div>
      <p className="text-2xl font-bold text-fg">
        {score} / {total}
      </p>
      <p className="text-lg text-muted">{message}</p>
      <button
        onClick={onRetry}
        className="rounded-full bg-accent px-8 py-3 text-sm font-bold text-white transition-colors hover:bg-accent-dark"
      >
        Try Again
      </button>
    </div>
  );
}
