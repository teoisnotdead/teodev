/** True only when Vercel builds the public site, not for previews. */
export const isProduction = process.env['VERCEL_ENV'] === 'production';
