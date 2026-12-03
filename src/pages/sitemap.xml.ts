// One-page site: the sitemap lists the home page with today's build date.
export function GET({ site }: { site: URL }) {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  const loc = 'https://el-eraki.vercel.app/'; // main address
  const today = new Date().toISOString().slice(0, 10);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${loc}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
