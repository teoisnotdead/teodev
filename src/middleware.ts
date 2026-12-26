import { defineMiddleware } from 'astro:middleware';

const externalLink = /<a (?![^>]*\starget=)(?=[^>]*\bhref="https?:\/\/(?!teodev\.cl[/"]))/g;

/** Opens every link that leaves the site in a new tab, including the ones written in Markdown. */
export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  if (!response.headers.get('content-type')?.startsWith('text/html')) return response;
  const html = await response.text();
  return new Response(html.replace(externalLink, '<a target="_blank" rel="noopener" '), response);
});
