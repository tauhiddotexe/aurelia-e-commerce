export const SITE_NAME = 'Aurelia Atelier';
export const SITE_DESCRIPTION = 'Heirloom-quality mid-century modern and contemporary artisan furniture.';
export const SITE_URL = 'https://aurelia-atelier.vercel.app';

export const NAV_ITEMS = [
  {label: 'Collections', href: '/collections'},
  {label: 'Journal', href: '/journal'},
  {label: 'About', href: '/about'},
  {label: 'Trade', href: '/trade'},
] as const;

export const FOOTER_LINKS = {
  shop: [
    {label: 'All Collections', href: '/collections'},
    {label: 'New Arrivals', href: '/collections/new-arrivals'},
    {label: 'Seating', href: '/collections/seating'},
    {label: 'Tables', href: '/collections/tables'},
    {label: 'Lighting', href: '/collections/lighting'},
  ],
  about: [
    {label: 'Our Story', href: '/about'},
    {label: 'Journal', href: '/journal'},
    {label: 'Sustainability', href: '/sustainability'},
    {label: 'Press', href: '/press'},
  ],
  support: [
    {label: 'Contact', href: '/contact'},
    {label: 'Shipping & Returns', href: '/shipping'},
    {label: 'Care Guide', href: '/care'},
    {label: 'Trade Program', href: '/trade'},
  ],
  legal: [
    {label: 'Privacy Policy', href: '/privacy'},
    {label: 'Terms of Service', href: '/terms'},
  ],
} as const;

export const Z_INDEX = {
  base: 0,
  dropdown: 10,
  sticky: 20,
  overlay: 30,
  modal: 40,
  toast: 50,
  tooltip: 60,
} as const;
