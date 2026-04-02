import { QuizView } from "@/components/quiz/QuizView";

export function generateStaticParams() {
  return [{ level: "a1" }, { level: "a2" }, { level: "b1" }, { level: "b2" }, { level: "c1" }, { level: "c2" }];
}

export default async function QuizPage({
  params,
}: {
  params: Promise<{ level: string }>;
}) {
  const { level } = await params;
  return <QuizView level={level} />;
}
