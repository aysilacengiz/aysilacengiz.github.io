import { getCollection, type CollectionEntry } from 'astro:content';

export type Note = CollectionEntry<'notes'>;

// Hidden posts are left out of the live site, but shown while you run
// `npm run dev`, so you can preview a draft before publishing it.
export async function getNotes(): Promise<Note[]> {
  const notes = await getCollection('notes', ({ data }) => import.meta.env.DEV || !data.hidden);
  return notes.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

export const statusClass = (status: string) => `status status--${slugify(status)}`;

export const noteUrl = (note: Note) => `/notes/${note.id}/`;

export const formatDate = (d: Date, style: 'long' | 'short' = 'long') =>
  d.toLocaleDateString('en-GB', {
    year: 'numeric',
    month: style === 'long' ? 'long' : 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

// Minutes: words at 220 per minute, plus 4 for every :::definition box.
export function readingTime(body = '') {
  const words = body
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
  const definitions = (body.match(/^:::definition\b/gm) ?? []).length;
  return Math.max(1, Math.round(words / 220)) + 4 * definitions;
}

/** Readable plain text for <title> and meta tags: strips TeX from "$...$". */
export const plain = (s: string) =>
  s.replace(/\$([^$]+)\$/g, (_, tex: string) =>
    tex
      .replace(/\\sqrt\{([^}]*)\}/g, '√$1')
      .replace(/\\(alpha|beta|gamma|theta|phi|mu|sigma)/g, (_m, g: string) => ({ alpha: 'α', beta: 'β', gamma: 'γ', theta: 'θ', phi: 'φ', mu: 'μ', sigma: 'σ' })[g]!)
      .replace(/\\[a-zA-Z]+/g, '')
      .replace(/[{}]/g, ''),
  );
