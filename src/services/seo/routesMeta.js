import { ROUTES } from '../../constants/seo.js'
import { PORTFOLIO_IMAGES } from '../../data/media.js'
import {
  breadcrumbListJsonLd,
  imageGalleryJsonLd,
  organizationJsonLd,
  serviceJsonLd,
  videoObjectJsonLd,
  webPageJsonLd,
  websiteJsonLd,
} from './structuredData.js'

export const ROUTE_SEO_CONFIG = {
  [ROUTES.HOME.path]: {
    route: ROUTES.HOME,
    schemas: [
      organizationJsonLd(),
      websiteJsonLd(),
      webPageJsonLd({
        path: ROUTES.HOME.path,
        name: ROUTES.HOME.title,
        description: ROUTES.HOME.description,
      }),
      videoObjectJsonLd({
        path: ROUTES.HOME.path,
        name: 'MOORE AG LOGISTICS LLC — Desert Southwest Agronomy & Field Research',
        description:
          'Overview film highlighting practical agronomic consulting, crop management, and field research across Desert Southwest production agriculture.',
        contentUrl: '/videos/hero-section.mp4',
        thumbnailUrl: '/media/mature-lettuce-field-desert-southwest-1400.webp',
        duration: 'PT2M18S',
      }),
    ],
  },
  [ROUTES.AGRONOMIC_SERVICES.path]: {
    route: ROUTES.AGRONOMIC_SERVICES,
    schemas: [
      webPageJsonLd({
        path: ROUTES.AGRONOMIC_SERVICES.path,
        name: ROUTES.AGRONOMIC_SERVICES.title,
        description: ROUTES.AGRONOMIC_SERVICES.description,
        breadcrumbItems: [
          { name: 'Home', path: '/' },
          { name: 'Agronomic Services', path: '/agronomic-services' },
        ],
      }),
      breadcrumbListJsonLd(ROUTES.AGRONOMIC_SERVICES.path, [
        { name: 'Home', path: '/' },
        { name: 'Agronomic Services', path: '/agronomic-services' },
      ]),
      serviceJsonLd({
        path: ROUTES.AGRONOMIC_SERVICES.path,
        name: 'Agronomic Consulting Services',
        serviceType: 'Agronomic Consulting',
        description: ROUTES.AGRONOMIC_SERVICES.description,
        offerings: [
          'Soil & Plant Tissue Sampling, Testing & Interpretation',
          'Soil Fertility & Nutrient Management',
          'Routine In-Season Nutritional Monitoring',
          'Irrigation & Salinity Management',
          'Crop Production Consulting',
          'Crop Injury Diagnostics & Remediation',
          'Independent Product Evaluation & Technical Consulting',
        ],
      }),
      videoObjectJsonLd({
        path: ROUTES.AGRONOMIC_SERVICES.path,
        name: 'Agronomic Services — Moore Ag Logistics LLC',
        description:
          'Introduction to soil fertility, plant tissue testing, salinity management, and crop diagnostics across Desert Southwest commercial agriculture.',
        contentUrl: '/videos/Agronomic Services.mp4',
        thumbnailUrl: '/media/cantaloupe-field-rows-1400.webp',
        duration: 'PT1M1S',
      }),
    ],
  },
  [ROUTES.RESEARCH.path]: {
    route: ROUTES.RESEARCH,
    schemas: [
      webPageJsonLd({
        path: ROUTES.RESEARCH.path,
        name: ROUTES.RESEARCH.title,
        description: ROUTES.RESEARCH.description,
        breadcrumbItems: [
          { name: 'Home', path: '/' },
          { name: 'Research & Development', path: '/research' },
        ],
      }),
      breadcrumbListJsonLd(ROUTES.RESEARCH.path, [
        { name: 'Home', path: '/' },
        { name: 'Research & Development', path: '/research' },
      ]),
      serviceJsonLd({
        path: ROUTES.RESEARCH.path,
        name: 'Agricultural Research & Field Trials',
        serviceType: 'Agricultural Research & Development',
        description: ROUTES.RESEARCH.description,
        offerings: [
          'Trial Protocol Development & Experimental Design',
          'Replicated Field Plot Implementation & Monitoring',
          'Crop Variety & Product Efficacy Field Trials',
          'In-Season Data Collection & Yield Assessment',
          'Statistical Analysis & Technical Reporting',
        ],
      }),
      videoObjectJsonLd({
        path: ROUTES.RESEARCH.path,
        name: 'Agricultural Research & Development — Moore Ag Logistics LLC',
        description:
          'Overview of scientifically designed replicated field trials, plot monitoring, data collection, and technical reporting in Desert Southwest agriculture.',
        contentUrl: '/videos/Research & Development.mp4',
        thumbnailUrl: '/media/variety-trial-plots-overview-1400.webp',
        duration: 'PT54S',
      }),
    ],
  },
  [ROUTES.PHOTOGRAPHY.path]: {
    route: ROUTES.PHOTOGRAPHY,
    schemas: [
      webPageJsonLd({
        path: ROUTES.PHOTOGRAPHY.path,
        name: ROUTES.PHOTOGRAPHY.title,
        description: ROUTES.PHOTOGRAPHY.description,
        type: 'CollectionPage',
        breadcrumbItems: [
          { name: 'Home', path: '/' },
          { name: 'Photography', path: '/photography' },
        ],
      }),
      breadcrumbListJsonLd(ROUTES.PHOTOGRAPHY.path, [
        { name: 'Home', path: '/' },
        { name: 'Photography', path: '/photography' },
      ]),
      imageGalleryJsonLd({
        path: ROUTES.PHOTOGRAPHY.path,
        name: 'Moore Ag Logistics LLC — Desert Southwest Field Photography',
        description: ROUTES.PHOTOGRAPHY.description,
        images: PORTFOLIO_IMAGES,
      }),
    ],
  },
  [ROUTES.ABOUT.path]: {
    route: ROUTES.ABOUT,
    schemas: [
      webPageJsonLd({
        path: ROUTES.ABOUT.path,
        name: ROUTES.ABOUT.title,
        description: ROUTES.ABOUT.description,
        type: 'AboutPage',
        breadcrumbItems: [
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ],
      }),
      breadcrumbListJsonLd(ROUTES.ABOUT.path, [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
      ]),
    ],
  },
  [ROUTES.CONTACT.path]: {
    route: ROUTES.CONTACT,
    schemas: [
      webPageJsonLd({
        path: ROUTES.CONTACT.path,
        name: ROUTES.CONTACT.title,
        description: ROUTES.CONTACT.description,
        type: 'ContactPage',
        breadcrumbItems: [
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ],
      }),
      breadcrumbListJsonLd(ROUTES.CONTACT.path, [
        { name: 'Home', path: '/' },
        { name: 'Contact', path: '/contact' },
      ]),
    ],
  },
  [ROUTES.PRIVACY_POLICY.path]: {
    route: ROUTES.PRIVACY_POLICY,
    schemas: [],
  },
  [ROUTES.TERMS_OF_USE.path]: {
    route: ROUTES.TERMS_OF_USE,
    schemas: [],
  },
  [ROUTES.NOT_FOUND.path]: {
    route: ROUTES.NOT_FOUND,
    schemas: [],
  },
}
