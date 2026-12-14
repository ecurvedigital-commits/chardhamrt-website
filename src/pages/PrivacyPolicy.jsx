// @manual — page with reading-progress state
import { useRef } from 'react';
import { useReadingProgress } from '../hooks/useReadingProgress.js';
import Style from '../components/Style.jsx';
import Header from '../components/Header.jsx';
import CrProgressTrack from '../sections/privacy-policy/CrProgressTrack.jsx';
import CrHero from '../sections/privacy-policy/CrHero.jsx';
import CrTrustWrap from '../sections/privacy-policy/CrTrustWrap.jsx';
import CrIntro from '../sections/privacy-policy/CrIntro.jsx';
import CrPolicyArea from '../sections/privacy-policy/CrPolicyArea.jsx';
import Footer from '../components/Footer.jsx';
import base2Css from '../styles/shared/base2.css?raw';
import crPrivacyCss from '../styles/privacy-policy/cr-privacy.css?raw';
import cdFooterCss from '../styles/shared/cd-footer.css?raw';

/* Page: privacy_policy.html */
export default function PrivacyPolicyPage() {
  const rootRef = useRef(null);
  const { progress, currentId } = useReadingProgress(rootRef);

  return (
    <>
      <title>Chardham Privacy Policy</title>
      <Style css={base2Css} />
      <Header nav="yatra" />
      <Style css={crPrivacyCss} />
      <main className="cr-privacy" ref={rootRef}>
        <CrProgressTrack progress={progress} />
        <CrHero />
        <CrTrustWrap />
        <CrIntro />
        <CrPolicyArea currentId={currentId} />
      </main>
      <Footer mantra="chardham" />
      <Style css={cdFooterCss} />
    </>
  );
}
