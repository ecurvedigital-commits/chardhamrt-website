import Style from '../components/Style.jsx';
import Header from '../components/Header.jsx';
import SacredDhams from '../sections/dubai/SacredDhams.jsx';
import DestinationRoute from '../sections/dubai/DestinationRoute.jsx';
import DepartureSection from '../sections/dubai/DepartureSection.jsx';
import JourneySection from '../sections/dubai/JourneySection.jsx';
import YatraRules4 from '../sections/shared/YatraRules4.jsx';
import Footer from '../components/Footer.jsx';
import baseCss from '../styles/shared/base.css?raw';
import sacredDhamsCss from '../styles/shared/sacred-dhams.css?raw';
import destinationRouteCss from '../styles/shared/destination-route.css?raw';
import departureSection2Css from '../styles/shared/departure-section2.css?raw';
import journeySectionCss from '../styles/shared/journey-section.css?raw';
import yatraRulesCss from '../styles/shared/yatra-rules.css?raw';
import cdFooterCss from '../styles/shared/cd-footer.css?raw';

/* Page: dubai.html */
export default function DubaiPage() {
  return (
    <>
      <title>Dubai Tour Packages</title>
      <Style css={baseCss} />
      <Header />
      <SacredDhams />
      <Style css={sacredDhamsCss} />
      <DestinationRoute />
      <Style css={destinationRouteCss} />
      <DepartureSection />
      <Style css={departureSection2Css} />
      <JourneySection />
      <Style css={journeySectionCss} />
      <YatraRules4 />
      <Style css={yatraRulesCss} />
      <Footer />
      <Style css={cdFooterCss} />
    </>
  );
}
