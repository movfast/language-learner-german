@AGENTS.md

# German Learner App

## Tech Stack

- Next.js 16 (App Router) with `output: "export"` (static site, no server)
- React + TypeScript (strict mode)
- Tailwind CSS v4 with `@theme inline` CSS variables
- No database, no backend — all content is hardcoded in `data/`

## Project Structure

```
app/                  # Next.js App Router pages
  lessons/            # Lesson pages (vocabulary, grammar, quiz per level)
  levels/             # CEFR level board and detail pages
  reading/            # Story gallery and reader pages
components/           # Reusable React components
  lessons/            # Flashcard, FlashcardDeck, VocabularyView, GrammarView
  quiz/               # QuizEngine, MultipleChoice, FillInBlank, QuizResult
  levels/             # LevelCard
  reading/            # TranslatableWord, StoryReader, StoryCard
  Navbar.tsx          # Top navigation bar
  ThemeToggle.tsx     # Dark/light mode toggle
  Footer.tsx          # Site footer
data/                 # All static content
  vocabulary/a1.ts    # A1 vocabulary cards
  grammar/a1.ts       # A1 grammar cards
  quizzes/a1.ts       # A1 quiz questions
  levels.ts           # CEFR level definitions (A1-C2)
  stories.ts          # 5 annotated German stories
  dictionary.ts       # German-English word lookup (~470 words)
lib/
  types.ts            # All TypeScript interfaces (VocabularyCard, GrammarCard, QuizQuestion, LevelInfo, Story, AnnotatedWord)
  utils.ts            # shuffle, stripPunctuation
```

## Conventions

- **Pink theme**: All colors use CSS variables defined in `globals.css` (light and dark mode). Use `bg-bg`, `text-fg`, `bg-accent`, `text-accent-dark`, etc. — not hardcoded hex values.
- **Dark mode**: Controlled by `.dark` class on `<html>`. CSS variables swap automatically. No Tailwind `dark:` prefixes.
- **Dynamic routes with static export**: All `[param]` routes must export `generateStaticParams()`. Client-only pages use a server page wrapper that delegates to a `"use client"` component (see `VocabularyView`, `GrammarView`, `QuizView` pattern).
- **Adding a new level**: Create `data/vocabulary/<level>.ts`, `data/grammar/<level>.ts`, `data/quizzes/<level>.ts`, then add them to the lookup maps in `VocabularyView`, `GrammarView`, and `QuizView`.
- **Adding a new story**: Add to the `stories` array in `data/stories.ts`. Each word must be an `AnnotatedWord` with `german` and `english` fields. The `dictionary.ts` serves as fallback.
- **Level colors**: Each CEFR level has a color token (`a1` through `c2`) defined in `globals.css`.

## Commands

```
npm run dev       # Start dev server
npm run build     # Static export to out/
npm run lint      # ESLint
```
