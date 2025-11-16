import type { Property, SeoMeta } from '~/types'

/**
 * Generate SEO meta tags for property pages
 */
export function generatePropertySeo(property: Property, baseUrl: string): SeoMeta {
  const title = `${property.title} - ${property.city}, ${property.country} | Dhitrips`
  const description =
    property.description.length > 160
      ? `${property.description.substring(0, 157)}...`
      : property.description

  const image = property.images.find((img) => img.is_primary)?.url || property.images[0]?.url
  const url = `${baseUrl}/properties/${property.slug}`

  return {
    title,
    description,
    image,
    url,
    type: 'website',
  }
}

/**
 * Generate JSON-LD structured data for property
 */
export function generatePropertyJsonLd(property: Property, baseUrl: string) {
  const image = property.images.find((img) => img.is_primary)?.url || property.images[0]?.url

  return {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    name: property.title,
    description: property.description,
    image: image,
    address: {
      '@type': 'PostalAddress',
      streetAddress: property.address,
      addressLocality: property.city,
      addressRegion: property.state,
      postalCode: property.postal_code,
      addressCountry: property.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: property.latitude,
      longitude: property.longitude,
    },
    aggregateRating: property.rating_avg
      ? {
          '@type': 'AggregateRating',
          ratingValue: property.rating_avg,
          reviewCount: property.rating_count || 0,
          bestRating: 5,
          worstRating: 1,
        }
      : undefined,
    priceRange: `${property.currency} ${property.base_price}+`,
    url: `${baseUrl}/properties/${property.slug}`,
    numberOfRooms: property.bedrooms,
    amenityFeature: property.amenities?.map((amenity) => ({
      '@type': 'LocationFeatureSpecification',
      name: amenity.name,
    })),
  }
}

/**
 * Generate breadcrumb JSON-LD
 */
export function generateBreadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

/**
 * Generate search results JSON-LD
 */
export function generateSearchResultsJsonLd(
  query: string,
  resultsCount: number,
  baseUrl: string
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SearchResultsPage',
    name: `Search results for "${query}"`,
    numberOfItems: resultsCount,
    url: `${baseUrl}/search?q=${encodeURIComponent(query)}`,
  }
}

/**
 * Generate organization JSON-LD
 */
export function generateOrganizationJsonLd(baseUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Dhitrips',
    url: baseUrl,
    logo: `${baseUrl}/logo.png`,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+1-555-123-4567',
      contactType: 'Customer Service',
      availableLanguage: ['English', 'Spanish', 'French'],
    },
    sameAs: [
      'https://www.facebook.com/dhitrips',
      'https://www.twitter.com/dhitrips',
      'https://www.instagram.com/dhitrips',
    ],
  }
}

/**
 * Generate meta tags array for Nuxt
 */
export function generateMetaTags(seo: SeoMeta) {
  return [
    { hid: 'description', name: 'description', content: seo.description },
    { hid: 'og:title', property: 'og:title', content: seo.title },
    { hid: 'og:description', property: 'og:description', content: seo.description },
    { hid: 'og:type', property: 'og:type', content: seo.type || 'website' },
    ...(seo.url ? [{ hid: 'og:url', property: 'og:url', content: seo.url }] : []),
    ...(seo.image ? [{ hid: 'og:image', property: 'og:image', content: seo.image }] : []),
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'twitter:title', name: 'twitter:title', content: seo.title },
    { hid: 'twitter:description', name: 'twitter:description', content: seo.description },
    ...(seo.image ? [{ hid: 'twitter:image', name: 'twitter:image', content: seo.image }] : []),
  ]
}

/**
 * Generate canonical URL
 */
export function generateCanonicalUrl(path: string, baseUrl: string): string {
  return `${baseUrl}${path}`
}

/**
 * Clean URL for SEO (remove query params, trailing slash)
 */
export function cleanUrlForSeo(url: string): string {
  return url.split('?')[0].replace(/\/$/, '')
}
