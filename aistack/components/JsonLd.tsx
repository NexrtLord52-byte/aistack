import type { Tool } from '@/lib/content'

export function ReviewSchema({ tool }: { tool: Tool }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Review',
    name: `${tool.name} Review 2026`,
    description: tool.description,
    datePublished: tool.publishedAt,
    dateModified: tool.updatedAt,
    author: {
      '@type': 'Person',
      name: 'Alex Chen',
      url: 'https://aistack.io/about',
    },
    publisher: {
      '@type': 'Organization',
      name: 'AIStack',
      url: 'https://aistack.io',
      logo: 'https://aistack.io/logo.png',
    },
    itemReviewed: {
      '@type': 'SoftwareApplication',
      name: tool.name,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      offers: {
        '@type': 'Offer',
        price: tool.price.replace(/[^0-9.]/g, '') || '0',
        priceCurrency: 'USD',
        url: tool.affiliateUrl,
      },
    },
    reviewRating: {
      '@type': 'Rating',
      ratingValue: tool.rating,
      bestRating: 5,
      worstRating: 1,
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export function WebsiteSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'AIStack',
    url: 'https://aistack.io',
    description: 'Independent AI tool reviews for creators and businesses.',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://aistack.io/tools?q={search_term_string}',
      'query-input': 'required name=search_term_string',
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
