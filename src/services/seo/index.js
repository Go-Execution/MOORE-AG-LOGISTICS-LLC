import {
  SITE_URL,
  SITE_NAME,
  SITE_LOCALE,
  SITE_TITLE_TEMPLATE,
  OG_IMAGE_PATH,
  OG_IMAGE_WIDTH,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_ALT,
  ROUTES,
} from '../../constants/seo.js'

/**
 * Resolve any relative path into an absolute, normalized canonical URL.
 * Policy: root resolves to `${SITE_URL}/`, all subpaths have no trailing slash.
 */
export function canonicalUrl(path = '/') {
  if (!path) return `${SITE_URL}/`
  if (/^https?:\/\//i.test(path)) return path
  const prefixed = path.startsWith('/') ? path : `/${path}`
  if (prefixed === '/') return `${SITE_URL}/`
  const cleaned = prefixed.replace(/\/+$/, '')
  return `${SITE_URL}${cleaned}`
}

/**
 * Encode asset URLs cleanly (spaces, ampersands) and convert to absolute URLs.
 */
export function absoluteAssetUrl(assetPath) {
  if (!assetPath) return canonicalUrl(OG_IMAGE_PATH)
  if (/^https?:\/\//i.test(assetPath)) return assetPath
  const encoded = assetPath
    .split('/')
    .map((seg, i) => (i === 0 && seg === '' ? '' : encodeURIComponent(decodeURIComponent(seg))))
    .join('/')
  return `${SITE_URL}${encoded.startsWith('/') ? encoded : `/${encoded}`}`
}

export function formatTitle(title, useTemplate = true) {
  if (!useTemplate) return title
  return SITE_TITLE_TEMPLATE.replace('%s', title)
}

export function buildRouteMetadata(route, overrides = {}) {
  const merged = { ...route, ...overrides }
  const fullTitle = formatTitle(merged.title, merged.useTitleTemplate !== false)
  const canonical = merged.omitCanonical ? null : canonicalUrl(merged.path)
  const ogImage = absoluteAssetUrl(merged.ogImage || OG_IMAGE_PATH)
  const indexable = merged.indexable !== false

  return {
    title: fullTitle,
    description: merged.description,
    canonical,
    robots: indexable
      ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
      : 'noindex, follow',
    openGraph: {
      type: merged.ogType || 'website',
      locale: SITE_LOCALE,
      siteName: SITE_NAME,
      url: canonicalUrl(merged.path),
      title: fullTitle,
      description: merged.description,
      image: ogImage,
      imageWidth: merged.ogImageWidth || OG_IMAGE_WIDTH,
      imageHeight: merged.ogImageHeight || OG_IMAGE_HEIGHT,
      imageAlt: merged.ogImageAlt || OG_IMAGE_ALT,
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: merged.description,
      image: ogImage,
    },
  }
}

export function getIndexableRoutes() {
  return Object.values(ROUTES).filter((r) => r.indexable)
}
