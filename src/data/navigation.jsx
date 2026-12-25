/*
 * Header navigation data, exactly as in the original pages.
 * `to`   = a page of this site (client-side route)
 * `href` = plain link, kept as in the original ("" reloads the page, "#" goes to top)
 */

const charDhamPackages = {
  label: 'CHAR DHAM PACKAGE',
  href: '#',
  title: 'Chardham Package',
  links: [
    { label: 'Char Dham Package(ENG)', to: '/chardham_english.html' },
    { label: 'Char Dham Package(HINDI)', to: '/chardham.html' },
    { label: 'Char Dham Package(GUJRATI)', to: '/gujrati.html' },
    { label: 'Char Dham Package(10 DAYS)', to: '/chardham_10days.html' },
    { label: 'Do Dham Package(Kedrnath & Badrinath)', to: '/keder_badri.html' },
    { label: 'Do Dham Package(Gangotri & Yamnotri)', to: '/gangotri_yamnotri.html' },
    { label: '1 Dham Package(Kedernath)', to: '/kedernath.html' },
    { label: '1 Dham Package(Badrinath)', to: '/badrinath.html' },
  ],
};

const aboutUs = { label: 'ABOUT US', to: '/about_us.html' };
const contactUs = { label: 'CONTACT US', to: '/contact_us.html' };
const reviews = { label: 'CLINT REVIEWS', to: '/review.html' };
const gallery = { label: 'GALLERY', to: '/gallery' };

export const NAVIGATION = {
  /* current navigation (home page and most package pages) */
  packages: {
    logoTo: '/',
    menu: [
      charDhamPackages,
      {
        label: 'HELICOPTER PACKAGES',
        href: '',
        title: 'Uttarakhand Tour',
        links: [
          { label: 'Chardham By Helicopter', to: '/chardham_heli.html' },
          { label: 'Do Dham By Helicopter', to: '/dodham_heli.html' },
        ],
      },
      {
        label: 'UTTRARAKHAND',
        href: '',
        title: 'Uttarakhand Tour',
        links: [
          { label: 'Nanital Jim Corbet', to: '/nanital_corbet.html' },
          { label: 'Nainital', to: '/nainital_7days.html' },
          { label: 'Aadi Kalesh', to: '/aadi_kelash.html' },
          { label: 'Mussoorie', to: '/mussorie.html' },
          { label: 'Tungnath Kartik Swami', to: '/tungnath.html' },
        ],
      },
      {
        label: 'DIVINE UP',
        href: '',
        title: 'Utter Pradesh Tour',
        links: [
          { label: 'Ayoudha', to: '/ayodhya.html' },
          { label: 'Mathura(Vrindavan)', href: '' },
          { label: 'Kashi(Varanshi)', to: '/varanshi.html' },
        ],
      },
      {
        label: 'INTERNATIONAL TOUR',
        href: '',
        title: 'International Tour',
        links: [
          { label: 'DUBAI', to: '/dubai.html' },
          { label: 'NEPAL', to: '/nepal.html' },
          { label: 'SOUTH INDIA', to: '/south.html' },
        ],
      },
      aboutUs,
      contactUs,
      reviews,
      gallery,
    ],
    mobile: [
      { label: 'CHAR DHAM YATRA', to: '/complete_chardham.html', arrow: '›' },
      { label: 'DO DHAM YATRA', to: '/keder_badri.html', arrow: '›' },
      { label: 'PRIVACY POLICY', to: '/privacy_policy.html', arrow: '›' },
      { label: 'CONTACT US', to: '/contact_us.html', arrow: '›' },
      { label: 'CLINT REVIEWS', to: '/review.html' },
      { label: 'GALLERY', to: '/gallery' },
    ],
  },

  /* older navigation (complete_chardham, family yatra, gangotri, yamunotri, ...) */
  yatra: {
    logoTo: '#',
    menu: [
      {
        label: 'CHAR DHAM YATRA',
        href: '#',
        title: 'Char Dham Yatra',
        links: [
          { label: 'Complete Char Dham', to: '/complete_chardham.html' },
          { label: 'Kedarnath Yatra', to: '/kedernath.html' },
          { label: 'Badrinath Yatra', to: '/badrinath.html' },
          { label: 'Gangotri Yatra', to: '/gangotri.html' },
          { label: 'Yamunotri Yatra', to: '/yamunotri.html' },
        ],
      },
      {
        label: 'DO DHAM',
        href: '',
        title: 'Do Dham Yatra',
        links: [
          { label: 'Kedarnath Badrinath', to: '/keder_badri.html' },
          { label: 'Kedarnath Gangotri', to: '/keder_gangotri.html' },
          { label: 'Gangotri Yamnotri', to: '/gangotri_yamnotri.html' },
        ],
      },
      { label: 'FAMILY YATRA', to: '/family_yartra.html' },
      aboutUs,
      { label: 'PRIVACY & POLICY', to: '/privacy_policy.html' },
      contactUs,
      reviews,
      gallery,
    ],
    mobile: [
      { label: 'CHAR DHAM YATRA', href: '#', arrow: '›' },
      { label: 'DO DHAM YATRA', href: '#', arrow: '›' },
      { label: 'HELICOPTER YATRA', href: '#', arrow: '›' },
      { label: 'YATRA SERVICES', href: '#', arrow: '›' },
      { label: 'SENIOR CITIZEN YATRA', href: '#' },
      { label: 'FAMILY YATRA', href: '#' },
      { label: 'YATRA GUIDE', href: '#', arrow: '›' },
      { label: 'YATRA OFFERS', href: '#', arrow: '›' },
      { label: 'MORE', href: '#', arrow: '›' },
    ],
  },
};

export const SEARCH_SUGGESTIONS = [
  'Kedarnath Yatra Packages',
  'Badrinath Yatra Packages',
  'Do Dham Yatra',
  'Char Dham Yatra Packages',
  'Char Dham Helicopter Yatra',
];

export const FEATURED_TOURS = [
  {
    title: 'Kedarnath',
    subtitle: 'Yatra Packages',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 3L4 12h3v8h10v-8h3z" /> <path d="M9 20v-5h6v5" />
      </svg>
    ),
  },
  {
    title: 'Badrinath',
    subtitle: 'Spiritual Yatra',
    badge: 'popular',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="8" /> <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    title: 'Do Dham',
    subtitle: 'Family Yatra',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="9" cy="8" r="3" /> <circle cx="17" cy="9" r="2.5" />{' '}
        <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" /> <path d="M14 15c3.2-.5 6 1.8 6 5" />
      </svg>
    ),
  },
  {
    title: 'Helicopter Yatra',
    subtitle: 'Premium Darshan',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M3 14h13" /> <path d="M7 14l2-5h5l3 5" /> <path d="M5 18h14" />{' '}
        <path d="M12 9V6" /> <path d="M9 6h6" />
      </svg>
    ),
  },
];
