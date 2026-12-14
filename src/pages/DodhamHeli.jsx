import Style from '../components/Style.jsx';
import Header from '../components/Header.jsx';
import SacredDhams from '../sections/dodham-heli/SacredDhams.jsx';
import DestinationRoute from '../sections/shared/DestinationRoute.jsx';
import DepartureSection from '../sections/shared/DepartureSection.jsx';
import JourneySection from '../sections/dodham-heli/JourneySection.jsx';
import YatraRules from '../sections/dodham-heli/YatraRules.jsx';
import Footer from '../components/Footer.jsx';
import baseCss from '../styles/shared/base.css?raw';
import sacredDhams2Css from '../styles/shared/sacred-dhams2.css?raw';
import destinationRouteCss from '../styles/shared/destination-route.css?raw';
import departureSectionCss from '../styles/shared/departure-section.css?raw';
import journeySectionCss from '../styles/shared/journey-section.css?raw';
import yatraRulesCss from '../styles/shared/yatra-rules.css?raw';
import cdFooterCss from '../styles/shared/cd-footer.css?raw';

/* Page: dodham_heli.html */
export default function DodhamHeliPage() {
  return (
    <>
      <title>ChardhamRT Tourist Service</title>
      <Style css={baseCss} />
      <Header />
      <SacredDhams />
      <Style css={sacredDhams2Css} />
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
