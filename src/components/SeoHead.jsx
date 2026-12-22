import { useEffect } from 'react'
import { GOOGLE_SITE_VERIFICATION } from '../constants/seo.js'
import { buildRouteMetadata } from '../services/seo/index.js'

function upsertMeta(attrName, attrValue, content) {
  if (!content) return
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attrName, attrValue)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel, href) {
  if (!href) return
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/**
 * Synchronizes document head metadata and JSON-LD structured data during
 * client-side SPA navigation. During SSR/prerendering, scripts/prerender.mjs
 * renders the exact same metadata and JSON-LD directly into the initial HTML.
 */
export default function SeoHead({ route, title, description, ogImage, ogImageAlt, schemas = [] }) {
  const meta = buildRouteMetadata(route, {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    ...(ogImage ? { ogImage } : {}),
    ...(ogImageAlt ? { ogImageAlt } : {}),
  })

  useEffect(() => {
    document.title = meta.title
    upsertMeta('name', 'description', meta.description)
    upsertMeta('name', 'robots', meta.robots)
    if (meta.canonical) {
      upsertLink('canonical', meta.canonical)
    } else {
      document.head.querySelector('link[rel="canonical"]')?.remove()
    }

    if (GOOGLE_SITE_VERIFICATION) {
      upsertMeta('name', 'google-site-verification', GOOGLE_SITE_VERIFICATION)
    }

    upsertMeta('property', 'og:type', meta.openGraph.type)
    upsertMeta('property', 'og:locale', meta.openGraph.locale)
    upsertMeta('property', 'og:site_name', meta.openGraph.siteName)
    upsertMeta('property', 'og:url', meta.openGraph.url)
    upsertMeta('property', 'og:title', meta.openGraph.title)
    upsertMeta('property', 'og:description', meta.openGraph.description)
    upsertMeta('property', 'og:image', meta.openGraph.image)
    upsertMeta('property', 'og:image:width', String(meta.openGraph.imageWidth))
    upsertMeta('property', 'og:image:height', String(meta.openGraph.imageHeight))
    upsertMeta('property', 'og:image:alt', meta.openGraph.imageAlt)

    upsertMeta('name', 'twitter:card', meta.twitter.card)
    upsertMeta('name', 'twitter:title', meta.twitter.title)
    upsertMeta('name', 'twitter:description', meta.twitter.description)
    upsertMeta('name', 'twitter:image', meta.twitter.image)

    // Remove previous route-managed JSON-LD tags and insert current route schemas
    document.head
      .querySelectorAll('script[type="application/ld+json"][data-seo-managed="true"]')
      .forEach((node) => node.remove())

    schemas.forEach((schema) => {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.setAttribute('data-seo-managed', 'true')
      script.textContent = JSON.stringify(schema)
      document.head.appendChild(script)
    })
  }, [meta.title, meta.description, meta.robots, meta.canonical, meta.openGraph.image, JSON.stringify(schemas)])

  return null
}
