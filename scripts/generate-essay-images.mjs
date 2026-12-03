// Generates a 1200×630 social preview image for every essay in src/content/writing.
// Run after adding or retitling an essay:  npm run images:essays
// Output: public/og/<essay-id>.jpg (commit these files).
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import opentype from 'opentype.js';

const root = process.cwd();
const writingDir = path.join(root, 'src/content/writing');
const outputDir = path.join(root, 'public/og');
const fontDir = path.join(root, 'scripts/fonts');

// Text is drawn as vector outlines from the site fonts, so the result does not depend on installed fonts.
const loadFont = async (file) => opentype.parse((await fs.readFile(path.join(fontDir, file))).buffer);
const fonts = {
  serif: await loadFont('fraunces-latin.ttf'),
  sans: await loadFont('dm-sans-latin.ttf'),
  mono: await loadFont('ibm-plex-mono-regular-latin.ttf'),
};

// SVG path data with our own number formatting (opentype.js 2.0 can print NaN for near-whole numbers).
const pathData = (glyphPath) => glyphPath.commands.map((c) => {
  const n = (v) => (Math.round(v * 100) / 100).toString();
  if (c.type === 'M' || c.type === 'L') return `${c.type}${n(c.x)} ${n(c.y)}`;
  if (c.type === 'Q') return `Q${n(c.x1)} ${n(c.y1)} ${n(c.x)} ${n(c.y)}`;
  if (c.type === 'C') return `C${n(c.x1)} ${n(c.y1)} ${n(c.x2)} ${n(c.y2)} ${n(c.x)} ${n(c.y)}`;
  return 'Z';
}).join('');

// Path data for one line of text, with optional extra spacing between letters (in px).
const textPath = (font, text, x, y, size, spacing = 0) => {
  if (!spacing) return pathData(font.getPath(text, x, y, size, { kerning: true }));
  let cursor = x;
  return [...text].map((char) => {
    const data = pathData(font.getPath(char, cursor, y, size));
    cursor += font.getAdvanceWidth(char, size) + spacing;
    return data;
  }).join(' ');
};

const tones = {
  ochre: ['#aa7d2c', '#34291b'],
  sage: ['#8ba38a', '#1c312a'],
  blue: ['#7897aa', '#1c2934'],
  clay: ['#c27c58', '#3a241e'],
  plum: ['#9d7895', '#342231'],
};

const frontMatter = (source) => {
  const block = source.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
  const field = (name) => block.match(new RegExp(`^${name}:\\s*"?(.*?)"?\\s*$`, 'm'))?.[1] ?? '';
  return { title: field('title').replace(/\\"/g, '"'), category: field('category'), tone: field('coverTone') || 'ochre' };
};

const wrap = (font, text, size, maxWidth) => {
  const lines = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (line && font.getAdvanceWidth(next, size, { kerning: true }) > maxWidth) { lines.push(line); line = word; } else { line = next; }
  }
  if (line) lines.push(line);
  return lines;
};

const render = ({ title, category, tone }) => {
  const [accent, base] = tones[tone] ?? tones.ochre;
  let size = 84;
  let lines = wrap(fonts.serif, title, size, 1000);
  while (lines.length > 3 && size > 52) { size -= 6; lines = wrap(fonts.serif, title, size, 1000); }
  const lineHeight = Math.round(size * 1.12);
  const top = 630 - 150 - lineHeight * (lines.length - 1);
  const titlePath = lines.map((line, i) => textPath(fonts.serif, line, 80, top + i * lineHeight, size)).join(' ');
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${base}"/><stop offset=".75" stop-color="#14171c"/></linearGradient>
    <radialGradient id="glow" cx=".78" cy=".28" r=".5"><stop offset="0" stop-color="${accent}" stop-opacity=".5"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <g fill="none" stroke="${accent}" stroke-opacity=".4"><circle cx="1010" cy="110" r="190"/><circle cx="1010" cy="110" r="290" stroke-opacity=".2"/></g>
  <g fill="${accent}"><circle cx="905" cy="140" r="5"/><circle cx="1110" cy="270" r="5"/><circle cx="1030" cy="52" r="5"/></g>
  <path fill="#f3eee2" fill-opacity=".85" d="${textPath(fonts.mono, category.toUpperCase(), 80, 100, 22, 3)}"/>
  <path fill="#f3eee2" d="${titlePath}"/>
  <path fill="${accent}" d="${textPath(fonts.sans, 'Azeez Hamzat · azeezhamzat.com', 80, 560, 26)}"/>
</svg>`);
};

await fs.mkdir(outputDir, { recursive: true });
const files = (await fs.readdir(writingDir)).filter((file) => /\.mdx?$/.test(file));
for (const file of files) {
  const id = file.replace(/\.mdx?$/, '');
  const essay = frontMatter(await fs.readFile(path.join(writingDir, file), 'utf8'));
  await sharp(render(essay)).jpeg({ quality: 86, mozjpeg: true }).toFile(path.join(outputDir, `${id}.jpg`));
  console.log(`og/${id}.jpg`);
}
