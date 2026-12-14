// @manual — page with booking popup state
import { useState } from 'react';
import { PageActionsProvider } from '../context/PageActions.jsx';
import { useModal, matchOption } from '../hooks/useModal.js';
import { PACKAGE_OPTIONS } from '../sections/about-us/ChardhamBooking.jsx';
import Style from '../components/Style.jsx';
import Header from '../components/Header.jsx';
import Hero from '../sections/about-us/Hero.jsx';
import Highlights from '../sections/about-us/Highlights.jsx';
import AboutIntro from '../sections/about-us/AboutIntro.jsx';
import Purpose from '../sections/about-us/Purpose.jsx';
import Destinations from '../sections/about-us/Destinations.jsx';
import WhyUs from '../sections/about-us/WhyUs.jsx';
import FinalCta from '../sections/about-us/FinalCta.jsx';
import ChardhamBooking from '../sections/about-us/ChardhamBooking.jsx';
import Footer from '../components/Footer.jsx';
import baseCss from '../styles/shared/base.css?raw';
import chardhamAboutCss from '../styles/about-us/chardham-about.css?raw';
import cdFooterCss from '../styles/shared/cd-footer.css?raw';

/* Page: about_us.html */
export default function AboutUsPage() {
  const booking = useModal({ lock: 'overflow' });
  const [selectedPackage, setSelectedPackage] = useState('');

  const actions = {
    openBooking(event, packageName) {
      event.preventDefault();
      setSelectedPackage(matchOption(PACKAGE_OPTIONS, packageName));
      booking.open();
    },
  };

  return (
    <PageActionsProvider value={actions}>
      <title>Chardham About Us</title>
      <Style css={baseCss} />
      <Header />
      <Style css={chardhamAboutCss} />
      <main className="chardham-about">
        <Hero />
        <Highlights />
        <AboutIntro />
        <Purpose />
        <Destinations />
        <WhyUs />
        <FinalCta />
      </main>
      <ChardhamBooking
        isOpen={booking.isOpen}
        onClose={booking.close}
        selectedPackage={selectedPackage}
        onPackageChange={setSelectedPackage}
      />
      <Footer mantra="chardham" />
      <Style css={cdFooterCss} />
    </PageActionsProvider>
  );
}
