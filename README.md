# German Learner App

Next.js 16 + React + TypeScript + Tailwind CSS v4

## Dashboard (`/`)

- Bold hero section with "Learn German" typography (inspired by GSAP Field layout)
- Pink gradient theme throughout
- Quick action cards linking to all sections
- "Phrase of the Day" feature

## Lessons (`/lessons`)

- Level picker (A1 active, A2–C2 "Coming Soon")
- **Vocabulary flashcards** — ~85 A1 cards across 9 categories (greetings, numbers, colors, family, food, verbs, adjectives, question words, everyday)
- **Grammar cards** — 8 topics (pronouns, articles, conjugation, word order, negation, sein/haben)
- **Interactive quizzes** — 30+ questions (multiple choice + fill-in-the-blank) with scoring and results
- 3D flip animation on flashcards, keyboard navigation (arrow keys)

## Level Board (`/levels`)

- All 6 CEFR levels (A1–C2) with descriptions, can-do statements, vocab sizes, grammar topics, time estimates
- Color-coded cards with detail pages

## Reading (`/reading`)

- 5 German short stories for adult beginners:
  - Im Café, Der erste Tag im Büro, Am Bahnhof, Im Supermarkt, Ein Wochenende in Berlin
- **Hover-to-translate**: hover any German word to see its English translation in a tooltip
- ~500-word German-English dictionary as fallback

## Design

- Pink theme (light & dark mode with toggle)
- Top navbar with mobile hamburger menu
- Dark mode flash prevention
- Static export (no backend needed)

## Run

```bash
npm run dev
```
