# Luke Marston portfolio

Next.js 16 + Tailwind v4 + MDX portfolio. See `CLAUDE.md` for structure, design direction, and content rules.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Add a case study
Create `src/content/work/<slug>.mdx` with frontmatter (title, slug, company, role, date, category, summary, metrics, featured, order). Optional `cardMetrics` controls what the card shows.

## Before pushing
```bash
npm run lint
npm run build
```
