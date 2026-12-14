import Style from '../components/Style.jsx';
import Header from '../components/Header.jsx';
import ContactOptions from '../sections/contact-us/ContactOptions.jsx';
import OfficeSection from '../sections/contact-us/OfficeSection.jsx';
import FaqSection from '../sections/contact-us/FaqSection.jsx';
import ClosingBanner from '../sections/contact-us/ClosingBanner.jsx';
import Footer from '../components/Footer.jsx';
import baseCss from '../styles/shared/base.css?raw';
import contactOptionsCss from '../styles/contact-us/contact-options.css?raw';
import cdFooterCss from '../styles/shared/cd-footer.css?raw';

/* Page: contact_us.html */
export default function ContactUsPage() {
  return (
    <>
      <title>Chardham Contact Us</title>
      <Style css={baseCss} />
      <Header />
      <Style css={contactOptionsCss} />
      <ContactOptions />
      <OfficeSection />
      <FaqSection />
      <ClosingBanner />
      <Footer mantra="chardham" />
      <Style css={cdFooterCss} />
    </>
  );
}
