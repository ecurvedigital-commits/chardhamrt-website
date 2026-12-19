import { useCmsHome, isRealCmsMedia, resolveCmsMedia } from '../../cms/useCmsHome.js';

const FALLBACK_CERTIFICATIONS = [
  {
    title: 'Uttarakhand Tourism Registered',
    subtitle: 'Reg. UTTR/HARIDWAR/08-2017/000852',
    image: '/certifications/certificate8.jpg',
  },
  { title: 'Government of Uttarakhand', subtitle: 'State Government', image: '/certifications/certificate1.jpeg' },
  { title: 'Government of Uttarakhand', subtitle: 'State Government', image: '/certifications/certificate2.jpeg' },
  { title: 'Government of Uttarakhand', subtitle: 'State Government', image: '/certifications/certificate3.jpeg' },
  { title: 'Government of Uttarakhand', subtitle: 'State Government', image: '/certifications/certificate4.jpeg' },
  { title: 'Government of Uttarakhand', subtitle: 'State Government', image: '/certifications/certificate5.jpeg' },
  { title: 'Government of Uttarakhand', subtitle: 'State Government', image: '/certifications/certificate6.jpeg' },
  { title: 'Government of Uttarakhand', subtitle: 'State Government', image: '/certifications/certificate7.jpeg' },
];

/* Converted from <section class="partners-section"> — synced live with CMS Certifications */
export default function PartnersSection() {
  const cms = useCmsHome();
  const sectionCopy = cms?.certificationsSection;

  const realCmsCerts = (sectionCopy?.items || [])
    .filter((item) => isRealCmsMedia(item.image))
    .map((item) => ({
      title: item.title,
      subtitle: item.subtitle || '',
      image: resolveCmsMedia(item.image),
    }));

  const cards =
    realCmsCerts.length > 0
      ? [
          ...realCmsCerts,
          ...FALLBACK_CERTIFICATIONS.filter((f) => f.image !== '/certifications/certificate8.jpg'),
        ]
      : FALLBACK_CERTIFICATIONS;

  const renderGroup = (prefix) =>
    cards.map((card, idx) => (
      <article className="partner-card" key={`${prefix}-${idx}`}>
        <div className="partner-logo">
          <img src={card.image} alt={card.title} loading="lazy" />
        </div>
        <h3>{card.title}</h3>
        <p>{card.subtitle}</p>
      </article>
    ));

  return (
    <section className="partners-section">
      <div className="partners-container">
        {/* Heading */}
        <div className="partners-heading">
          <span className="partners-label">{sectionCopy?.eyebrow || 'OUR CERTIFICATIONS'}</span>
          <h2>
            {sectionCopy?.heading ? (
              sectionCopy.heading
            ) : (
              <>
                {'Our Certifications &'} <span>Registrations</span>
              </>
            )}
          </h2>
          <div className="partners-divider"><i></i></div>
          <p>
            {sectionCopy?.subheading ||
              'Recognitions, registrations and certifications that reflect our commitment to professional service.'}
          </p>
        </div>
        {/* CSS-only infinite marquee */}
        <div className="partners-marquee">
          <div className="partners-track">
            <div className="partners-group">{renderGroup('g1')}</div>
            <div className="partners-group">{renderGroup('g2')}</div>
          </div>
        </div>
        <div className="partners-footer">
          <span></span>
          <p>{sectionCopy?.bottomTagline || 'Trusted connections · Reliable service · Better journeys'}</p>
          <span></span>
        </div>
      </div>
    </section>
  );
}
