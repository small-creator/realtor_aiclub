import fs from 'fs';
import path from 'path';

export default async function handler(req, res) {
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate");

  let posts = [];
  try {
    const p1 = path.join(process.cwd(), 'public', 'data', 'board.json');
    const p2 = path.join(process.cwd(), 'data', 'board.json');
    let raw = '';
    if (fs.existsSync(p1)) raw = fs.readFileSync(p1, 'utf8');
    else if (fs.existsSync(p2)) raw = fs.readFileSync(p2, 'utf8');

    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) posts = parsed;
    }
  } catch (e) {}

  if (!posts.length) {
    posts = [
      { id: 2, date: "2026-08-08", dateModified: "2026-12-01" },
      { id: 1, date: "2026-07-08", dateModified: "2026-12-01" }
    ];
  }

  const latestDate = posts.reduce((max, p) => {
    const d = p.dateModified || p.date || '';
    return d > max ? d : max;
  }, '2026-12-01');

  let postUrls = '';
  posts.forEach(p => {
    const d = p.dateModified || p.date || latestDate;
    postUrls += `
  <url>
    <loc>https://realtor-aiclub-rosy.vercel.app/news/${p.id}</loc>
    <lastmod>${d}</lastmod>
  </url>`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://realtor-aiclub-rosy.vercel.app/</loc>
    <lastmod>${latestDate}</lastmod>
  </url>
  <url>
    <loc>https://realtor-aiclub-rosy.vercel.app/news</loc>
    <lastmod>${latestDate}</lastmod>
  </url>
  <url>
    <loc>https://realtor-aiclub-rosy.vercel.app/authors/admin-park/</loc>
    <lastmod>${latestDate}</lastmod>
  </url>
  <url>
    <loc>https://realtor-aiclub-rosy.vercel.app/about</loc>
    <lastmod>${latestDate}</lastmod>
  </url>
  <url>
    <loc>https://realtor-aiclub-rosy.vercel.app/contact</loc>
    <lastmod>${latestDate}</lastmod>
  </url>
  <url>
    <loc>https://realtor-aiclub-rosy.vercel.app/privacy</loc>
    <lastmod>${latestDate}</lastmod>
  </url>${postUrls}
</urlset>`;

  res.status(200).send(xml);
}
