// @manual — hand-converted (behaviour of the original logo slider <script>) + synced with CMS Associated With
import { useEffect, useRef, useState } from 'react';
import { isRealCmsMedia, resolveCmsMedia, useCmsHome } from '../../cms/useCmsHome.js';

function cardStep(track) {
  const card = track?.querySelector('.associated-logo-card');
  if (!card) return 0;
  return card.offsetWidth + (window.innerWidth <= 700 ? 12 : 17);
}

const DEFAULT_PARTNERS = [
  {
    name: 'Uttarakhand Tourism',
    subtitle: 'Tourism Partner',
    logo: 'https://i.pinimg.com/736x/5b/ee/86/5bee8683469b0794f51c28c94131595a.jpg',
  },
  { name: 'Incredible India', subtitle: 'India Tourism', kind: 'incredible' },
  {
    name: 'IRCTC',
    subtitle: 'Railway Tourism',
    logo: 'https://cdn.brandfetch.io/idDiwyngXU/w/800/h/800/theme/dark/icon.jpeg?c=1bxid64Mup7aczewSAYMX&t=1764020728736',
  },
  {
    name: 'Ministry of Tourism',
    subtitle: 'Government of India',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Ministry_of_Tourism_India.svg/3840px-Ministry_of_Tourism_India.svg.png',
  },
  { name: 'GMVN', subtitle: 'Uttarakhand Tourism', kind: 'gmvn' },
  {
    name: 'Government of Uttarakhand',
    subtitle: 'State Government',
    logo: 'https://commons.wikimedia.org/wiki/Special:FilePath/Seal_of_Uttarakhand.svg',
  },
  { name: 'Tourist Care', subtitle: 'Uttarakhand', kind: 'tourist-care' },
  { name: 'Travel Network', subtitle: 'Associated Partner', kind: 'travel-network' },
];

function PartnerVisual({ partner }) {
  if (isRealCmsMedia(partner.logo)) {
    return (
      <div className="associated-logo-image">
        <img src={resolveCmsMedia(partner.logo)} alt={partner.name} />
      </div>
    );
  }
  if (partner.kind === 'incredible') {
    return (
      <div className="associated-logo-image">
        <div className="text-logo incredible-india">
          <strong>Incredible<em>!</em>ndia</strong>
          <small>Ministry of Tourism<br />Government of India</small>
        </div>
      </div>
    );
  }
  if (partner.kind === 'gmvn') {
    return (
      <div className="associated-logo-image associated-gmvn">
        <div className="text-logo">
          <strong>GMVN</strong>{' '}
          <small>Garhwal Mandal<br />Vikas Nigam</small>
        </div>
      </div>
    );
  }
  if (partner.kind === 'tourist-care') {
    return (
      <div className="associated-logo-image">
        <div className="text-logo tourist-care">
          <strong>1364</strong>{' '}
          <small>Tourist Care<br />Uttarakhand</small>
        </div>
      </div>
    );
  }
  if (partner.kind === 'travel-network') {
    return (
      <div className="associated-logo-image">
        <div className="text-logo travel-network">
          <strong>TRAVEL</strong>{' '}
          <small>Trusted Network</small>
        </div>
      </div>
    );
  }
  return (
    <div className="associated-logo-image">
      <div className="text-logo travel-network">
        <strong>{partner.name}</strong>
        <small>{partner.subtitle}</small>
      </div>
    </div>
  );
}

/* Converted from <section class="associated-logo-section"> — synced with CMS Associated With */
export default function AssociatedLogoSection() {
  const cms = useCmsHome();
  const section = cms?.associatedSection;
  const trackRef = useRef(null);
  const [paused, setPaused] = useState(false);

  const realCmsPartners = (section?.partners || [])
    .filter((p) => isRealCmsMedia(p.logo))
    .map((p) => ({
      name: p.name,
      subtitle: p.subtitle || '',
      logo: p.logo,
      link: p.link || '',
    }));

  const partners = realCmsPartners.length > 0 ? realCmsPartners : DEFAULT_PARTNERS;
  const loopPartners = [...partners, ...partners.slice(0, 4)];

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      const track = trackRef.current;
      if (!track) return;
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (track.scrollLeft >= maxScroll - 10) track.scrollTo({ left: 0, behavior: 'smooth' });
      else track.scrollBy({ left: cardStep(track), behavior: 'smooth' });
    }, 3500);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section className="associated-logo-section">
      <div className="associated-bg-circle associated-circle-one"></div>
      <div className="associated-bg-circle associated-circle-two"></div>
      <div className="associated-logo-container">
        {/* HEADING */}
        <div className="associated-logo-heading">
          <div className="associated-logo-label">
            <span>✦</span> {section?.eyebrow || 'OUR TRUSTED NETWORK'} <span>✦</span>
          </div>
          <h2>
            {section?.heading ? (
              section.heading
            ) : (
              <>
                Associated <strong>With</strong>
              </>
            )}
          </h2>
          <div className="associated-title-line"><i></i> <b></b> <i></i></div>
          <p>
            {section?.subheading ||
              'We are proud to be associated with trusted tourism, travel and transportation organizations across India.'}
          </p>
        </div>
        {/* LOGO SLIDER */}
        <div className="associated-logo-slider">
          <button
            type="button"
            className="associated-logo-arrow associated-logo-prev"
            id="associatedLogoPrev"
            onClick={() => trackRef.current?.scrollBy({ left: -cardStep(trackRef.current), behavior: 'smooth' })}
          >
            {' '}‹{' '}
          </button>
          <div
            className="associated-logo-track"
            id="associatedLogoTrack"
            ref={trackRef}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {loopPartners.map((partner, idx) => {
              const cardContent = (
                <>
                  <PartnerVisual partner={partner} />
                  <div className="associated-logo-name">
                    <h3>{partner.name}</h3>
                    <span>{partner.subtitle}</span>
                  </div>
                </>
              );
              return partner.link ? (
                <a
                  className="associated-logo-card"
                  key={`${partner.name}-${idx}`}
                  href={partner.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: 'none', color: 'inherit' }}
                >
                  {cardContent}
                </a>
              ) : (
                <div className="associated-logo-card" key={`${partner.name}-${idx}`}>
                  {cardContent}
                </div>
              );
            })}
          </div>
          <button
            type="button"
            className="associated-logo-arrow associated-logo-next"
            id="associatedLogoNext"
            onClick={() => trackRef.current?.scrollBy({ left: cardStep(trackRef.current), behavior: 'smooth' })}
          >
            {' '}›{' '}
          </button>
        </div>
        {/* BOTTOM TEXT */}
        <div className="associated-logo-bottom">
          <span></span>
          <p>{section?.bottomTagline || 'Trusted associations • Reliable network • Better travel'}</p>
          <span></span>
        </div>
      </div>
    </section>
  );
}
