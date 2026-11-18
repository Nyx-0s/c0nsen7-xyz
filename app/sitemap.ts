import type { MetadataRoute } from 'next';

const CANONICAL_ORIGIN = 'https://nyx.runs-on.dev';

/* The portfolio is a single prerendered route; there is nothing else to list. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${CANONICAL_ORIGIN}/`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
