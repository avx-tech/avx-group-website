import { readFile, writeFile } from 'node:fs/promises'

const rawSiteUrl = process.env.SITE_URL?.trim()
const robotsPath = new URL('../dist/robots.txt', import.meta.url)

if (!rawSiteUrl) {
  await writeFile(robotsPath, 'User-agent: *\nAllow: /\n')
  console.log('SEO: robots.txt generated. Set SITE_URL after choosing a domain for canonical and sitemap.')
} else {
  const siteUrl = new URL(rawSiteUrl)
  if (siteUrl.protocol !== 'https:' || siteUrl.pathname !== '/' || siteUrl.search || siteUrl.hash) {
    throw new Error('SITE_URL must be an HTTPS origin, for example https://avxgroup.example')
  }

  const origin = siteUrl.origin
  const htmlPath = new URL('../dist/index.html', import.meta.url)
  const html = await readFile(htmlPath, 'utf8')
  const metadata = `    <link rel="canonical" href="${origin}/" />\n    <meta property="og:url" content="${origin}/" />\n`
  await writeFile(htmlPath, html.replace('  </head>', `${metadata}  </head>`))
  await writeFile(robotsPath, `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`)
  await writeFile(new URL('../dist/sitemap.xml', import.meta.url), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${origin}/</loc></url></urlset>\n`)
  console.log(`SEO: canonical URL, robots.txt and sitemap.xml generated for ${origin}`)
}
