import { LANGS, SLUGS, DRAFT } from '../data/content.js';
const site = 'https://oriacgimenoconsulting.com';
const u = (l, s) => site + '/' + [l === 'en' ? '' : l, s].filter(Boolean).join('/') + (l === 'en' && !s ? '' : '/');

export function GET() {
  const live = SLUGS.filter(s => !DRAFT.includes(s));
  const urls = [];
  for (const s of live) {
    for (const l of LANGS) {
      const alts = LANGS.map(x => `    <xhtml:link rel="alternate" hreflang="${x}" href="${u(x, s)}"/>`).join('\n');
      urls.push(`  <url>\n    <loc>${u(l, s)}</loc>\n${alts}\n    <priority>${s === '' ? '1.0' : '0.8'}</priority>\n  </url>`);
    }
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
