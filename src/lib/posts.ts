import { getCollection, type CollectionEntry } from 'astro:content';
import { isProduction } from './env.ts';

export type Post = CollectionEntry<'posts'> | CollectionEntry<'examples'>;

export const HOME_LIMIT = 5;
export const PAGE_SIZE = 10;

/** Every post, newest first. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts');
  const examples = isProduction ? [] : await getCollection('examples');
  return [...posts, ...examples].sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const postUrl = (post: Post) => `/posts/${post.id}/`;

/** The same name in the list and in the post makes the title travel between pages. */
export const titleTransition = (post: Post) => `title-${post.id.replace(/[^a-z0-9-]/gi, '-')}`;

const WORDS_PER_MINUTE = 200;

export function readingMinutes(post: Post): number {
  const words = post.body?.split(/\s+/).length ?? 0;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

// Frontmatter dates are read as UTC: in Chilean time they would show the day before.
const formatter = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('es-CL', { timeZone: 'UTC', ...options });
const long = formatter({ day: 'numeric', month: 'long', year: 'numeric' });
const short = formatter({ day: 'numeric', month: 'short', year: 'numeric' });

export const longDate = (date: Date) => long.format(date);
export const shortDate = (date: Date) =>
  short
    .formatToParts(date)
    .filter((part) => part.type !== 'literal')
    .map((part) => part.value.replace('.', ''))
    .join(' ');
