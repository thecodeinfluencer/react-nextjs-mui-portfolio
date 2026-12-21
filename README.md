# Developer Portfolio

![Portfolio Cover](/public/images/hero.png)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, custom Google Fonts.

## Customization

To customize this template to fit your needs, follow the steps below:

1. Edit `data/portfolio.json`. It holds **all** site content (profile, socials, skills, projects, talks, blogs, work history, testimonials, navigation, page headings, UI labels, SEO and analytics settings), so it can also be reused by any other UI. `utilities/content.ts` only loads it with TypeScript types. Strings with `{placeholders}` (e.g. `{title}`) are filled in at render time.
2. Go to `styles/global.css` to chnge the font and basic styles.
3. Go to `public/assets` and change the `portfolio.pdf`.
4. Change the theme settings inside `providers/mui-theme`
5. In `data/portfolio.json` under `site`, change `url` to the working URL (**localhost** when debugging) and `googleAnalyticsId` from [Google Analytics](https://analytics.google.com/analytics/web)
6. Under `public/images`, you can change the images that appear on SEO (`hero.png`, `work.png`, `talks.png`, `blogs.png`, `projects.png` ...)
7. Fonts (`next/fonts`) are configured under `app/layout.tsx`

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
