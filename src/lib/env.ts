/** True only when Netlify builds the public site, not for previews. */
export const isProduction = process.env['NETLIFY'] === 'true' && process.env['CONTEXT'] === 'production';
