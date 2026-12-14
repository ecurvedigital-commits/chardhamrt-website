import { usePageActions } from '../../context/PageActions.jsx';

/* Converted from <section class="hero"> — used by: gangotri.html */
export default function Hero() {
  const actions = usePageActions();

  return (
    <section className="hero">
      <img className="hero-bg" src={"https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1800&q=85"} alt="Himalayan mountains of Uttarakhand" />
      <div className="container">
        <div className="hero-content">
          <span className="eyebrow">A JOURNEY OF FAITH</span>
          <h1>Discover the Divine.<br /> <span>Experience Gangotri.</span></h1>
          <p>
            Begin your spiritual journey to Gangotri Dham, the sacred shrine dedicated to Goddess Ganga. Experience the beauty of the Himalayas and plan a peaceful pilgrimage with your family.
          </p>
          <div className="hero-actions">
            <a href="#packages" className="btn"> Explore Packages ↓ </a>
            {" "}
            <button type="button" className="btn btn-light open-booking" data-package="Gangotri Dham" onClick={(e) => actions.openBooking(e, "Gangotri Dham")}>
              {" "}
              Plan My Yatra ↗
              {" "}
            </button>
          </div>
          <div className="hero-note"><b>✓</b> Get a personalised quotation for your travel dates</div>
        </div>
      </div>
      <div className="hero-bottom">
        <div className="container hero-bottom-inner">
          <span>GANGOTRI DHAM · UTTARKASHI · UTTARAKHAND</span>
          {" "}
          <span>JAI MAA GANGE</span>
        </div>
      </div>
    </section>
  );
}
