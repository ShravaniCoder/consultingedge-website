import { StrictMode } from 'react'
import { prerenderToNodeStream } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import App from './App'
import { allPaths, getSeo, notFoundSeo } from './seo'
import { headHtml } from './utils/seo'

export { allPaths }

export async function render(url) {
  const errors = []
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
    { progressiveChunkSize: Number.MAX_SAFE_INTEGER, onError: (e) => errors.push(e) },
  )
  let html = ''
  for await (const chunk of prelude) html += chunk
  if (errors.length) throw errors[0]
  return { html, head: headHtml(url === '/404/' ? notFoundSeo : getSeo(url)) }
}
