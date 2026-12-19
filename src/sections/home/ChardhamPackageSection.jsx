// @manual — hand-converted (behaviour of the original featured-image <script>) + synced with CMS Packages
import { FEATURED_IMAGES, useRotatingImage } from '../../hooks/useRotatingImage.js';
import { formatDuration, isRealCmsMedia, resolveCmsMedia, useCmsHome } from '../../cms/useCmsHome.js';

const DEFAULT_CARDS = [
  { code: 'KD', duration: '4N | 5D', tag: '', title: 'Kedarnath Yatra', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Beautiful%20Kedarnath.jpg' },
  { code: 'BD', duration: '3N | 4D', tag: '', title: 'Badrinath Yatra', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Badrinath%20Temple%20Side%20View.jpg' },
  { code: 'GT', duration: '3N | 4D', tag: '', title: 'Gangotri Yatra', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gangotri%20temple.jpg' },
  { code: 'YT', duration: '3N | 4D', tag: '', title: 'Yamunotri Yatra', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Yamunotri%20temple%20and%20ashram.jpg' },
  { code: 'KS', duration: '5N | 6D', tag: '', title: 'Kedarnath Special', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/The%20kedarnath%20temple%20and%20himalyas%20.jpg' },
  { code: 'BS', duration: '4N | 5D', tag: '', title: 'Badrinath Special', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Badrinath%20Temple%20Side%20View.jpg' },
  { code: 'GD', duration: '4N | 5D', tag: '20 Apr', title: 'Gangotri Dham', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gangotri%20temple.jpg' },
  { code: 'CD', duration: '10N | 11D', tag: '', title: 'Complete Char Dham', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Yamunotri%20temple%20and%20ashram.jpg' },
];

/* Converted from <section class="chardham-package-section"> — synced with CMS Packages */
export default function ChardhamPackageSection() {
  const featured = useRotatingImage(FEATURED_IMAGES);
  const cms = useCmsHome();
  const section = cms?.packagesSection;

  const cmsGrid = (cms?.gridPackages || []).map((pkg, idx) => ({
    code: pkg.code || DEFAULT_CARDS[idx % DEFAULT_CARDS.length].code,
    duration: formatDuration(pkg.duration, true) || DEFAULT_CARDS[idx % DEFAULT_CARDS.length].duration,
    tag: pkg.dateLabel || pkg.badge || '',
    title: pkg.title,
    image: isRealCmsMedia(pkg.image)
      ? resolveCmsMedia(pkg.image)
      : DEFAULT_CARDS[idx % DEFAULT_CARDS.length].image,
  }));

  const cards = cmsGrid.length > 0 ? cmsGrid : DEFAULT_CARDS;
  const viewAllHref = section?.viewAllLink
    ? section.viewAllLink.startsWith('/') || section.viewAllLink.startsWith('http')
      ? section.viewAllLink
      : `/${section.viewAllLink}`
    : '#';

  return (
    <section className="chardham-package-section">
      <div className="chardham-package-wrapper">
        {/* LEFT FEATURED IMAGE */}
        <div className="chardham-featured">
          <img id="chardhamFeaturedImage" src={featured.image.src} alt={featured.image.alt} style={featured.style} />
          <div className="chardham-featured-overlay"></div>
          <div className="chardham-featured-content">
            <span className="chardham-small-title"> {section?.gridEyebrow || 'UTTARAKHAND PILGRIMAGE'} </span>
            <h2>CHAR DHAM<br /> YATRA</h2>
            <p>Yamunotri · Gangotri · Kedarnath · Badrinath</p>
            <span className="chardham-badge"> 2026 YATRA PACKAGES </span>
          </div>
        </div>
        {/* RIGHT PACKAGE AREA */}
        <div className="chardham-packages">
          {/* HEADER */}
          <div className="chardham-package-header">
            <div>
              <h2>{section?.gridHeading || 'Char Dham Yatra Packages'}</h2>
              <p>{section?.gridSubheading || "Spiritual journeys to Uttarakhand's sacred Himalayan shrines"}</p>
            </div>
            <a href={viewAllHref} className="chardham-view-all"> View All </a>
          </div>
          {/* PACKAGE GRID */}
          <div className="chardham-package-grid">
            {cards.map((card, idx) => (
              <div className="chardham-card" key={`${card.title}-${idx}`}>
                <div className="chardham-card-image">
                  <img src={card.image} alt={card.title} />
                  <div className="chardham-card-info">
                    <span className="chardham-code">{card.code}</span>{' '}
                    <span>{card.duration}</span>{' '}
                    <span>{card.tag}</span>
                  </div>
                </div>
                <div className="chardham-card-content">
                  <h3>{card.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
