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

## Content and licence

The website code, writing, images, and other original material are copyright Azeez Adewale Hamzat. No reuse licence is granted. Third-party packages and font files retain their own licences.
