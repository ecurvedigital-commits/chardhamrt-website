// @manual — page with booking popup + gallery lightbox state
import { useState } from 'react';
import { PageActionsProvider } from '../context/PageActions.jsx';
import { useModal, matchOption } from '../hooks/useModal.js';
import { PACKAGE_OPTIONS, DEFAULT_PACKAGE } from '../sections/complete-chardham/CdBookingModal.jsx';
import Style from '../components/Style.jsx';
import Header from '../components/Header.jsx';
import CdDhamsSection from '../sections/complete-chardham/CdDhamsSection.jsx';
import CdPackagesSection from '../sections/complete-chardham/CdPackagesSection.jsx';
import CdItinerary from '../sections/complete-chardham/CdItinerary.jsx';
import CdSeasonSection from '../sections/complete-chardham/CdSeasonSection.jsx';
import CdGallerySection from '../sections/complete-chardham/CdGallerySection.jsx';
import CdFaqSection from '../sections/complete-chardham/CdFaqSection.jsx';
import CdBookingModal from '../sections/complete-chardham/CdBookingModal.jsx';
import CdLightbox from '../sections/complete-chardham/CdLightbox.jsx';
import Footer from '../components/Footer.jsx';
import base2Css from '../styles/shared/base2.css?raw';
import cdPageCss from '../styles/complete-chardham/cd-page.css?raw';
import cdFooterCss from '../styles/shared/cd-footer.css?raw';

/* Page: complete_chardham.html */
export default function CompleteChardhamPage() {
  const booking = useModal({ lock: 'class', restoreFocus: false });
  const gallery = useModal({ lock: 'class', restoreFocus: false });
  const [selectedPackage, setSelectedPackage] = useState('');
  const [galleryImage, setGalleryImage] = useState(null);

  const actions = {
    openBooking(event, packageName) {
      event.preventDefault();
      // without a package name the current choice is kept
      if (packageName) setSelectedPackage(matchOption(PACKAGE_OPTIONS, packageName, { fallback: DEFAULT_PACKAGE }));
      booking.open();
    },
    openGallery(src, alt) {
      setGalleryImage({ src, alt });
      gallery.open();
    },
  };

  return (
    <PageActionsProvider value={actions}>
      <title>Complete Chardham Yatra</title>
      <Style css={base2Css} />
      <Header nav="yatra" />
      <Style css={cdPageCss} />
      <main className="cd-page">
        <CdDhamsSection />
        <CdPackagesSection />
        <CdItinerary />
        <CdSeasonSection />
        <CdGallerySection />
        <CdFaqSection />
        <CdBookingModal
          isOpen={booking.isOpen}
          onClose={booking.close}
          selectedPackage={selectedPackage}
          onPackageChange={setSelectedPackage}
        />
        <CdLightbox image={gallery.isOpen ? galleryImage : null} onClose={gallery.close} />
      </main>
      <Footer mantra="chardham" />
      <Style css={cdFooterCss} />
    </PageActionsProvider>
  );
}
