# Luke Marston portfolio

Next.js 16 + Tailwind v4 + MDX portfolio. See `CLAUDE.md` for structure, design direction, and content rules.

## Run locally
Requires Node.js 20.9 or later.

```bash
npm ci
npm run dev
```
Open http://localhost:3000.

`npm ci` installs the exact versions in `package-lock.json` without changing it. Use `npm install` only when adding or updating a dependency.

To preview the production build, stop the dev server, then run:

```bash
npm run build
npm run start
```

## Add a case study
Create `src/content/work/<slug>.mdx` with frontmatter (title, slug, company, role, date, category, summary, metrics, featured, order). Optional `cardMetrics` controls what the card shows.

## Before pushing
```bash
npm run lint
npm run build
```
