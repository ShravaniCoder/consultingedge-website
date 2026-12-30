const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Flat list of head tags for a page, shared by the prerenderer and the browser. */
export function headTags(seo) {
  const meta = (key, name, content) => ({ tag: 'meta', attrs: { [key]: name, content } })
  return [
    meta('name', 'description', seo.description),
    meta('name', 'robots', seo.noindex ? 'noindex' : 'index, follow, max-image-preview:large'),
    ...(seo.noindex ? [] : [{ tag: 'link', attrs: { rel: 'canonical', href: seo.url } }]),
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', 'ConsultingEdge'),
    meta('property', 'og:locale', 'en_IN'),
    meta('property', 'og:title', seo.title),
    meta('property', 'og:description', seo.description),
    meta('property', 'og:url', seo.url),
    meta('property', 'og:image', seo.image),
    meta('name', 'twitter:card', 'summary_large_image'),
    ...seo.jsonLd.map((data) => ({ tag: 'script', attrs: { type: 'application/ld+json' }, text: JSON.stringify(data).replace(/</g, '\\u003c') })),
  ]
}

export function headHtml(seo) {
  const tags = headTags(seo).map(({ tag, attrs, text }) => {
    const a = Object.entries(attrs).map(([k, v]) => `${k}="${esc(v)}"`).join(' ')
    return tag === 'script' ? `<script data-seo ${a}>${text}</script>` : `<${tag} data-seo ${a} />`
  })
  return [`<title>${esc(seo.title)}</title>`, ...tags].join('\n    ')
}

export function applyHead(seo) {
  document.title = seo.title
  document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove())
  for (const { tag, attrs, text } of headTags(seo)) {
    const el = document.createElement(tag)
    el.dataset.seo = ''
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v)
    if (text) el.textContent = text
    document.head.append(el)
  }
}
