// Verifies dist after a build: links, anchors, files, headings, metadata and schema.
import { readdir, readFile, stat } from 'node:fs/promises'

const files = (await readdir('dist', { recursive: true })).map((f) => f.replaceAll('\\', '/')).filter((f) => f.endsWith('.html'))
const pages = new Map(await Promise.all(files.map(async (f) => [f, await readFile(`dist/${f}`, 'utf8')])))
const problems = []
const seen = { title: new Map(), description: new Map() }
let links = 0

for (const [file, html] of pages) {
  const bad = (m) => problems.push(`${file}: ${m}`)
  const title = html.match(/<title>(.*?)<\/title>/)?.[1] ?? ''
  const description = html.match(/name="description" content="(.*?)"/)?.[1] ?? ''
  for (const [key, value] of Object.entries({ title, description })) {
    if (!value) bad(`missing ${key}`)
    if (seen[key].has(value)) bad(`${key} repeats ${seen[key].get(value)}`)
    seen[key].set(value, file)
  }
  if (title.length > 65) bad(`title is ${title.length} characters`)
  if (description.length > 165) bad(`description is ${description.length} characters`)
  const h1 = html.match(/<h1[\s>]/g)?.length ?? 0
  if (h1 !== 1) bad(`${h1} h1 elements`)
  let level = 0
  for (const [, n] of html.matchAll(/<h([1-6])[\s>]/g)) {
    if (level && n - level > 1) bad(`heading jumps from h${level} to h${n}`)
    level = +n
  }
  if (file !== '404.html' && !html.includes('rel="canonical"')) bad('no canonical')
  for (const [img] of html.matchAll(/<img [^>]*>/g)) if (!/ alt=/.test(img)) bad(`image without alt: ${img.slice(0, 80)}`)
  for (const [, json] of html.matchAll(/ld\+json">(.*?)<\/script>/g)) JSON.parse(json)

  const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1])
  for (const [, set] of html.matchAll(/srcSet="([^"]+)"/gi)) refs.push(...set.split(', ').map((s) => s.split(' ')[0]))
  for (const ref of new Set(refs)) {
    if (/^(https?:|mailto:|tel:)/.test(ref)) continue
    links++
    const [path, hash] = ref.replace(/&amp;/g, '&').split('#')
    const bare = path.split('?')[0]
    const target = bare === '' ? file : bare.endsWith('/') ? `${bare.slice(1)}index.html` : bare.slice(1)
    if (!(await stat(`dist/${target}`).catch(() => null))) bad(`broken link ${ref}`)
    else if (hash && !pages.get(target)?.includes(`id="${hash}"`)) bad(`missing anchor ${ref}`)
  }
}
console.log(problems.join('\n') || 'No problems found')
console.log(`${pages.size} pages, ${links} internal references checked`)
process.exit(problems.length ? 1 : 0)
