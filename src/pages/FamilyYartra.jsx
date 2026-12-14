// @manual — page with booking popup + gallery lightbox state
import { useState } from 'react';
import { PageActionsProvider } from '../context/PageActions.jsx';
import { useModal, matchOption } from '../hooks/useModal.js';
import { useEscapeKey } from '../hooks/useEscapeKey.js';
import { PACKAGE_OPTIONS } from '../sections/family-yartra/FyPopup.jsx';
import Style from '../components/Style.jsx';
import Header from '../components/Header.jsx';
import FyHeroSection from '../sections/family-yartra/FyHeroSection.jsx';
import FyHighlightsWrap from '../sections/family-yartra/FyHighlightsWrap.jsx';
import FyPackagesSection from '../sections/family-yartra/FyPackagesSection.jsx';
import FyIntroSection from '../sections/family-yartra/FyIntroSection.jsx';
import FyOptionsSection from '../sections/family-yartra/FyOptionsSection.jsx';
import FyItinerarySection from '../sections/family-yartra/FyItinerarySection.jsx';
import FamilyGallery from '../sections/family-yartra/FamilyGallery.jsx';
import FyWhySection from '../sections/family-yartra/FyWhySection.jsx';
import FamilyEnquiry from '../sections/family-yartra/FamilyEnquiry.jsx';
import FyPopup from '../sections/family-yartra/FyPopup.jsx';
import FyLightbox from '../sections/family-yartra/FyLightbox.jsx';
import Footer from '../components/Footer.jsx';
import base2Css from '../styles/shared/base2.css?raw';
import familyYatraCss from '../styles/family-yartra/family-yatra.css?raw';
import cdFooterCss from '../styles/shared/cd-footer.css?raw';

/* Page: family_yartra.html */
export default function FamilyYartraPage() {
  const booking = useModal({ lock: 'overflow', escape: false });
  const gallery = useModal({ lock: 'overflow', restoreFocus: false, escape: false });
  const [selectedPackage, setSelectedPackage] = useState('');
  const [galleryImage, setGalleryImage] = useState(null);

  // Escape closes the photo first, then the booking popup
  useEscapeKey(() => {
    if (gallery.isOpen) gallery.close();
    else if (booking.isOpen) booking.close();
  });

  const actions = {
    openBooking(event, packageName) {
      event.preventDefault();
      setSelectedPackage(matchOption(PACKAGE_OPTIONS, packageName, { exact: true }));
      booking.open();
    },
    openGallery(src, alt) {
      setGalleryImage({ src, alt });
      gallery.open();
    },
  };

  return (
    <PageActionsProvider value={actions}>
      <title>Chardham Family Packages</title>
      <Style css={base2Css} />
      <Header nav="yatra" />
      <Style css={familyYatraCss} />
      <div className="family-yatra">
        <FyHeroSection />
        <FyHighlightsWrap />
        <FyPackagesSection />
        <FyIntroSection />
        <FyOptionsSection />
        <FyItinerarySection />
        <FamilyGallery />
        <FyWhySection />
        <FamilyEnquiry />
        <FyPopup
          isOpen={booking.isOpen}
          onClose={booking.close}
          selectedPackage={selectedPackage}
          onPackageChange={setSelectedPackage}
        />
        <FyLightbox image={gallery.isOpen ? galleryImage : null} onClose={gallery.close} />
      </div>
      <Footer mantra="chardham" />
      <Style css={cdFooterCss} />
    </PageActionsProvider>
  );
}
