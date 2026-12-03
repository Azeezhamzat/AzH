# Azeez Hamzat

The source for [azeezhamzat.com](https://azeezhamzat.com), a research and writing website focused on collective intelligence, group decision-making, agricultural knowledge systems, and responsible technology.

## Local development

```sh
npm ci
npm run dev
```

## Production build

```sh
npm run build
```

Articles live in `src/content/writing` as Markdown files. After adding or retitling an article, run `npm run images:essays` to make its social preview image in `public/og/`, and commit it. The site is built with Astro and published through GitHub Pages.

## Email updates and visitor counts

Both are off until an account name is set in `services` in `src/data/site.ts`.

- **Email updates:** create a free Buttondown account and set `buttondownUsername`. A signup form then appears after every essay and on the Writing page. When you publish an essay, send subscribers a short email from Buttondown with the link.
- **Visitor counts:** create a free GoatCounter account and set `goatcounterCode` (the part before `.goatcounter.com`). Counts are cookie-free and appear in your GoatCounter dashboard.

The site's security policy only allows these services once their account name is set.

## Content and licence

The website code, writing, images, and other original material are copyright Azeez Adewale Hamzat. No reuse licence is granted. Third-party packages and font files retain their own licences.
