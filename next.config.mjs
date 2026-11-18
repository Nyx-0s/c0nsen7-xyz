/** @type {import('next').NextConfig} */

/* The legacy domain still serves this build for continuity, but nyx.runs-on.dev
   is the canonical host. robots.txt is per-origin, so the exclusion is applied
   per-host here: every response on c0nsen7.xyz carries X-Robots-Tag: noindex,
   while nyx.runs-on.dev is untouched. `has` entries are ANDed, so each host
   needs its own rule. */
const LEGACY_HOSTS = ['c0nsen7.xyz', 'www.c0nsen7.xyz'];

const nextConfig = {
  reactStrictMode: true,
  async headers() {
    return LEGACY_HOSTS.map((host) => ({
      source: '/:path*',
      has: [{ type: 'host', value: host }],
      headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
    }));
  },
};

export default nextConfig;
