import type { MetadataRoute } from 'next';

const CANONICAL_ORIGIN = 'https://nyx.runs-on.dev';

/* One route, one canonical origin. The legacy c0nsen7.xyz host serves the same
   build but is kept out of the index with an X-Robots-Tag header (robots.txt is
   per-origin and cannot name another host), while its pages still carry a
   canonical pointing here. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: `${CANONICAL_ORIGIN}/sitemap.xml`,
    host: CANONICAL_ORIGIN,
  };
}
