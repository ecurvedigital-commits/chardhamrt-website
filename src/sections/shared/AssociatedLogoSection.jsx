// @manual — hand-converted (behaviour of the original logo slider <script>)
import { useEffect, useRef, useState } from 'react';

/* width of one logo card plus the gap between cards */
function cardStep(track) {
  const card = track.querySelector('.associated-logo-card');
  if (!card) return 0;
  return card.offsetWidth + (window.innerWidth <= 700 ? 12 : 17);
}

/* Converted from <section class="associated-logo-section"> — used by: index.html, noindex.html */
export default function AssociatedLogoSection() {
  const trackRef = useRef(null);
  const [paused, setPaused] = useState(false);

  // auto-slide every 3.5s, back to the start at the end; paused while hovered
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      const track = trackRef.current;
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
        {/* =========================
               HEADING
          ==========================*/}
        <div className="associated-logo-heading">
          <div className="associated-logo-label"><span>✦</span> OUR TRUSTED NETWORK <span>✦</span></div>
          <h2>Associated <strong>With</strong></h2>
          <div className="associated-title-line"><i></i> <b></b> <i></i></div>
          <p>
            We are proud to be associated with trusted tourism, travel and transportation organizations across India.
          </p>
        </div>
        {/* =========================
               LOGO SLIDER
          ==========================*/}
        <div className="associated-logo-slider">
          <button
            type="button"
            className="associated-logo-arrow associated-logo-prev"
            id="associatedLogoPrev"
            onClick={() => trackRef.current.scrollBy({ left: -cardStep(trackRef.current), behavior: 'smooth' })}
          >
            {" "}
            ‹
            {" "}
          </button>
          <div
            className="associated-logo-track"
            id="associatedLogoTrack"
            ref={trackRef}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {/* 1. UTTARAKHAND TOURISM */}
            <div className="associated-logo-card">
              <div className="associated-logo-image">
                <img src="https://i.pinimg.com/736x/5b/ee/86/5bee8683469b0794f51c28c94131595a.jpg" alt="Uttarakhand Tourism" />
              </div>
              <div className="associated-logo-name">
                <h3>Uttarakhand Tourism</h3>
                <span>Tourism Partner</span>
              </div>
            </div>
            {/* 2. INCREDIBLE INDIA */}
            <div className="associated-logo-card">
              <div className="associated-logo-image">
                <div className="text-logo incredible-india">
                  <strong>Incredible<em>!</em>ndia</strong>
                  <small>Ministry of Tourism<br />Government of India</small>
                </div>
              </div>
              <div className="associated-logo-name"><h3>Incredible India</h3><span>India Tourism</span></div>
            </div>
            {/* 3. IRCTC */}
            <div className="associated-logo-card">
              <div className="associated-logo-image">
                <img src={"https://cdn.brandfetch.io/idDiwyngXU/w/800/h/800/theme/dark/icon.jpeg?c=1bxid64Mup7aczewSAYMX&t=1764020728736"} alt="IRCTC" />
              </div>
              <div className="associated-logo-name"><h3>IRCTC</h3><span>Railway Tourism</span></div>
            </div>
            {/* 4. MINISTRY OF TOURISM */}
            <div className="associated-logo-card">
              <div className="associated-logo-image">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Ministry_of_Tourism_India.svg/3840px-Ministry_of_Tourism_India.svg.png" alt="Ministry of Tourism India" />
              </div>
              <div className="associated-logo-name">
                <h3>Ministry of Tourism</h3>
                <span>Government of India</span>
              </div>
            </div>
            {/* 5. GMVN */}
            <div className="associated-logo-card">
              <div className="associated-logo-image associated-gmvn">
                <div className="text-logo">
                  <strong>GMVN</strong>
                  {" "}
                  <small> Garhwal Mandal<br /> Vikas Nigam </small>
                </div>
              </div>
              <div className="associated-logo-name"><h3>GMVN</h3><span>Uttarakhand Tourism</span></div>
            </div>
            {/* 6. UTTARAKHAND GOVT */}
            <div className="associated-logo-card">
              <div className="associated-logo-image">
                <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Seal_of_Uttarakhand.svg" alt="Government of Uttarakhand" />
              </div>
              <div className="associated-logo-name">
                <h3>Government of Uttarakhand</h3>
                <span>State Government</span>
              </div>
            </div>
            {/* 7. TOURIST CARE */}
            <div className="associated-logo-card">
              <div className="associated-logo-image">
                <div className="text-logo tourist-care">
                  <strong>1364</strong>
                  {" "}
                  <small> Tourist Care<br /> Uttarakhand </small>
                </div>
              </div>
              <div className="associated-logo-name"><h3>Tourist Care</h3><span>Uttarakhand</span></div>
            </div>
            {/* 8. TRAVEL NETWORK */}
            <div className="associated-logo-card">
              <div className="associated-logo-image">
                <div className="text-logo travel-network">
                  <strong>TRAVEL</strong>
                  {" "}
                  <small> Trusted Network </small>
                </div>
              </div>
              <div className="associated-logo-name">
                <h3>Travel Network</h3>
                <span>Associated Partner</span>
              </div>
            </div>
            {/* DUPLICATE LOGOS FOR SMOOTH LOOP */}
            <div className="associated-logo-card">
              <div className="associated-logo-image">
                <img src="https://i.pinimg.com/736x/5b/ee/86/5bee8683469b0794f51c28c94131595a.jpg" alt="Uttarakhand Tourism" />
              </div>
              <div className="associated-logo-name">
                <h3>Uttarakhand Tourism</h3>
                <span>Tourism Partner</span>
              </div>
            </div>
            <div className="associated-logo-card">
              <div className="associated-logo-image">
                <div className="text-logo incredible-india">
                  <strong>Incredible<em>!</em>ndia</strong>
                  <small>Ministry of Tourism<br />Government of India</small>
                </div>
              </div>
              <div className="associated-logo-name"><h3>Incredible India</h3><span>India Tourism</span></div>
            </div>
            <div className="associated-logo-card">
              <div className="associated-logo-image">
                <img src={"https://cdn.brandfetch.io/idDiwyngXU/w/800/h/800/theme/dark/icon.jpeg?c=1bxid64Mup7aczewSAYMX&t=1764020728736"} alt="IRCTC" />
              </div>
              <div className="associated-logo-name"><h3>IRCTC</h3><span>Railway Tourism</span></div>
            </div>
            <div className="associated-logo-card">
              <div className="associated-logo-image">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Ministry_of_Tourism_India.svg/3840px-Ministry_of_Tourism_India.svg.png" alt="Ministry of Tourism" />
              </div>
              <div className="associated-logo-name">
                <h3>Ministry of Tourism</h3>
                <span>Government of India</span>
              </div>
            </div>
          </div>
          <button
            type="button"
            className="associated-logo-arrow associated-logo-next"
            id="associatedLogoNext"
            onClick={() => trackRef.current.scrollBy({ left: cardStep(trackRef.current), behavior: 'smooth' })}
          >
            {" "}
            ›
            {" "}
          </button>
        </div>
        {/* BOTTOM TEXT */}
        <div className="associated-logo-bottom">
          <span></span>
          <p>Trusted associations • Reliable network • Better travel</p>
          <span></span>
        </div>
      </div>
    </section>
  );
}
