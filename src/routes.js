import { lazy } from 'react';

/*
 * Clean URL slugs for the whole website.
 * `legacyPath` keeps old `.html` URLs working via automatic redirects in App.jsx.
 */
export const routes = [
  { path: '/aadi-kailash', legacyPath: '/aadi_kelash.html', title: 'Aadi Kailash Package', Component: lazy(() => import('./pages/AadiKelash.jsx')) },
  { path: '/about-us', legacyPath: '/about_us.html', title: 'About Us', Component: lazy(() => import('./pages/AboutUs.jsx')) },
  { path: '/ayodhya', legacyPath: '/ayodhya.html', title: 'Ayodhya Dham Yatra Packages', Component: lazy(() => import('./pages/Ayodhya.jsx')) },
  { path: '/badrinath', legacyPath: '/badrinath.html', title: 'Badrinath Yatra Packages', Component: lazy(() => import('./pages/Badrinath.jsx')) },
  { path: '/chardham-hindi', legacyPath: '/chardham.html', title: 'Char Dham Yatra (Hindi)', Component: lazy(() => import('./pages/Chardham.jsx')) },
  { path: '/chardham-10-days', legacyPath: '/chardham_10days.html', title: 'Char Dham Yatra 10 Days', Component: lazy(() => import('./pages/Chardham10days.jsx')) },
  { path: '/chardham-english', legacyPath: '/chardham_english.html', title: 'Char Dham Yatra (English)', Component: lazy(() => import('./pages/ChardhamEnglish.jsx')) },
  { path: '/chardham-helicopter', legacyPath: '/chardham_heli.html', title: 'Char Dham Helicopter Packages', Component: lazy(() => import('./pages/ChardhamHeli.jsx')) },
  { path: '/complete-chardham', legacyPath: '/complete_chardham.html', title: 'Complete Char Dham Yatra', Component: lazy(() => import('./pages/CompleteChardham.jsx')) },
  { path: '/contact-us', legacyPath: '/contact_us.html', title: 'Contact Us', Component: lazy(() => import('./pages/ContactUs.jsx')) },
  { path: '/dodham-helicopter', legacyPath: '/dodham_heli.html', title: 'Do Dham Helicopter Packages', Component: lazy(() => import('./pages/DodhamHeli.jsx')) },
  { path: '/dubai', legacyPath: '/dubai.html', title: 'Dubai Tour Packages', Component: lazy(() => import('./pages/Dubai.jsx')) },
  { path: '/family-yatra', legacyPath: '/family_yartra.html', title: 'Char Dham Family Packages', Component: lazy(() => import('./pages/FamilyYartra.jsx')) },
  { path: '/gallery', legacyPath: '/gallery.html', title: 'Gallery', Component: lazy(() => import('./pages/Gallery.jsx')) },
  { path: '/gangotri', legacyPath: '/gangotri.html', title: 'Gangotri Yatra Packages', Component: lazy(() => import('./pages/Gangotri.jsx')) },
  { path: '/gangotri-yamunotri', legacyPath: '/gangotri_yamnotri.html', title: 'Gangotri Yamunotri Yatra', Component: lazy(() => import('./pages/GangotriYamnotri.jsx')) },
  { path: '/chardham-gujarati', legacyPath: '/gujrati.html', title: 'Char Dham Yatra (Gujarati)', Component: lazy(() => import('./pages/Gujrati.jsx')) },
  { path: '/', legacyPath: '/index.html', title: 'Home Page', Component: lazy(() => import('./pages/Home.jsx')) },
  { path: '/kedarnath-badrinath', legacyPath: '/keder_badri.html', title: 'Kedarnath Badrinath Yatra', Component: lazy(() => import('./pages/KederBadri.jsx')) },
  { path: '/kedarnath-gangotri', legacyPath: '/keder_gangotri.html', title: 'Kedarnath Gangotri Yatra', Component: lazy(() => import('./pages/KederGangotri.jsx')) },
  { path: '/kedarnath', legacyPath: '/kedernath.html', title: 'Kedarnath Yatra Package', Component: lazy(() => import('./pages/Kedernath.jsx')) },
  { path: '/mussoorie', legacyPath: '/mussorie.html', title: 'Mussoorie Packages', Component: lazy(() => import('./pages/Mussorie.jsx')) },
  { path: '/nainital-7-days', legacyPath: '/nainital_7days.html', title: 'Nainital 7 Days Packages', Component: lazy(() => import('./pages/Nainital7days.jsx')) },
  { path: '/nainital-corbett', legacyPath: '/nanital_corbet.html', title: 'Nainital Corbett Packages', Component: lazy(() => import('./pages/NanitalCorbet.jsx')) },
  { path: '/nepal', legacyPath: '/nepal.html', title: 'Nepal Tour Packages', Component: lazy(() => import('./pages/Nepal.jsx')) },
  { path: '/home-preview', legacyPath: '/noindex.html', title: 'Home Preview', Component: lazy(() => import('./pages/Noindex.jsx')) },
  { path: '/privacy-policy', legacyPath: '/privacy_policy.html', title: 'Privacy Policy', Component: lazy(() => import('./pages/PrivacyPolicy.jsx')) },
  { path: '/reviews', legacyPath: '/review.html', title: 'Traveller Reviews', Component: lazy(() => import('./pages/Review.jsx')) },
  { path: '/south-india', legacyPath: '/south.html', title: 'South India Tour Packages', Component: lazy(() => import('./pages/South.jsx')) },
  { path: '/test-package', legacyPath: '/test.html', title: 'Test Package', Component: lazy(() => import('./pages/TestPage.jsx')) },
  { path: '/tungnath', legacyPath: '/tungnath.html', title: 'Tungnath Kartik Swami Packages', Component: lazy(() => import('./pages/Tungnath.jsx')) },
  { path: '/varanasi', legacyPath: '/varanshi.html', title: 'Kashi (Varanasi) Yatra Packages', Component: lazy(() => import('./pages/Varanshi.jsx')) },
  { path: '/yamunotri', legacyPath: '/yamunotri.html', title: 'Yamunotri Yatra Packages', Component: lazy(() => import('./pages/Yamunotri.jsx')) },
];

const LEGACY_TO_CLEAN = new Map(
  routes.map((r) => [r.legacyPath.toLowerCase(), r.path])
);

export function toCleanPath(input) {
  if (!input || typeof input !== 'string') return input;
  if (input.startsWith('http://') || input.startsWith('https://') || input.startsWith('tel:') || input.startsWith('mailto:') || input.startsWith('#')) {
    return input;
  }
  const normalized = input.startsWith('/') ? input : `/${input}`;
  return LEGACY_TO_CLEAN.get(normalized.toLowerCase()) || normalized;
}
