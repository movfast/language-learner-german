import { allStories } from "@/data/all-stories";
import { StoryReader } from "@/components/reading/StoryReader";

export function generateStaticParams() {
  return allStories.map((s) => ({ slug: s.slug }));
}

export default async function StoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = allStories.find((s) => s.slug === slug);

  if (!story) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-16">
        <p className="text-center text-muted">Story not found.</p>
      </div>
    );
  }

  return (
    <div className="px-6 py-16">
      <StoryReader story={story} />
    </div>
  );
}
