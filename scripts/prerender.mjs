import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'vite'
import {
  CONTENT_LAST_MODIFIED,
  GOOGLE_SITE_VERIFICATION,
  SITE_NAME,
} from '../src/constants/seo.js'
import { HERO_SLIDES, PHILOSOPHY_IMAGE, PORTFOLIO_IMAGES, RESEARCH_GALLERY_IMAGES, SERVICE_IMAGES } from '../src/data/media.js'
import { absoluteAssetUrl, buildRouteMetadata, canonicalUrl, getIndexableRoutes } from '../src/services/seo/index.js'
import { ROUTE_SEO_CONFIG } from '../src/services/seo/routesMeta.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const DIST_DIR = path.join(ROOT, 'dist')
const SSR_DIR = path.join(ROOT, 'dist-ssr')

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function escapeXml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function buildHeadMeta(routePath) {
  const cfg = ROUTE_SEO_CONFIG[routePath]
  if (!cfg) throw new Error(`Missing ROUTE_SEO_CONFIG entry for ${routePath}`)
  const meta = buildRouteMetadata(cfg.route)

  const lines = [
    `    <title>${escapeHtml(meta.title)}</title>`,
    `    <meta name="description" content="${escapeHtml(meta.description)}" />`,
    `    <meta name="robots" content="${escapeHtml(meta.robots)}" />`,
    ...(meta.canonical
      ? [`    <link rel="canonical" href="${escapeHtml(meta.canonical)}" />`]
      : []),
    `    <meta property="og:type" content="${escapeHtml(meta.openGraph.type)}" />`,
    `    <meta property="og:locale" content="${escapeHtml(meta.openGraph.locale)}" />`,
    `    <meta property="og:site_name" content="${escapeHtml(meta.openGraph.siteName)}" />`,
    `    <meta property="og:url" content="${escapeHtml(meta.openGraph.url)}" />`,
    `    <meta property="og:title" content="${escapeHtml(meta.openGraph.title)}" />`,
    `    <meta property="og:description" content="${escapeHtml(meta.openGraph.description)}" />`,
    `    <meta property="og:image" content="${escapeHtml(meta.openGraph.image)}" />`,
    `    <meta property="og:image:width" content="${meta.openGraph.imageWidth}" />`,
    `    <meta property="og:image:height" content="${meta.openGraph.imageHeight}" />`,
    `    <meta property="og:image:alt" content="${escapeHtml(meta.openGraph.imageAlt)}" />`,
    `    <meta name="twitter:card" content="${escapeHtml(meta.twitter.card)}" />`,
    `    <meta name="twitter:title" content="${escapeHtml(meta.twitter.title)}" />`,
    `    <meta name="twitter:description" content="${escapeHtml(meta.twitter.description)}" />`,
    `    <meta name="twitter:image" content="${escapeHtml(meta.twitter.image)}" />`,
  ]

  if (GOOGLE_SITE_VERIFICATION) {
    lines.push(
      `    <meta name="google-site-verification" content="${escapeHtml(GOOGLE_SITE_VERIFICATION)}" />`
    )
  }

  return lines.join('\n')
}

function injectRouteIntoTemplate(template, routePath, appHtml) {
  const cfg = ROUTE_SEO_CONFIG[routePath]
  const metaTags = buildHeadMeta(routePath)
  const jsonLdOnly = (cfg.schemas || [])
    .map(
      (s) =>
        `    <script type="application/ld+json" data-seo-managed="true">${JSON.stringify(s).replace(/</g, '\\u003c')}</script>`
    )
    .join('\n')

  return template
    .replace(/<!--ssr-meta-start-->[\s\S]*?<!--ssr-meta-end-->/, metaTags)
    .replace('<!--ssr-head-->', jsonLdOnly)
    .replace('<!--ssr-outlet-->', appHtml)
}

function buildSitemapXml() {
  const indexable = getIndexableRoutes()

  const imagesByPath = {
    '/': [
      ...HERO_SLIDES.map((s) => s.src),
      PHILOSOPHY_IMAGE.src,
      SERVICE_IMAGES.agronomic.src,
      SERVICE_IMAGES.research.src,
    ],
    '/research': RESEARCH_GALLERY_IMAGES.map((i) => i.src),
    '/photography': PORTFOLIO_IMAGES.map((i) => i.src),
  }

  const videosByPath = {
    '/': {
      title: `${SITE_NAME} — Desert Southwest Agronomy & Field Research`,
      description:
        'Overview film highlighting practical agronomic consulting, crop management, and field research across Desert Southwest production agriculture.',
      thumbnail: '/media/mature-lettuce-field-desert-southwest-1400.webp',
      content: '/videos/hero-section.mp4',
      duration: 138,
    },
    '/agronomic-services': {
      title: 'Agronomic Services — Moore Ag Logistics LLC',
      description:
        'Introduction to soil fertility, plant tissue testing, salinity management, and crop diagnostics across Desert Southwest commercial agriculture.',
      thumbnail: '/media/cantaloupe-field-rows-1400.webp',
      content: '/videos/Agronomic Services.mp4',
      duration: 61,
    },
    '/research': {
      title: 'Agricultural Research & Development — Moore Ag Logistics LLC',
      description:
        'Overview of scientifically designed replicated field trials, plot monitoring, data collection, and technical reporting.',
      thumbnail: '/media/variety-trial-plots-overview-1400.webp',
      content: '/videos/Research & Development.mp4',
      duration: 54,
    },
  }

  const urls = indexable.map((r) => {
    const loc = canonicalUrl(r.path)
    const imgs = Array.from(new Set(imagesByPath[r.path] || []))
    const vid = videosByPath[r.path]

    const imgXml = imgs
      .map(
        (src) =>
          `    <image:image>\n      <image:loc>${escapeXml(absoluteAssetUrl(src))}</image:loc>\n    </image:image>`
      )
      .join('\n')

    const vidXml = vid
      ? `    <video:video>\n      <video:thumbnail_loc>${escapeXml(absoluteAssetUrl(vid.thumbnail))}</video:thumbnail_loc>\n      <video:title>${escapeXml(vid.title)}</video:title>\n      <video:description>${escapeXml(vid.description)}</video:description>\n      <video:content_loc>${escapeXml(absoluteAssetUrl(vid.content))}</video:content_loc>\n      <video:duration>${vid.duration}</video:duration>\n    </video:video>`
      : ''

    return [
      '  <url>',
      `    <loc>${escapeXml(loc)}</loc>`,
      `    <lastmod>${r.lastmod || CONTENT_LAST_MODIFIED}</lastmod>`,
      imgXml,
      vidXml,
      '  </url>',
    ]
      .filter(Boolean)
      .join('\n')
  })

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
  xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${urls.join('\n')}
</urlset>
`
}

async function main() {
  console.log('[prerender] Building SSR bundle...')
  await build({
    root: ROOT,
    logLevel: 'warn',
    build: {
      ssr: 'src/entry-server.jsx',
      outDir: 'dist-ssr',
      emptyOutDir: true,
    },
  })

  const templatePath = path.join(DIST_DIR, 'index.html')
  const template = fs.readFileSync(templatePath, 'utf-8')

  const serverEntry = pathToFileURL(path.join(SSR_DIR, 'entry-server.js')).href
  const { render } = await import(serverEntry)

  for (const routePath of Object.keys(ROUTE_SEO_CONFIG)) {
    const appHtml = render(routePath)
    const fullHtml = injectRouteIntoTemplate(template, routePath, appHtml)

    let outFile
    if (routePath === '/') {
      outFile = path.join(DIST_DIR, 'index.html')
    } else if (routePath === '/404') {
      outFile = path.join(DIST_DIR, '404.html')
    } else {
      const slug = routePath.replace(/^\/+/, '')
      const dir = path.join(DIST_DIR, slug)
      fs.mkdirSync(dir, { recursive: true })
      outFile = path.join(dir, 'index.html')
    }

    fs.writeFileSync(outFile, fullHtml, 'utf-8')
    console.log(`[prerender] Wrote ${path.relative(ROOT, outFile)}`)
  }

  const sitemapXml = buildSitemapXml()
  fs.writeFileSync(path.join(ROOT, 'public', 'sitemap.xml'), sitemapXml, 'utf-8')
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8')
  console.log('[prerender] Wrote public/sitemap.xml and dist/sitemap.xml')

  fs.rmSync(SSR_DIR, { recursive: true, force: true })
  console.log('[prerender] Cleaned dist-ssr/')
}

main().catch((err) => {
  console.error('[prerender] Failed:', err)
  process.exit(1)
})
