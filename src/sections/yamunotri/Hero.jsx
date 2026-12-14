import { usePageActions } from '../../context/PageActions.jsx';

/* Converted from <section class="hero"> — used by: yamunotri.html */
export default function Hero() {
  const actions = usePageActions();

  return (
    <section className="hero">
      <img className="hero-bg" src={"https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1800&q=85"} alt="Himalayan mountains of Uttarakhand" />
      <div className="container">
        <div className="hero-content">
          <span className="eyebrow">A SACRED HIMALAYAN JOURNEY</span>
          <h1>Find Peace in the Himalayas.<br /> <span>Experience Yamunotri.</span></h1>
          <p>
            Begin your spiritual journey to Yamunotri Dham, the sacred source of the Yamuna River. Discover the beauty of the Himalayan valleys and plan a memorable pilgrimage with your loved ones.
          </p>
          <div className="hero-actions">
            <a href="#packages" className="btn"> Explore Packages ↓ </a>
            {" "}
            <button type="button" className="btn btn-light open-booking" data-package="Yamunotri Dham" onClick={(e) => actions.openBooking(e, "Yamunotri Dham")}>
              {" "}
              Plan My Yatra ↗
              {" "}
            </button>
          </div>
          <div className="hero-note"><b>✓</b> Request a personalised quotation for your journey</div>
        </div>
      </div>
      <div className="hero-bottom">
        <div className="container hero-bottom-inner">
          <span>YAMUNOTRI DHAM · KHARSALI · UTTARAKHAND</span>
          {" "}
          <span>JAI MAA YAMUNA</span>
        </div>
      </div>
    </section>
  );
}
