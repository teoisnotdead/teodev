import { createReadStream, existsSync } from 'node:fs';
import { join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import { close, createIndex } from 'pagefind';

const MIME_TYPES: Record<string, string> = { js: 'text/javascript', css: 'text/css', json: 'application/json' };

/** Builds the Pagefind index after each build. In dev, serves the one from the last build. */
export default function searchIndex(): AstroIntegration {
  let outDir = '';
  return {
    name: 'search-index',
    hooks: {
      'astro:config:done': ({ config }) => {
        outDir = fileURLToPath(config.outDir);
      },
      'astro:server:setup': ({ server }) => {
        const root = join(outDir, 'pagefind');
        server.middlewares.use('/pagefind', (request, response, next) => {
          const path = normalize(join(root, (request.url ?? '/').split('?')[0] ?? ''));
          if (!path.startsWith(root + sep) || !existsSync(path)) return next();
          response.setHeader('Content-Type', MIME_TYPES[path.split('.').pop() ?? ''] ?? 'application/octet-stream');
          createReadStream(path).pipe(response);
        });
      },
      'astro:build:done': async ({ dir, logger }) => {
        const check = <T extends { errors: string[] }>(result: T): T => {
          if (result.errors.length > 0) throw new Error(`Pagefind: ${result.errors.join(', ')}`);
          return result;
        };
        const folder = fileURLToPath(dir);
        const { index } = check(await createIndex());
        if (!index) throw new Error('Pagefind did not create the index');
        const { page_count } = check(await index.addDirectory({ path: folder }));
        check(await index.writeFiles({ outputPath: join(folder, 'pagefind') }));
        await close();
        logger.info(`${page_count} pages scanned for search`);
      },
    },
  };
}
