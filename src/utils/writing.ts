const WORDS_PER_MINUTE = 230;

/** Plain prose from a Markdown body: no HTML tags, link targets or Markdown symbols. */
export const plainText = (markdown = '') =>
  markdown
    .replace(/<[^>]+>/g, ' ')
    .replace(/\]\([^)]*\)/g, ']')
    .replace(/[#>*_`[\]]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export const readingTime = (markdown = '') => {
  const words = plainText(markdown).split(' ').filter(Boolean).length;
  return `${Math.max(1, Math.round(words / WORDS_PER_MINUTE))} min read`;
};

const firstWords = (text: string, count = 12) =>
  plainText(text).toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, '').split(' ').filter(Boolean).slice(0, count).join(' ');

/** True when the essay opens with the same words as its description, so the page need not print both. */
export const descriptionRepeatsOpening = (description: string, markdown = '') =>
  firstWords(description) === firstWords(markdown);

interface Essay { id: string; data: { category: string; tags: string[]; published: Date } }

/** Essays to suggest after this one: same category first, then shared tags, then those written closest in time. */
export const relatedEssays = <T extends Essay>(current: T, all: T[], count = 3): T[] => {
  const score = (other: T) =>
    (other.data.category === current.data.category ? 10 : 0) +
    other.data.tags.filter((tag) => current.data.tags.includes(tag)).length;
  const distance = (other: T) => Math.abs(other.data.published.valueOf() - current.data.published.valueOf());
  return all
    .filter((other) => other.id !== current.id)
    .sort((a, b) => score(b) - score(a) || distance(a) - distance(b))
    .slice(0, count);
};
