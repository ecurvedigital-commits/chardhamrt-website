import Style from '../components/Style.jsx';
import Header from '../components/Header.jsx';
import Hero from '../sections/noindex/Hero.jsx';
import PromoSection from '../sections/noindex/PromoSection.jsx';
import ChardhamSection from '../sections/noindex/ChardhamSection.jsx';
import ChardhamPackageSection from '../sections/noindex/ChardhamPackageSection.jsx';
import PremiumTravelCta from '../sections/shared/PremiumTravelCta.jsx';
import ChardhamStory from '../sections/shared/ChardhamStory.jsx';
import AssociatedLogoSection from '../sections/shared/AssociatedLogoSection.jsx';
import PartnersSection from '../sections/shared/PartnersSection.jsx';
import ChardhamFaqSection from '../sections/shared/ChardhamFaqSection.jsx';
import PremiumReviews from '../sections/shared/PremiumReviews.jsx';
import Footer from '../components/Footer.jsx';
import base2Css from '../styles/shared/base2.css?raw';
import cdHeroCss from '../styles/noindex/cd-hero.css?raw';
import promoSectionCss from '../styles/noindex/promo-section.css?raw';
import chardhamSectionCss from '../styles/noindex/chardham-section.css?raw';
import chardhamPackageSectionCss from '../styles/shared/chardham-package-section.css?raw';
import premiumTravelCtaCss from '../styles/shared/premium-travel-cta.css?raw';
import chardhamStoryCss from '../styles/shared/chardham-story.css?raw';
import associatedLogoSectionCss from '../styles/shared/associated-logo-section.css?raw';
import partnersSectionCss from '../styles/shared/partners-section.css?raw';
import chardhamFaqSectionCss from '../styles/shared/chardham-faq-section.css?raw';
import premiumReviewsCss from '../styles/shared/premium-reviews.css?raw';
import cdFooter2Css from '../styles/shared/cd-footer2.css?raw';

/* Page: noindex.html */
export default function NoindexPage() {
  return (
    <>
      <title>ChardhamRT Tourist Service</title>
      <Style css={base2Css} />
      <Header nav="yatra" />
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
      <Footer mantra="chardham" />
      <Style css={cdFooter2Css} />
    </>
  );
}
