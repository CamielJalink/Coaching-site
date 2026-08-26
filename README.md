# Coaching Site — project boilerplate

Empty React + TypeScript + Vite shell. No real pages or content yet —
just the scaffolding for accessibility and translations, set up so
every later page starts from a correct foundation instead of bolting
these on at the end.

## Getting started in VS Code

1. Unzip this project and open the folder in VS Code.
2. Open a terminal in VS Code (`` Ctrl+` ``) and run:
   ```
   npm install
   npm run dev
   ```
3. Open the URL Vite prints (usually `http://localhost:5173`).

Recommended VS Code extensions (not required, but worth installing):
- **ESLint** (`dbaeumer.vscode-eslint`) — surfaces the jsx-a11y warnings
  directly in the editor as you type, not just on the command line.
- **i18n Ally** — shows translated strings inline next to their keys.

## What's already wired up

**Vite + React + TypeScript** — `npm run dev` for local dev,
`npm run build` for a production build, `npm run lint` to run ESLint
(including the accessibility rules — try it now, it should pass clean).

**`src/i18n/`** — `react-i18next` set up with three locale files
(`en`, `nl`, `sv`) under `src/i18n/locales/`. Add a new key to all
three JSON files and it's available via `useTranslation()` anywhere.
The chosen language persists in `localStorage`, and `<html lang>` is
kept in sync automatically — see the comment in `src/i18n/index.ts`
for why that matters for screen readers.

**`src/components/LanguageToggle.tsx`** — the visible language switch,
built as a labeled nav of buttons rather than a `<select>`, with
`aria-current` marking the active one. Full reasoning is in the
file's comments.

**Accessibility baseline already in place, before any real content
exists:**
- Skip link (`.skip-link` in `App.tsx` / `index.css`) — WCAG 2.4.1.
- Visible focus ring via `:focus-visible` — WCAG 2.4.7. Don't remove
  this without replacing it.
- One `<main>` landmark per page.
- `eslint-plugin-jsx-a11y` running on every lint, catching things like
  missing alt text or invalid ARIA before they ship.

## What's deliberately *not* here yet

- No routing — we'll add `react-router` once there's more than one
  page to route between.
- No design system / real styles — `index.css` only has the minimum
  needed to demonstrate the a11y patterns above.
- No content — copy from the coaching site draft isn't wired in yet.

## Suggested next step

Once you've run this locally and poked around, a natural next step is
turning the About / Approach / Voices sections from the HTML draft
into real components — one at a time, so each one can be reviewed
before moving to the next.
