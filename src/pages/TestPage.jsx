import Style from '../components/Style.jsx';
import Header from '../components/Header.jsx';
import SacredDhams from '../sections/shared/SacredDhams.jsx';
import DestinationRoute2 from '../sections/shared/DestinationRoute2.jsx';
import DepartureSection from '../sections/shared/DepartureSection.jsx';
import JourneySection from '../sections/shared/JourneySection.jsx';
import YatraRules from '../sections/shared/YatraRules.jsx';
import Footer from '../components/Footer.jsx';
import base2Css from '../styles/shared/base2.css?raw';
import sacredDhamsCss from '../styles/shared/sacred-dhams.css?raw';
import destinationRouteCss from '../styles/shared/destination-route.css?raw';
import departureSectionCss from '../styles/shared/departure-section.css?raw';
import journeySectionCss from '../styles/shared/journey-section.css?raw';
import yatraRulesCss from '../styles/shared/yatra-rules.css?raw';
import cdFooterCss from '../styles/shared/cd-footer.css?raw';

/* Page: test.html */
export default function TestPagePage() {
  return (
    <>
      <title>Kedernath Yatra Packeges</title>
      <Style css={base2Css} />
      <Header nav="yatra" />
      <SacredDhams />
      <Style css={sacredDhamsCss} />
      <DestinationRoute2 />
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
