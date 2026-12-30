// Writes the rendered page into dist/index.html, so the content is there without JavaScript.
// Set SITE_URL (e.g. https://example.com) to add the canonical link, absolute preview image and sitemap.
import assert from 'node:assert'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import process from 'node:process'
import { render } from '../dist-ssr/entry-server.js'

const siteUrl = process.env.SITE_URL?.replace(/\/+$/, '')
const font = readdirSync('dist/assets').find((file) => /^commissioner-latin-flar.*\.woff2$/.test(file))
assert(font, 'main font file not found in dist/assets')

const head = [`<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />`]
let robots = 'User-agent: *\nAllow: /\n'

if (siteUrl) {
  head.push(`<link rel="canonical" href="${siteUrl}/" />`, `<meta property="og:url" content="${siteUrl}/" />`)
  robots += `Sitemap: ${siteUrl}/sitemap.xml\n`
  writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${siteUrl}/</loc></url></urlset>\n`)
} else {
  console.warn('SITE_URL is not set: no canonical link or sitemap, and the preview image has a relative address.')
}

const template = readFileSync('dist/index.html', 'utf8')
const empty = '<div id="root"></div>'
assert(template.includes(empty), 'empty root element not found in dist/index.html')

const html = template
  .replace(empty, () => `<div id="root">${render()}</div>`)
  .replace('</head>', () => `  ${head.join('\n    ')}\n  </head>`)
  .replaceAll('content="/og.jpg"', `content="${siteUrl ?? ''}/og.jpg"`)

writeFileSync('dist/index.html', html)
writeFileSync('dist/robots.txt', robots)
