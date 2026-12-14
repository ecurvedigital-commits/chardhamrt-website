import Style from '../components/Style.jsx';
import Header from '../components/Header.jsx';
import Hero from '../sections/home/Hero.jsx';
import PromoSection from '../sections/home/PromoSection.jsx';
import ChardhamSection from '../sections/home/ChardhamSection.jsx';
import ChardhamPackageSection from '../sections/home/ChardhamPackageSection.jsx';
import PremiumTravelCta from '../sections/shared/PremiumTravelCta.jsx';
import ChardhamStory from '../sections/shared/ChardhamStory.jsx';
import AssociatedLogoSection from '../sections/shared/AssociatedLogoSection.jsx';
import PartnersSection from '../sections/shared/PartnersSection.jsx';
import ChardhamFaqSection from '../sections/shared/ChardhamFaqSection.jsx';
import PremiumReviews from '../sections/shared/PremiumReviews.jsx';
import Footer from '../components/Footer.jsx';
import EnquiryPopup from '../sections/home/EnquiryPopup.jsx';
import FloatingContact from '../sections/home/FloatingContact.jsx';
import baseCss from '../styles/shared/base.css?raw';
import cdHeroCss from '../styles/home/cd-hero.css?raw';
import promoSectionCss from '../styles/home/promo-section.css?raw';
import chardhamSectionCss from '../styles/home/chardham-section.css?raw';
import chardhamPackageSectionCss from '../styles/shared/chardham-package-section.css?raw';
import premiumTravelCtaCss from '../styles/shared/premium-travel-cta.css?raw';
import chardhamStoryCss from '../styles/shared/chardham-story.css?raw';
import associatedLogoSectionCss from '../styles/shared/associated-logo-section.css?raw';
import partnersSectionCss from '../styles/shared/partners-section.css?raw';
import chardhamFaqSectionCss from '../styles/shared/chardham-faq-section.css?raw';
import premiumReviewsCss from '../styles/shared/premium-reviews.css?raw';
import cdFooter2Css from '../styles/shared/cd-footer2.css?raw';
import footerCss from '../styles/home/footer.css?raw';
import floatingContactCss from '../styles/home/floating-contact.css?raw';

/* Page: index.html */
export default function HomePage() {
  return (
    <>
      <title>ChardhamRT Tourist Service</title>
      <Style css={baseCss} />
      <Header />
      <Hero />
      <Style css={cdHeroCss} />
      <PromoSection />
      <Style css={promoSectionCss} />
      <ChardhamSection />
      <Style css={chardhamSectionCss} />
      <ChardhamPackageSection />
      <Style css={chardhamPackageSectionCss} />
      <PremiumTravelCta />
      <Style css={premiumTravelCtaCss} />
      <ChardhamStory />
      <Style css={chardhamStoryCss} />
      <AssociatedLogoSection />
      <Style css={associatedLogoSectionCss} />
      <PartnersSection />
      <Style css={partnersSectionCss} />
      <Style css={chardhamFaqSectionCss} />
      <ChardhamFaqSection />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link href={"https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@600;700;800&display=swap"} rel="stylesheet" />
      <PremiumReviews />
      <Style css={premiumReviewsCss} />
      <Footer mantra="chardham" familyLabel="Family" />
      <Style css={cdFooter2Css} />
      <Style css={footerCss} />
      <EnquiryPopup />
      <FloatingContact />
      <Style css={floatingContactCss} />
    </>
  );
}
