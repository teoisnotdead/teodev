import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { site } from '@/data/site.ts';
import { getPosts, postUrl } from '@/lib/posts.ts';

export const GET: APIRoute = async (context) =>
  rss({
    title: site.name,
    description: site.description,
    site: context.site ?? 'https://teodev.cl',
    customData: '<language>es-cl</language>',
    items: (await getPosts()).map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: postUrl(post),
    })),
  });
