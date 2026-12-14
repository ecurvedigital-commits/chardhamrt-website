// @manual — hand-converted (behaviour of the original promo carousel <script>)
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

const PROMO_CARD_COUNT = 8;

/* translateX offset of the promo track: (card width + gap) per step */
function promoOffset(track, index) {
  const card = track && track.querySelector('.promo-card');
  if (!card) return 0;
  const gap = window.innerWidth <= 650 ? 10 : 16;
  return index * (card.getBoundingClientRect().width + gap);
}

/* Converted from <section class="promo-section"> — used by: noindex.html */
export default function PromoSection() {
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [offset, setOffset] = useState(null); // null until measured (original sets it on load)

  const next = useCallback(() => setIndex((i) => (i + 1) % PROMO_CARD_COUNT), []);
  const prev = useCallback(() => setIndex((i) => (i - 1 + PROMO_CARD_COUNT) % PROMO_CARD_COUNT), []);

  // auto-advance every 3s (manual navigation does not reset it, as in the original)
  useEffect(() => {
    const timer = setInterval(next, 3000);
    return () => clearInterval(timer);
  }, [next]);

  useLayoutEffect(() => {
    const measure = () => setOffset(promoOffset(trackRef.current, index));
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [index]);

  return (
    <section className="promo-section">
      <div className="promo-heading">
        <h2>Your Perfect Char Dham Yatra Is Just a Click Away!</h2>
        <p>Explore Kedarnath, Badrinath, Gangotri and Yamunotri with memorable pilgrimage experiences.</p>
      </div>
      <div className="promo-carousel">
        <div className="promo-track" id="promoTrack" ref={trackRef} style={offset === null ? undefined : { transform: `translateX(-${offset}px)` }}>
          {/* =====================================
                 CARD 1 - KEDARNATH
            ======================================*/}
          <div className="promo-card">
            <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Kedarnath%20Temple.jpg" alt="Kedarnath Dham" />
          </div>
          {/* =====================================
                 CARD 2 - BADRINATH
            ======================================*/}
          <div className="promo-card">
            <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Badrinath%20shrine.jpg" alt="Badrinath Dham" />
          </div>
          {/* =====================================
                 CARD 3 - GANGOTRI
            ======================================*/}
          <div className="promo-card">
            <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Gangotri%20shrine.jpg" alt="Gangotri Dham" />
          </div>
          {/* =====================================
                 CARD 4 - YAMUNOTRI
            ======================================*/}
          <div className="promo-card">
            <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Yamunotri%20shrine.jpg" alt="Yamunotri Dham" />
          </div>
          {/* =====================================
                 CARD 5 - KEDARNATH
            ======================================*/}
          <div className="promo-card">
            <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Kedarnath%20temple%20in%20uttarakhand.jpg" alt="Kedarnath Temple Uttarakhand" />
          </div>
          {/* =====================================
                 CARD 6 - BADRINATH
            ======================================*/}
          <div className="promo-card">
            <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Holy%20Badrinath%20Temple.jpg" alt="Holy Badrinath Temple" />
          </div>
          {/* =====================================
                 CARD 7 - GANGOTRI
            ======================================*/}
          <div className="promo-card">
            <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Gangotri%20Temple%20WTK20150915-DSC%200087.jpg" alt="Gangotri Temple" />
          </div>
          {/* =====================================
                 CARD 8 - YAMUNOTRI
            ======================================*/}
          <div className="promo-card">
            <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Yamunotri%20temple%20and%20ashram.jpg" alt="Yamunotri Temple" />
          </div>
        </div>
        {/* =====================================
               NAVIGATION
          ======================================*/}
        <button className="promo-arrow promo-prev" id="promoPrev" aria-label="Previous" onClick={prev}> ❮ </button>
        {" "}
        <button className="promo-arrow promo-next" id="promoNext" aria-label="Next" onClick={next}> ❯ </button>
      </div>
    </section>
  );
}
