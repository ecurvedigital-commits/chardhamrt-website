/*
 * All trip itineraries shown in the "Download Brochure" modal.
 * When `pdf` is set to a file under public/brochures/, clicking Download PDF
 * immediately downloads that real PDF brochure on the live website.
 * Any PDF uploaded later via the CMS overrides this live.
 */
export const BROCHURE_CATEGORIES = [
  {
    category: 'Char Dham & Do Dham',
    items: [
      { label: 'Char Dham Package (English)', to: '/chardham_english.html', duration: '9 Nights / 10 Days', pdf: '/brochures/char-dham-yatra-9n-10d.pdf' },
      { label: 'Char Dham Package (Hindi)', to: '/chardham.html', duration: '9 Nights / 10 Days', pdf: '/brochures/char-dham-yatra-9n-10d.pdf' },
      { label: 'Char Dham Package (Gujarati)', to: '/gujrati.html', duration: '9 Nights / 10 Days', pdf: '/brochures/char-dham-yatra-9n-10d.pdf' },
      { label: 'Char Dham Package (10 Days)', to: '/chardham_10days.html', duration: '9 Nights / 10 Days', pdf: '/brochures/char-dham-yatra-9n-10d.pdf' },
      { label: 'Complete Char Dham Yatra', to: '/complete_chardham.html', duration: '11 Nights / 12 Days', pdf: '/brochures/char-dham-yatra-11n-12d.pdf' },
      { label: 'Char Dham Family Yatra', to: '/family_yartra.html', duration: '11 Nights / 12 Days', pdf: '/brochures/char-dham-yatra-11n-12d.pdf' },
      { label: 'Do Dham (Kedarnath & Badrinath) — 6 Days', to: '/keder_badri.html', duration: '5 Nights / 6 Days', pdf: '/brochures/do-dham-yatra-5n-6d.pdf' },
      { label: 'Do Dham (Kedarnath & Badrinath) — 8 Days', to: '/keder_badri.html', duration: '7 Nights / 8 Days', pdf: '/brochures/do-dham-yatra-7n-8d.pdf' },
      { label: 'Do Dham (Gangotri & Yamunotri)', to: '/gangotri_yamnotri.html', duration: 'Do Dham', pdf: '' },
      { label: 'Do Dham (Kedarnath & Gangotri)', to: '/keder_gangotri.html', duration: 'Do Dham', pdf: '' },
      { label: 'Kedarnath Yatra Package', to: '/kedernath.html', duration: 'Ek Dham', pdf: '' },
      { label: 'Badrinath Yatra Package', to: '/badrinath.html', duration: 'Ek Dham', pdf: '' },
      { label: 'Gangotri Yatra Package', to: '/gangotri.html', duration: 'Ek Dham', pdf: '' },
      { label: 'Yamunotri Yatra Package', to: '/yamunotri.html', duration: 'Ek Dham', pdf: '' },
    ],
  },
  {
    category: 'Helicopter Packages',
    items: [
      { label: 'Char Dham By Helicopter', to: '/chardham_heli.html', duration: 'Helicopter Tour', pdf: '' },
      { label: 'Do Dham By Helicopter', to: '/dodham_heli.html', duration: 'Helicopter Tour', pdf: '' },
    ],
  },
  {
    category: 'Uttarakhand Tours',
    items: [
      { label: 'Nainital & Jim Corbett', to: '/nanital_corbet.html', duration: 'Uttarakhand', pdf: '' },
      { label: 'Nainital 7 Days Package', to: '/nainital_7days.html', duration: '7 Days', pdf: '' },
      { label: 'Aadi Kailash Yatra', to: '/aadi_kelash.html', duration: 'Uttarakhand', pdf: '' },
      { label: 'Mussoorie Tour Package', to: '/mussorie.html', duration: 'Uttarakhand', pdf: '' },
      { label: 'Tungnath & Kartik Swami', to: '/tungnath.html', duration: 'Uttarakhand', pdf: '' },
    ],
  },
  {
    category: 'Divine UP Tours',
    items: [
      { label: 'Ayodhya Dham Yatra', to: '/ayodhya.html', duration: 'Uttar Pradesh', pdf: '' },
      { label: 'Kashi (Varanasi) Yatra', to: '/varanshi.html', duration: 'Uttar Pradesh', pdf: '' },
    ],
  },
  {
    category: 'International & South India',
    items: [
      { label: 'Dubai Tour Package', to: '/dubai.html', duration: 'International', pdf: '' },
      { label: 'Nepal Tour Package', to: '/nepal.html', duration: '9 Nights / 10 Days', pdf: '/brochures/nepal-tour-9n-10d.pdf' },
      { label: 'South India Tour Package', to: '/south.html', duration: 'South India', pdf: '' },
    ],
  },
];
