import { allStories } from "@/data/all-stories";
import { StoryCard } from "@/components/reading/StoryCard";

export default function ReadingPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <h1 className="mb-2 text-4xl font-black tracking-tight text-fg">Reading</h1>
      <p className="mb-12 text-lg text-muted">
        German short stories for adults. Hover over any word to see its English
        translation.
      </p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {allStories.map((story) => (
          <StoryCard key={story.slug} story={story} />
        ))}
      </div>
    </div>
  );
}
