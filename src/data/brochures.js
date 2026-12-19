/*
 * All trip itineraries shown in the "Download Brochure" modal.
 * If you add real PDF files in public/brochures/, set `pdf: '/brochures/<file>.pdf'`
 * on that package and the Download button will download the PDF directly.
 * Without a PDF file yet, it opens the package page with print/Save-as-PDF support.
 */
export const BROCHURE_CATEGORIES = [
  {
    category: 'Char Dham & Do Dham',
    items: [
      { label: 'Char Dham Package (English)', to: '/chardham_english.html', duration: '9 Nights / 10 Days', pdf: '' },
      { label: 'Char Dham Package (Hindi)', to: '/chardham.html', duration: '9 Nights / 10 Days', pdf: '' },
      { label: 'Char Dham Package (Gujarati)', to: '/gujrati.html', duration: '9 Nights / 10 Days', pdf: '' },
      { label: 'Char Dham Package (10 Days)', to: '/chardham_10days.html', duration: '10 Days', pdf: '' },
      { label: 'Complete Char Dham Yatra', to: '/complete_chardham.html', duration: 'Full Circuit', pdf: '' },
      { label: 'Char Dham Family Yatra', to: '/family_yartra.html', duration: 'Family Package', pdf: '' },
      { label: 'Do Dham (Kedarnath & Badrinath)', to: '/keder_badri.html', duration: 'Do Dham', pdf: '' },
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
      { label: 'Nepal Tour Package', to: '/nepal.html', duration: 'International', pdf: '' },
      { label: 'South India Tour Package', to: '/south.html', duration: 'South India', pdf: '' },
    ],
  },
];
