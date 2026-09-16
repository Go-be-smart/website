// Site-wide constants. BOOK_DEMO_URL is only the no-JS fallback href on
// "Book a demo" buttons — with JS they open the DemoFormModal instead.
export const CONTACT_EMAIL = 'info@gobesmart.nl';
// Fill in as displayed, e.g. '+31 30 123 45 67'. Left empty, the phone line is not rendered.
export const CONTACT_PHONE = '+31 6 82 72 65 22';
export const BOOK_DEMO_URL = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Demo request')}`;
export const LINKEDIN_COMPANY_URL = 'https://www.linkedin.com/company/go-be-smart/';

export const TEAM_LINKEDIN = {
  keje: 'https://www.linkedin.com/in/keje-sinnige/',
  charlie: 'https://www.linkedin.com/in/charlie-zinken-04a3a286/',
  age: 'https://www.linkedin.com/in/agetjalma/',
} as const;

// Header/footer nav. Adding the blog later = one entry here + a route folder.
export const NAV_ITEMS: { key: string; path: string }[] = [
  { key: 'home', path: '/' },
  { key: 'product', path: '/product' },
  { key: 'about', path: '/about' },
  { key: 'contact', path: '/contact' },
];
