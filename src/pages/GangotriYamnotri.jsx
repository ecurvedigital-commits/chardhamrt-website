import Style from '../components/Style.jsx';
import Header from '../components/Header.jsx';
import SacredDhams from '../sections/gangotri-yamnotri/SacredDhams.jsx';
import DestinationRoute from '../sections/gangotri-yamnotri/DestinationRoute.jsx';
import JourneySection from '../sections/gangotri-yamnotri/JourneySection.jsx';
import YatraRules from '../sections/gangotri-yamnotri/YatraRules.jsx';
import Footer from '../components/Footer.jsx';
import baseCss from '../styles/shared/base.css?raw';
import sacredDhamsCss from '../styles/shared/sacred-dhams.css?raw';
import destinationRouteCss from '../styles/shared/destination-route.css?raw';
import departureSectionCss from '../styles/shared/departure-section.css?raw';
import journeySectionCss from '../styles/shared/journey-section.css?raw';
import yatraRulesCss from '../styles/shared/yatra-rules.css?raw';
import cdFooterCss from '../styles/shared/cd-footer.css?raw';

/* Page: gangotri_yamnotri.html */
export default function GangotriYamnotriPage() {
  return (
    <>
      <title>Gangotri Yamnotri Yatra Packages</title>
      <Style css={baseCss} />
      <Header />
      <SacredDhams />
      <Style css={sacredDhamsCss} />
      <DestinationRoute />
      <Style css={destinationRouteCss} />
      <Style css={departureSectionCss} />
      <JourneySection />
      <Style css={journeySectionCss} />
      <YatraRules />
      <Style css={yatraRulesCss} />
      <Footer />
      <Style css={cdFooterCss} />
    </>
  );
}
