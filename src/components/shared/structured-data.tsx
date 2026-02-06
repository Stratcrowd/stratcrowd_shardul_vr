export function StructuredData() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'StratCrowd',
    url: 'https://stratcrowd.com',
    logo: 'https://stratcrowd.com/logo.png',
    description: 'StratCrowd is a leading digital marketing agency in Pune, specializing in Performance Marketing, SEO, Social Media Marketing, Website Design, and more.',
    foundingDate: '2020',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Pune',
      addressLocality: 'Pune',
      addressRegion: 'Maharashtra',
      postalCode: '411001',
      addressCountry: 'IN'
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+91-98765-43210',
      contactType: 'customer service',
      email: 'hello@stratcrowd.com'
    },
    sameAs: [
      'https://www.facebook.com/stratcrowd',
      'https://www.instagram.com/stratcrowd',
      'https://www.linkedin.com/company/stratcrowd',
      'https://www.twitter.com/stratcrowd'
    ]
  }

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'StratCrowd - Digital Marketing Agency',
    image: 'https://stratcrowd.com/office.jpg',
    priceRange: '₹₹₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Pune',
      addressLocality: 'Pune',
      addressRegion: 'Maharashtra',
      postalCode: '411001',
      addressCountry: 'IN'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 18.5204,
      longitude: 73.8567
    },
    url: 'https://stratcrowd.com',
    telephone: '+91-98765-43210',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00'
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '10:00',
        closes: '16:00'
      }
    ],
    areaServed: {
      '@type': 'GeoCircle',
      geoMidpoint: {
        '@type': 'GeoCoordinates',
        latitude: 18.5204,
        longitude: 73.8567
      },
      geoRadius: '50000'
    }
  }

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'StratCrowd',
    url: 'https://stratcrowd.com',
    description: 'Digital Marketing Agency in Pune - Performance Marketing, SEO, Social Media Marketing, Website Design',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://stratcrowd.com/search?q={search_term_string}',
      'query-input': 'required name=search_term_string'
    }
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  )
}
