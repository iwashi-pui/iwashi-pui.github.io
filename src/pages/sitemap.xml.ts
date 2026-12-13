const origin = 'https://iwashi-pui.github.io';
const pages = ['', 'about/', 'history/', 'activities/', 'projects/', 'announcements/', 'gallery/', 'links/', 'contact/'];

export const GET = () => {
  const urls = pages.flatMap((page) => {
    const ja = `/ja/${page}`;
    const en = `/en/${page}`;
    return [
      `  <url><loc>${origin}${ja}</loc><xhtml:link rel="alternate" hreflang="ja" href="${origin}${ja}"/><xhtml:link rel="alternate" hreflang="en" href="${origin}${en}"/><xhtml:link rel="alternate" hreflang="x-default" href="${origin}${ja}"/></url>`,
      `  <url><loc>${origin}${en}</loc><xhtml:link rel="alternate" hreflang="ja" href="${origin}${ja}"/><xhtml:link rel="alternate" hreflang="en" href="${origin}${en}"/><xhtml:link rel="alternate" hreflang="x-default" href="${origin}${ja}"/></url>`
    ];
  }).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
