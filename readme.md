# Takeshi Suzuki: portfolio

Personal site: current work on [LuckyPlans](https://luckyplans.xyz), client case studies, and the
"Building LuckyPlans" blog series. Next.js (App Router), React, TypeScript.

## Develop

```sh
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Where things live

- `app/`: routes (`/`, `/projects`, `/projects/luckyplans`, `/projects/[slug]`, `/blogs`, `/blogs/[slug]`)
- `components/`: page shell, contact dialog, LuckyPlans blocks, lists
- `data/`: profile, experience, LuckyPlans facts, client case studies
- `content/blog/`: one markdown file per chapter, with frontmatter (`title`, `part`, `partTitle`,
  `chapter`, `period`, `summary`). The file name minus its number is the URL slug.
- `lib/blog.ts`, `lib/markdown.tsx`: blog loader and the small markdown renderer
- `styles/global.css`: design tokens and component classes, shared with the LuckyPlans landing
  page and web app. Ice is the default world; `.fire` swaps token values for what is live

The contact form sends through EmailJS when `NEXT_PUBLIC_EMAILJS_SERVICE_ID`,
`NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` and `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` are set, and falls back to
a `mailto:` link otherwise.
