/** True only when Netlify builds the public site, not for previews. */
export const isProduction = process.env['NETLIFY'] === 'true' && process.env['CONTEXT'] === 'production';

/** Previews use their own address, so the share image can be tried before publishing. */
export const imageOrigin = isProduction ? import.meta.env.SITE : (process.env['DEPLOY_PRIME_URL'] ?? import.meta.env.SITE);
