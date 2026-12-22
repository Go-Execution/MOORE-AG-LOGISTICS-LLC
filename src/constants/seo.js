/**
 * Single source of truth for MOORE AG LOGISTICS LLC SEO & site identity.
 * Every route, canonical URL, Open Graph tag, sitemap entry, and JSON-LD
 * schema block derives from these constants.
 */

export const SITE_URL = 'https://mooreaglogistics.com'
export const SITE_NAME = 'MOORE AG LOGISTICS LLC'
export const SITE_LEGAL_NAME = 'Moore Ag Logistics LLC'
export const SITE_SHORT_NAME = 'Moore Ag Logistics'
export const SITE_LOCALE = 'en_US'

export const SITE_TITLE_DEFAULT =
  'Moore Ag Logistics LLC | Agronomic Consulting & Research'
export const SITE_TITLE_TEMPLATE = '%s | Moore Ag Logistics'

export const SITE_DESCRIPTION =
  'Practical, science-based agronomic consulting, soil fertility, crop diagnostics, and replicated agricultural field research across the Desert Southwest.'

export const CONTACT_PHONE_E164 = '+1-928-446-5642'
export const CONTACT_PHONE_HREF = 'tel:+19284465642'
export const CONTACT_PHONE_DISPLAY = '(928) 446-5642'
export const CONTACT_EMAIL = 'mmoore@mooreaglogistics.com'
export const LINKEDIN_URL =
  'https://www.linkedin.com/company/moore-ag-logistics-llc/'
export const SERVICE_AREA_DESCRIPTION =
  'Desert Southwest & surrounding commercial production agriculture regions'

export const OG_IMAGE_PATH = '/og-image.jpg'
export const OG_IMAGE_WIDTH = 1200
export const OG_IMAGE_HEIGHT = 630
export const OG_IMAGE_ALT =
  'Desert Southwest production agriculture crop field at sunset — Moore Ag Logistics LLC'

export const LOGO_PATH = '/logo/logo.png'
export const LOGO_WIDTH = 281
export const LOGO_HEIGHT = 164

// Optional verification token injected via environment variable at build time
export const GOOGLE_SITE_VERIFICATION =
  (typeof import.meta !== 'undefined' &&
    import.meta.env &&
    import.meta.env.VITE_GOOGLE_SITE_VERIFICATION) ||
  ''

export const CONTENT_LAST_MODIFIED = '2026-12-23'

export const ROUTES = {
  HOME: {
    path: '/',
    title: SITE_TITLE_DEFAULT,
    useTitleTemplate: false,
    description: SITE_DESCRIPTION,
    ogImage: OG_IMAGE_PATH,
    ogType: 'website',
    indexable: true,
    lastmod: CONTENT_LAST_MODIFIED,
  },
  AGRONOMIC_SERVICES: {
    path: '/agronomic-services',
    title: 'Agronomic Services & Crop Consulting',
    useTitleTemplate: true,
    description:
      'Science-based soil and plant tissue analysis, nutrient management, irrigation salinity guidance, and crop diagnostics for Desert Southwest growers.',
    ogImage: '/media/cantaloupe-field-rows-1400.webp',
    ogImageWidth: 1400,
    ogImageHeight: 1866,
    ogType: 'website',
    indexable: true,
    lastmod: CONTENT_LAST_MODIFIED,
  },
  RESEARCH: {
    path: '/research',
    title: 'Agricultural Research & Field Trials',
    useTitleTemplate: true,
    description:
      'Scientifically designed, replicated field trials, product efficacy studies, statistical analysis, and technical reporting in the Desert Southwest.',
    ogImage: '/media/variety-trial-plots-overview-1400.webp',
    ogImageWidth: 1400,
    ogImageHeight: 1050,
    ogType: 'website',
    indexable: true,
    lastmod: CONTENT_LAST_MODIFIED,
  },
  PHOTOGRAPHY: {
    path: '/photography',
    title: 'Desert Southwest Field Photography',
    useTitleTemplate: true,
    description:
      'Original field photography documenting Desert Southwest lettuce, cantaloupe, bell peppers, watermelons, celery, and agronomic variety trials.',
    ogImage: '/media/bell-pepper-harvest-1400.webp',
    ogImageWidth: 1400,
    ogImageHeight: 1050,
    ogType: 'website',
    indexable: true,
    lastmod: CONTENT_LAST_MODIFIED,
  },
  ABOUT: {
    path: '/about',
    title: 'About Us | Desert Southwest Agronomy',
    useTitleTemplate: true,
    description:
      'Learn how Moore Ag Logistics LLC bridges growers, agronomic science, and production agriculture through authentic, analytical, accountable consulting.',
    ogImage: '/media/agronomist-lettuce-harvest-sunset-1400.webp',
    ogImageWidth: 1400,
    ogImageHeight: 1050,
    ogType: 'website',
    indexable: true,
    lastmod: CONTENT_LAST_MODIFIED,
  },
  CONTACT: {
    path: '/contact',
    title: 'Contact Us | Consulting & Field Trials',
    useTitleTemplate: true,
    description:
      'Contact Moore Ag Logistics LLC at (928) 446-5642 or mmoore@mooreaglogistics.com for Desert Southwest agronomic consulting and field trial inquiries.',
    ogImage: OG_IMAGE_PATH,
    ogImageWidth: OG_IMAGE_WIDTH,
    ogImageHeight: OG_IMAGE_HEIGHT,
    ogType: 'website',
    indexable: true,
    lastmod: CONTENT_LAST_MODIFIED,
  },
  PRIVACY_POLICY: {
    path: '/privacy-policy',
    title: 'Privacy Policy',
    useTitleTemplate: true,
    description:
      'Privacy Policy placeholder notice for Moore Ag Logistics LLC website visitors.',
    ogImage: OG_IMAGE_PATH,
    ogType: 'website',
    indexable: false,
    lastmod: CONTENT_LAST_MODIFIED,
  },
  TERMS_OF_USE: {
    path: '/terms-of-use',
    title: 'Terms of Use',
    useTitleTemplate: true,
    description:
      'Terms of Use placeholder notice for Moore Ag Logistics LLC website visitors.',
    ogImage: OG_IMAGE_PATH,
    ogType: 'website',
    indexable: false,
    lastmod: CONTENT_LAST_MODIFIED,
  },
  NOT_FOUND: {
    path: '/404',
    title: 'Page Not Found',
    useTitleTemplate: true,
    description:
      'The requested page could not be found on Moore Ag Logistics LLC.',
    ogImage: OG_IMAGE_PATH,
    ogType: 'website',
    indexable: false,
    omitCanonical: true,
    lastmod: CONTENT_LAST_MODIFIED,
  },
}
