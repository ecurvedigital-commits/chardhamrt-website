import { isRealCmsMedia, resolveCmsMedia, useCmsHome } from '../../cms/useCmsHome.js';

const DEFAULT_SLIDES = [
  { bg: 'bg-blue', image: '/images/slide1.png', title: 'Kedarnath Dham', number: '01' },
  { bg: 'bg-orange', image: '/images/slide2.png', title: 'Badrinath Dham', number: '02' },
  { bg: 'bg-teal', image: '/images/slide3.png', title: 'Gangotri Dham', number: '03' },
  { bg: 'bg-purple', image: '/images/slide4.png', title: 'Yamunotri Dham', number: '04' },
  { bg: 'bg-green', image: '/images/slide5.png', title: 'Kedarnath Temple', number: '05' },
  { bg: 'bg-pink', image: '/images/slide6.png', title: 'Badrinath Temple', number: '06' },
  { bg: 'bg-teal', image: '/images/slide3.png', title: 'Gangotri Temple', number: '07' },
  { bg: 'bg-orange', image: '/images/slide2.png', title: 'Yamunotri Temple', number: '08' },
];

const BG_CYCLE = ['bg-blue', 'bg-orange', 'bg-teal', 'bg-purple', 'bg-green', 'bg-pink'];

/* Converted from <section class="promo-section"> — synced with CMS Hero Slider */
export default function PromoSection() {
  const cms = useCmsHome();
  const slider = cms?.heroSlider;

  const cmsSlides = (slider?.slides || []).map((slide, idx) => ({
    bg: BG_CYCLE[idx % BG_CYCLE.length],
    image: isRealCmsMedia(slide.image)
      ? resolveCmsMedia(slide.image)
      : DEFAULT_SLIDES[idx % DEFAULT_SLIDES.length].image,
    title: slide.title || DEFAULT_SLIDES[idx % DEFAULT_SLIDES.length].title,
    number: slide.number || String(idx + 1).padStart(2, '0'),
  }));

  const slides = cmsSlides.length > 0 ? cmsSlides : DEFAULT_SLIDES;

  const renderSet = (prefix) =>
    slides.map((slide, idx) => (
      <div className="promo-card" key={`${prefix}-${idx}`}>
        <div className={`promo-image-bg ${slide.bg}`}>
          <img src={slide.image} alt={slide.title} />
        </div>
        <span className="promo-number">{slide.number}</span>
      </div>
    ));

  return (
    <section className="promo-section">
      <div className="promo-heading">
        <span className="promo-eyebrow">{slider?.eyebrow || 'EXPLORE THE DIVINE JOURNEY'}</span>
        <h2>{slider?.heading || 'Your Perfect Char Dham Yatra'}</h2>
        <p>
          {slider?.subheading ||
            'Explore Kedarnath, Badrinath, Gangotri and Yamunotri with memorable pilgrimage experiences.'}
        </p>
      </div>
      <div className="promo-slider">
        <div className="promo-track">
          {renderSet('s1')}
          {renderSet('s2')}
        </div>
      </div>
    </section>
  );
}
