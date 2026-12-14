// @manual — hand-converted (behaviour of the original hero slider / search <script>)
import { useRef } from 'react';
import { useAutoSlider } from '../../hooks/useAutoSlider.js';

const SLIDE_COUNT = 15;

/* Converted from <section class="cd-hero"> — used by: noindex.html */
export default function Hero() {
  const slider = useAutoSlider(SLIDE_COUNT, 2000);
  const destinationRef = useRef(null);
  const dateRef = useRef(null);
  const durationRef = useRef(null);
  const travellersRef = useRef(null);

  const handleSearch = (event) => {
    event.preventDefault();
    console.log('Char Dham Search:', {
      destination: destinationRef.current.value,
      date: dateRef.current.value,
      duration: durationRef.current.value,
      travellers: travellersRef.current.value,
    });
  };

  const handleVoiceSearch = () => {
    if ('webkitSpeechRecognition' in window) {
      const recognition = new window.webkitSpeechRecognition();
      recognition.lang = 'en-IN';
      recognition.start();
      recognition.onresult = (event) => {
        destinationRef.current.value = event.results[0][0].transcript;
      };
    } else {
      alert('Voice search is not supported in this browser.');
    }
  };


  return (
    <section className="cd-hero">
      {/* =====================================================
             HERO SLIDER
        ======================================================*/}
      <div className="cd-hero-slider">
        {/* =================================================
               SLIDE 01 - KEDARNATH
          ==================================================*/}
        <div className={slider.current === 0 ? 'cd-hero-slide active' : 'cd-hero-slide'}>
          <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Kedarnath%20Temple.jpg?width=2200" alt="Kedarnath Temple" />
          <div className="cd-banner-overlay"></div>
          <div className="cd-banner-content">
            <span className="cd-banner-small"> CHAR DHAM YATRA </span>
            <h1>Discover <span>Kedarnath</span></h1>
            <p>Experience the divine beauty and spiritual serenity of Kedarnath in the Himalayas.</p>
          </div>
        </div>
        {/* =================================================
               SLIDE 02 - KEDARNATH
          ==================================================*/}
        <div className={slider.current === 1 ? 'cd-hero-slide active' : 'cd-hero-slide'}>
          <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Kedarnath%20temple%20in%20uttarakhand.jpg?width=2200" alt="Kedarnath Dham Uttarakhand" />
          <div className="cd-banner-overlay"></div>
          <div className="cd-banner-content">
            <span className="cd-banner-small"> SACRED PILGRIMAGE </span>
            <h1>Sacred <span>Kedarnath Dham</span></h1>
            <p>Begin your spiritual journey to one of India's most revered Shiva temples.</p>
          </div>
        </div>
        {/* =================================================
               SLIDE 03 - KEDARNATH
          ==================================================*/}
        <div className={slider.current === 2 ? 'cd-hero-slide active' : 'cd-hero-slide'}>
          <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Kedarnath%20shrine.jpg?width=2200" alt="Kedarnath Shrine" />
          <div className="cd-banner-overlay"></div>
          <div className="cd-banner-content">
            <span className="cd-banner-small"> DIVINE JOURNEY </span>
            <h1>Journey To <span>Kedarnath</span></h1>
            <p>Discover breathtaking Himalayan landscapes and seek blessings at Kedarnath.</p>
          </div>
        </div>
        {/* =================================================
               SLIDE 04 - KEDARNATH HIMALAYAS
          ==================================================*/}
        <div className={slider.current === 3 ? 'cd-hero-slide active' : 'cd-hero-slide'}>
          <img src="https://commons.wikimedia.org/wiki/Special:FilePath/The%20kedarnath%20temple%20and%20himalyas%20.jpg?width=2200" alt="Kedarnath Temple and Himalayas" />
          <div className="cd-banner-overlay"></div>
          <div className="cd-banner-content">
            <span className="cd-banner-small"> HIMALAYAN SPIRITUAL JOURNEY </span>
            <h1>Where Faith Meets <span>The Himalayas</span></h1>
            <p>Witness the majestic mountains surrounding the sacred Kedarnath Dham.</p>
          </div>
        </div>
        {/* =================================================
               SLIDE 05 - KEDARNATH DHAM
          ==================================================*/}
        <div className={slider.current === 4 ? 'cd-hero-slide active' : 'cd-hero-slide'}>
          <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Kedarnath%20Dham%2C%20Uttarakhand.jpg?width=2200" alt="Kedarnath Dham" />
          <div className="cd-banner-overlay"></div>
          <div className="cd-banner-content">
            <span className="cd-banner-small"> UTTARAKHAND YATRA </span>
            <h1>Visit <span>Kedarnath Dham</span></h1>
            <p>Make your pilgrimage memorable with comfortable travel and Yatra assistance.</p>
          </div>
        </div>
        {/* =================================================
               SLIDE 06 - BADRINATH
          ==================================================*/}
        <div className={slider.current === 5 ? 'cd-hero-slide active' : 'cd-hero-slide'}>
          <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Badrinath%20shrine.jpg?width=2200" alt="Badrinath Shrine" />
          <div className="cd-banner-overlay"></div>
          <div className="cd-banner-content">
            <span className="cd-banner-small"> CHAR DHAM YATRA </span>
            <h1>Discover <span>Badrinath</span></h1>
            <p>Seek divine blessings at the sacred abode of Lord Vishnu in the Himalayas.</p>
          </div>
        </div>
        {/* =================================================
               SLIDE 07 - BADRINATH
          ==================================================*/}
        <div className={slider.current === 6 ? 'cd-hero-slide active' : 'cd-hero-slide'}>
          <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Badrinath%20temple.jpg?width=2200" alt="Badrinath Temple" />
          <div className="cd-banner-overlay"></div>
          <div className="cd-banner-content">
            <span className="cd-banner-small"> BADRINATH DHAM </span>
            <h1>Experience <span>Badrinath Dham</span></h1>
            <p>Explore the spiritual charm and natural beauty surrounding Badrinath temple.</p>
          </div>
        </div>
        {/* =================================================
               SLIDE 08 - BADRINATH
          ==================================================*/}
        <div className={slider.current === 7 ? 'cd-hero-slide active' : 'cd-hero-slide'}>
          <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Holy%20Badrinath%20Temple.jpg?width=2200" alt="Holy Badrinath Temple" />
          <div className="cd-banner-overlay"></div>
          <div className="cd-banner-content">
            <span className="cd-banner-small"> DIVINE UTTARAKHAND </span>
            <h1>Seek Blessings At <span>Badrinath</span></h1>
            <p>Experience devotion, peace and the timeless spiritual atmosphere of Badrinath.</p>
          </div>
        </div>
        {/* =================================================
               SLIDE 09 - BADRINATH
          ==================================================*/}
        <div className={slider.current === 8 ? 'cd-hero-slide active' : 'cd-hero-slide'}>
          <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Badrinath%20Temple%20Closeup%20View.jpg?width=2200" alt="Badrinath Temple Closeup" />
          <div className="cd-banner-overlay"></div>
          <div className="cd-banner-content">
            <span className="cd-banner-small"> SPIRITUAL JOURNEY </span>
            <h1>The Sacred <span>Badrinath Temple</span></h1>
            <p>Experience devotion and the peaceful spiritual atmosphere of Badrinath.</p>
          </div>
        </div>
        {/* =================================================
               SLIDE 10 - GANGOTRI
          ==================================================*/}
        <div className={slider.current === 9 ? 'cd-hero-slide active' : 'cd-hero-slide'}>
          <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Gangotri%20temple.jpg?width=2200" alt="Gangotri Temple" />
          <div className="cd-banner-overlay"></div>
          <div className="cd-banner-content">
            <span className="cd-banner-small"> CHAR DHAM YATRA </span>
            <h1>Discover <span>Gangotri Dham</span></h1>
            <p>Visit the sacred origin of the Ganga and experience the spiritual beauty of Gangotri.</p>
          </div>
        </div>
        {/* =================================================
               SLIDE 11 - GANGOTRI
          ==================================================*/}
        <div className={slider.current === 10 ? 'cd-hero-slide active' : 'cd-hero-slide'}>
          <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Gangotri%20Temple%202.jpg?width=2200" alt="Gangotri Temple Uttarakhand" />
          <div className="cd-banner-overlay"></div>
          <div className="cd-banner-content">
            <span className="cd-banner-small"> SACRED HIMALAYAS </span>
            <h1>Journey To <span>Gangotri</span></h1>
            <p>Immerse yourself in the peaceful surroundings of this sacred Himalayan destination.</p>
          </div>
        </div>
        {/* =================================================
               SLIDE 12 - GANGOTRI
          ==================================================*/}
        <div className={slider.current === 11 ? 'cd-hero-slide active' : 'cd-hero-slide'}>
          <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Gangotri%20Ganga%20Temple.jpg?width=2200" alt="Gangotri Ganga Temple" />
          <div className="cd-banner-overlay"></div>
          <div className="cd-banner-content">
            <span className="cd-banner-small"> HOLY GANGA </span>
            <h1>Feel The Divine <span>Gangotri</span></h1>
            <p>Discover sacred temples, flowing rivers and magnificent Himalayan scenery.</p>
          </div>
        </div>
        {/* =================================================
               SLIDE 13 - YAMUNOTRI
          ==================================================*/}
        <div className={slider.current === 12 ? 'cd-hero-slide active' : 'cd-hero-slide'}>
          <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Yamunotri%20Temple.jpg?width=1600" alt="Yamunotri Temple" />
          <div className="cd-banner-overlay"></div>
          <div className="cd-banner-content">
            <span className="cd-banner-small"> CHAR DHAM YATRA </span>
            <h1>Discover <span>Yamunotri Dham</span></h1>
            <p>Begin your spiritual journey towards the sacred Yamunotri temple.</p>
          </div>
        </div>
        {/* =================================================
               SLIDE 14 - YAMUNOTRI
          ==================================================*/}
        <div className={slider.current === 13 ? 'cd-hero-slide active' : 'cd-hero-slide'}>
          <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Yamunotri%20shrine.jpg?width=2200" alt="Yamunotri Shrine" />
          <div className="cd-banner-overlay"></div>
          <div className="cd-banner-content">
            <span className="cd-banner-small"> SACRED PILGRIMAGE </span>
            <h1>Journey Towards <span>Yamunotri</span></h1>
            <p>Experience faith, devotion and the serene beauty of the Himalayan landscape.</p>
          </div>
        </div>
        {/* =================================================
               SLIDE 15 - YAMUNOTRI
          ==================================================*/}
        <div className={slider.current === 14 ? 'cd-hero-slide active' : 'cd-hero-slide'}>
          <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Yamunotri%20temple%20and%20ashram.jpg?width=2200" alt="Yamunotri Temple and Ashram" />
          <div className="cd-banner-overlay"></div>
          <div className="cd-banner-content">
            <span className="cd-banner-small"> DIVINE UTTARAKHAND </span>
            <h1>Experience <span>Yamunotri Dham</span></h1>
            <p>Plan a peaceful pilgrimage to one of the sacred destinations of Uttarakhand.</p>
          </div>
        </div>
      </div>
      {/* =====================================================
             SEARCH BAR
        ======================================================*/}
      <div className="cd-hero-search">
        <form className="cd-search-form" onSubmit={handleSearch}>
          {/* LOCATION */}
          <div className="cd-search-field cd-location-field">
            <div className="cd-search-icon"><i className="fa-solid fa-location-dot"></i></div>
            <div className="cd-search-content">
              <input type="text" id="cdDestination" ref={destinationRef} placeholder={"Search \"Kedarnath\""} />
            </div>
            <button type="button" className="cd-mic-btn" aria-label="Voice Search" onClick={handleVoiceSearch}>
              {" "}
              <i className="fa-solid fa-microphone"></i>
              {" "}
            </button>
          </div>
          {/* TRAVEL DATE */}
          <div className="cd-search-field">
            <div className="cd-search-icon"><i className="fa-regular fa-calendar"></i></div>
            <div className="cd-search-content">
              <input type="date" id="cdTravelDate" ref={dateRef} defaultValue="2026-10-15" />
            </div>
          </div>
          {/* DURATION */}
          <div className="cd-search-field">
            <div className="cd-search-content">
              <select id="cdDuration" ref={durationRef}>
                <option value="1-5">1-5 Nights</option>
                <option value="5-7">5-7 Nights</option>
                <option value="7-9">7-9 Nights</option>
                <option value="9-12">9-12 Nights</option>
                <option value="12+">12+ Nights</option>
              </select>
            </div>
            <i className="fa-solid fa-chevron-down cd-select-arrow"></i>
          </div>
          {/* TRAVELLERS */}
          <div className="cd-search-field cd-traveller-field">
            <div className="cd-search-icon"><i className="fa-solid fa-user-group"></i></div>
            <div className="cd-search-content">
              <select id="cdTravellers" ref={travellersRef}>
                <option>2 Adults, 0 Child, 0 Infants</option>
                <option>1 Adult, 0 Child, 0 Infants</option>
                <option>2 Adults, 1 Child, 0 Infants</option>
                <option>2 Adults, 2 Child, 0 Infants</option>
                <option>4 Adults, 0 Child, 0 Infants</option>
                <option>6 Adults, 0 Child, 0 Infants</option>
              </select>
            </div>
            <i className="fa-solid fa-chevron-down cd-select-arrow"></i>
          </div>
          {/* SEARCH BUTTON */}
          <button type="submit" className="cd-search-btn"> Search </button>
        </form>
      </div>
      {/* =====================================================
             SLIDER DOTS
        ======================================================*/}
      <div className="cd-slider-dots">
        {Array.from({ length: SLIDE_COUNT }, (_, k) => (
          <span key={k} className={slider.current === k ? 'cd-dot active' : 'cd-dot'} data-slide={k} onClick={() => slider.goTo(k)}></span>
        ))}
      </div>
    </section>
  );
}
