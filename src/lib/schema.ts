const BASE_URL = 'https://fekr-alkhaleej.com';

interface ServiceSchemaInput {
  name: string;
  description: string;
  slug: string;
  areaServed: string[];
}

/** Build a valid Schema.org Service JSON-LD object for a service detail page. */
export function buildServiceSchema({
  name,
  description,
  slug,
  areaServed,
}: ServiceSchemaInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    provider: {
      '@type': 'LocalBusiness',
      name: 'فخر الخليج للمقاولات العامة',
      telephone: '+966552219925',
      url: BASE_URL,
    },
    areaServed,
    url: `${BASE_URL}/khadamat/${slug}`,
  };
}
