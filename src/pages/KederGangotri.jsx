// @manual — page with booking popup + gallery lightbox state
import { useState } from 'react';
import { PageActionsProvider } from '../context/PageActions.jsx';
import { useModal, matchOption } from '../hooks/useModal.js';
import { PACKAGE_OPTIONS, popupTitleFor } from '../sections/keder-gangotri/BookingPopup.jsx';
import Style from '../components/Style.jsx';
import Header from '../components/Header.jsx';
import YpSoft from '../sections/keder-gangotri/YpSoft.jsx';
import GangotriPackages from '../sections/keder-gangotri/GangotriPackages.jsx';
import AboutYatra from '../sections/keder-gangotri/AboutYatra.jsx';
import YatraItinerary from '../sections/keder-gangotri/YatraItinerary.jsx';
import YatraGallery from '../sections/keder-gangotri/YatraGallery.jsx';
import WhyChooseUs from '../sections/keder-gangotri/WhyChooseUs.jsx';
import YatraEnquiry from '../sections/keder-gangotri/YatraEnquiry.jsx';
import BookingPopup from '../sections/keder-gangotri/BookingPopup.jsx';
import YpLightbox from '../sections/keder-gangotri/YpLightbox.jsx';
import Footer from '../components/Footer.jsx';
import base2Css from '../styles/shared/base2.css?raw';
import yatraPageCss from '../styles/keder-gangotri/yatra-page.css?raw';
import cdFooterCss from '../styles/shared/cd-footer.css?raw';

/* Page: keder_gangotri.html */
export default function KederGangotriPage() {
  const booking = useModal({ lock: 'overflow' });
  const gallery = useModal({ lock: 'overflow', restoreFocus: false });
  const [selectedPackage, setSelectedPackage] = useState('');
  const [popupTitle, setPopupTitle] = useState('Book Your Yatra');
  const [galleryImage, setGalleryImage] = useState(null);

  const actions = {
    openBooking(event, packageName) {
      event.preventDefault();
      setSelectedPackage(matchOption(PACKAGE_OPTIONS, packageName, { exact: true }));
      setPopupTitle(popupTitleFor(packageName));
      booking.open();
    },
    openGallery(src, alt) {
      setGalleryImage({ src, alt });
      gallery.open();
    },
  };

  return (
    <PageActionsProvider value={actions}>
      <title>Kedernath Gangotri Yatra Packages</title>
      <Style css={base2Css} />
      <Header nav="yatra" />
      <Style css={yatraPageCss} />
      <div className="yatra-page">
        <YpSoft />
        <GangotriPackages />
        <AboutYatra />
        <YatraItinerary />
        <YatraGallery />
        <WhyChooseUs />
        <YatraEnquiry />
        <BookingPopup
          isOpen={booking.isOpen}
          onClose={booking.close}
          title={popupTitle}
          selectedPackage={selectedPackage}
          onPackageChange={setSelectedPackage}
        />
        <YpLightbox image={gallery.isOpen ? galleryImage : null} onClose={gallery.close} />
      </div>
      <Footer mantra="chardham" />
      <Style css={cdFooterCss} />
    </PageActionsProvider>
  );
}
