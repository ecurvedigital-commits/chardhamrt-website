// @manual — page with booking popup state
import { useState } from 'react';
import { PageActionsProvider } from '../context/PageActions.jsx';
import { useModal, matchOption } from '../hooks/useModal.js';
import { PACKAGE_OPTIONS, DEFAULT_PACKAGE } from '../sections/shared/BookingModal.jsx';
import Style from '../components/Style.jsx';
import Header from '../components/Header.jsx';
import Hero from '../sections/yamunotri/Hero.jsx';
import Packages from '../sections/yamunotri/Packages.jsx';
import Why from '../sections/yamunotri/Why.jsx';
import SectionSection from '../sections/yamunotri/SectionSection.jsx';
import BookingModal from '../sections/shared/BookingModal.jsx';
import Footer from '../components/Footer.jsx';
import base2Css from '../styles/shared/base2.css?raw';
import formFieldCss from '../styles/shared/form-field.css?raw';
import cdFooterCss from '../styles/shared/cd-footer.css?raw';

/* Page: yamunotri.html */
export default function YamunotriPage() {
  const booking = useModal({ lock: 'class' });
  const [selectedPackage, setSelectedPackage] = useState('');
  const [status, setStatus] = useState({ text: '', show: false });

  const actions = {
    openBooking(event, packageName) {
      setSelectedPackage(matchOption(PACKAGE_OPTIONS, packageName || DEFAULT_PACKAGE, { fallback: DEFAULT_PACKAGE }));
      setStatus((current) => ({ ...current, show: false }));
      booking.open();
    },
  };

  return (
    <PageActionsProvider value={actions}>
      <title>Yamnotri Yatra Packages</title>
      <Style css={base2Css} />
      <Header nav="yatra" />
      <Style css={formFieldCss} />
      <main>
        <Hero />
        <Packages />
        <Why />
        <SectionSection />
      </main>
      <BookingModal
        isOpen={booking.isOpen}
        onClose={booking.close}
        selectedPackage={selectedPackage}
        onPackageChange={setSelectedPackage}
        status={status}
        onStatus={setStatus}
      />
      <Footer mantra="yamuna" />
      <Style css={cdFooterCss} />
    </PageActionsProvider>
  );
}
