// Serves dist the way the live host does: folder indexes, trailing slashes, real 404s.
// PHP does not run here, so the contact form shows its fallback message.
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { gzipSync } from 'node:zlib'
import { extname, join, normalize } from 'node:path'

const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.pdf': 'application/pdf', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain', '.webmanifest': 'application/manifest+json' }
const port = process.env.PORT || 4180

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost')
  let file = join('dist', normalize(decodeURIComponent(url.pathname)))
  const info = await stat(file).catch(() => null)
  if (info?.isDirectory()) {
    if (!url.pathname.endsWith('/')) return res.writeHead(301, { Location: `${url.pathname}/${url.search}` }).end()
    file = join(file, 'index.html')
  }
  const type = types[extname(file)]
  const body = type && (await readFile(file).catch(() => null))
  if (body && /text|xml|svg/.test(type)) return res.writeHead(200, { 'Content-Type': type, 'Content-Encoding': 'gzip' }).end(gzipSync(body))
  if (body) return res.writeHead(200, { 'Content-Type': type }).end(body)
  res.writeHead(404, { 'Content-Type': types['.html'] }).end(await readFile('dist/404.html').catch(() => 'Run npm run build first'))
}).listen(port, () => console.log(`http://localhost:${port}`))
