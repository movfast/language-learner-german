import { VocabularyView } from "@/components/lessons/VocabularyView";

export function generateStaticParams() {
  return [{ level: "a1" }, { level: "a2" }, { level: "b1" }, { level: "b2" }, { level: "c1" }, { level: "c2" }];
}

export default async function VocabularyPage({
  params,
}: {
  params: Promise<{ level: string }>;
}) {
  const { level } = await params;
  return <VocabularyView level={level} />;
}
