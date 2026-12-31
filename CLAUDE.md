@AGENTS.md

# Luke Marston portfolio

Personal portfolio for a Senior Product Manager (AI and fintech). Primary audience: recruiters and hiring managers, so the top of every page must answer "who is this, what did they do, how do I contact them" within seconds.

## Stack
Next.js 16 (App Router), React 19, Tailwind CSS v4, framer-motion, MDX case studies via next-mdx-remote. Deployed on Vercel. Read `node_modules/next/dist/docs/` before changing Next.js APIs (see AGENTS.md).

## Commands
- `npm install`, then `npm run dev` (local dev server on port 3000)
- `npm run build` and `npm run lint` must both pass before pushing
- Do not commit `package-lock.json` changes that come only from running `npm install`

## Structure
- `src/app/` routes: `/` (home), `/work`, `/work/[slug]`, `/about`, `/blog` (placeholder, hidden from nav)
- `src/content/work/*.mdx` case studies. Frontmatter drives cards and page headers. `metrics` feed the case study page; optional `cardMetrics` overrides what the card shows (max 3).
- `src/components/` UI. `src/components/motion/` framer-motion wrappers.
- `src/lib/site.ts` single source for email, LinkedIn, GitHub. Use it instead of hardcoding.

## Design direction (light, warm, editorial)
- Warm off-white background, near-black text, single orange accent (`--accent`). Tokens live in `src/app/globals.css`.
- Fraunces (serif, `font-serif`) for page headlines and hero. DM Sans for everything else.
- Pill buttons: solid dark for the primary action, outlined for secondary.
- Keep real numbers only in metrics. Do not use filler metrics like "Live" or a tool name.

## Content rules
- Avoid em dashes in copy. Use commas, colons, or periods.
- Case study and About claims follow Luke's resume (titles, dates, metrics). There is no resume download on the site on purpose: the PDF contains a personal phone number.
- Documentation-time claim: use "about 30 minutes per meeting, down from 1.5-2 hours (advisor-reported)". Do not state it as an 80% reduction.

## Workflow
- Develop on a feature branch, one commit per logical change, push to GitHub, review on a Vercel preview before merging to main.
- Update this file when design or content decisions change.

## Card rewards advisor case study
- Always state: households are invented, not financial advice, not affiliated with any card issuer, and the date the results are as of (Dec 31, 2026).
- No live app link and no link to its private code repo.
- Numbers come from Luke's write-up. Change them only when Luke gives new results.

## Videos
- Self-hosted MP4 (H.264) in `public/videos/`, under 25 MB, shown with `<DemoVideo name="..." label="..." />`. It renders nothing if the file is missing.
