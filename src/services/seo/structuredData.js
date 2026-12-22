import {
  SITE_URL,
  SITE_NAME,
  SITE_LEGAL_NAME,
  SITE_DESCRIPTION,
  CONTACT_EMAIL,
  CONTACT_PHONE_E164,
  LINKEDIN_URL,
  LOGO_PATH,
  LOGO_WIDTH,
  LOGO_HEIGHT,
  OG_IMAGE_PATH,
  SERVICE_AREA_DESCRIPTION,
  CONTENT_LAST_MODIFIED,
} from '../../constants/seo.js'
import { canonicalUrl, absoluteAssetUrl } from './index.js'

const ORG_ID = `${SITE_URL}/#organization`
const WEBSITE_ID = `${SITE_URL}/#website`

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE_NAME,
    legalName: SITE_LEGAL_NAME,
    url: canonicalUrl('/'),
    description: SITE_DESCRIPTION,
    logo: {
      '@type': 'ImageObject',
      url: absoluteAssetUrl(LOGO_PATH),
      width: LOGO_WIDTH,
      height: LOGO_HEIGHT,
    },
    image: absoluteAssetUrl(OG_IMAGE_PATH),
    telephone: CONTACT_PHONE_E164,
    email: CONTACT_EMAIL,
    sameAs: [LINKEDIN_URL],
    areaServed: {
      '@type': 'Place',
      name: SERVICE_AREA_DESCRIPTION,
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: CONTACT_PHONE_E164,
        email: CONTACT_EMAIL,
        contactType: 'customer service',
        areaServed: 'US',
        availableLanguage: ['English'],
      },
    ],
    knowsAbout: [
      'Agronomic Consulting',
      'Soil Fertility and Nutrient Management',
      'Plant Tissue Analysis',
      'Irrigation and Salinity Management',
      'Crop Injury Diagnostics',
      'Agricultural Research and Replicated Field Trials',
      'Desert Southwest Production Agriculture',
    ],
  }
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: canonicalUrl('/'),
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    inLanguage: 'en-US',
    publisher: { '@id': ORG_ID },
  }
}

export function webPageJsonLd({
  path,
  name,
  description,
  type = 'WebPage',
  dateModified = CONTENT_LAST_MODIFIED,
  breadcrumbItems = null,
}) {
  const url = canonicalUrl(path)
  const page = {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: 'en-US',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    dateModified,
  }
  if (breadcrumbItems && breadcrumbItems.length > 0) {
    page.breadcrumb = { '@id': `${url}#breadcrumb` }
  }
  return page
}

export function breadcrumbListJsonLd(path, items) {
  const url = canonicalUrl(path)
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  }
}

export function serviceJsonLd({
  path,
  name,
  serviceType,
  description,
  offerings = [],
}) {
  const url = canonicalUrl(path)
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name,
    serviceType,
    description,
    url,
    provider: { '@id': ORG_ID },
    areaServed: {
      '@type': 'Place',
      name: 'Desert Southwest',
    },
  }
  if (offerings.length > 0) {
    schema.hasOfferCatalog = {
      '@type': 'OfferCatalog',
      name: `${name} Scope`,
      itemListElement: offerings.map((item) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: item,
        },
      })),
    }
  }
  return schema
}

export function videoObjectJsonLd({
  path,
  name,
  description,
  contentUrl,
  thumbnailUrl,
  duration,
  uploadDate = CONTENT_LAST_MODIFIED,
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    '@id': `${canonicalUrl(path)}#video`,
    name,
    description,
    thumbnailUrl: absoluteAssetUrl(thumbnailUrl),
    contentUrl: absoluteAssetUrl(contentUrl),
    uploadDate,
    duration,
    publisher: { '@id': ORG_ID },
  }
}

export function imageGalleryJsonLd({ path, name, description, images }) {
  const url = canonicalUrl(path)
  return {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    '@id': `${url}#gallery`,
    name,
    description,
    url,
    creator: { '@id': ORG_ID },
    image: images.map((img) => ({
      '@type': 'ImageObject',
      contentUrl: absoluteAssetUrl(img.src),
      name: img.title,
      description: img.alt,
      creator: { '@id': ORG_ID },
    })),
  }
}
