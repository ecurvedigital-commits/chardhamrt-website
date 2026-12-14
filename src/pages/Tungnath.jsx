import Style from '../components/Style.jsx';
import Header from '../components/Header.jsx';
import SacredDhams from '../sections/tungnath/SacredDhams.jsx';
import DestinationRoute from '../sections/tungnath/DestinationRoute.jsx';
import DepartureSection from '../sections/shared/DepartureSection.jsx';
import JourneySection from '../sections/tungnath/JourneySection.jsx';
import YatraRules from '../sections/tungnath/YatraRules.jsx';
import Footer from '../components/Footer.jsx';
import baseCss from '../styles/shared/base.css?raw';
import sacredDhamsCss from '../styles/shared/sacred-dhams.css?raw';
import destinationRouteCss from '../styles/shared/destination-route.css?raw';
import departureSectionCss from '../styles/shared/departure-section.css?raw';
import journeySectionCss from '../styles/shared/journey-section.css?raw';
import yatraRulesCss from '../styles/shared/yatra-rules.css?raw';
import cdFooterCss from '../styles/shared/cd-footer.css?raw';

/* Page: tungnath.html */
export default function TungnathPage() {
  return (
    <>
      <title>Tungnath Kartik Swami Packages</title>
      <Style css={baseCss} />
      <Header />
      <SacredDhams />
      <Style css={sacredDhamsCss} />
      <DestinationRoute />
      <Style css={destinationRouteCss} />
      <DepartureSection />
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
