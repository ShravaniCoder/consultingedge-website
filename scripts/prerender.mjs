// Renders every route to static HTML, then writes sitemap.xml and 404.html.
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { allPaths, render } from '../.ssr/entry-server.js'

const font = (await readdir('dist/assets')).find((f) => f.endsWith('.woff2'))
const template = (await readFile('dist/index.html', 'utf8')).replace(
  '</head>',
  `  <link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />\n  </head>`,
)
const page = async (url) => {
  const { html, head } = await render(url)
  return template.replace('<!--seo-->', () => head).replace('<!--app-->', () => html)
}

for (const path of allPaths) {
  await mkdir(`dist${path}`, { recursive: true })
  await writeFile(`dist${path}index.html`, await page(path))
}
await writeFile('dist/404.html', await page('/404/'))

const today = new Date().toISOString().slice(0, 10)
await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${allPaths
    .map((p) => `  <url><loc>https://consultingedge.in${p}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`,
)
await rm('.ssr', { recursive: true })
console.log(`Prerendered ${allPaths.length} pages, 404.html and sitemap.xml`)
