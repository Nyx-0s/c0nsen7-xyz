/* Contact channels. The domain is live; add a direct email here
   (e.g. signal@your-domain) when verified and it appears as a
   primary channel automatically. */

export interface ContactChannel {
  id: string;
  label: string;
  href: string;
  external: boolean;
}

export const CONTACT: ContactChannel[] = [
  {
    id: 'domain',
    label: 'nyx.runs-on.dev',
    href: 'https://nyx.runs-on.dev',
    external: true,
  },
  // {
  //   id: 'email',
  //   label: 'Direct signal',
  //   href: 'mailto:you@c0nsen7.xyz',
  //   external: false,
  // },
];
