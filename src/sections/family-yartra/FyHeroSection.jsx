import { usePageActions } from '../../context/PageActions.jsx';

/* Converted from <section class="fy-hero-section"> — used by: family_yartra.html */
export default function FyHeroSection() {
  const actions = usePageActions();

  return (
    <section className="fy-hero-section" id="family-yatra-home">
      <div className="fy-container fy-hero-grid">
        <div className="fy-hero-copy">
          <span className="fy-kicker">TRAVEL TOGETHER · MAKE MEMORIES</span>
          <h2>Beautiful Journeys.<span>Stronger Family Bonds.</span></h2>
          <p>
            Turn your family holiday into a collection of beautiful memories. Explore sacred destinations, peaceful mountains and memorable getaways with a travel plan tailored to your family.
          </p>
          <div className="fy-hero-actions">
            <button type="button" className="fy-btn fy-open-booking" data-package="Family Yatra Custom Package" onClick={(e) => actions.openBooking(e, "Family Yatra Custom Package")}>
              {" "}
              Plan Your Family Yatra
              {" "}
              <span className="fy-arrow">↗</span>
              {" "}
            </button>
            {" "}
            <a href="#family-packages" className="fy-btn fy-btn-outline"> Explore Packages </a>
          </div>
          <div className="fy-trust-line">
            <span>Flexible Itineraries</span>
            {" "}
            <span>Family-Focused Planning</span>
          </div>
        </div>
        <div className="fy-hero-visual">
          <div className="fy-hero-image">
            <img src={"https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1200&q=85"} alt="Beautiful nature and mountain landscape for family travel" loading="lazy" />
            <div className="fy-hero-image-caption">
              <small>Your next adventure awaits</small>
              {" "}
              <strong>Explore More. Experience Together.</strong>
            </div>
          </div>
          <div className="fy-floating-card">
            <div className="fy-floating-icon">♡</div>
            <div>
              <strong>Made for Family Moments</strong>
              {" "}
              <small>Travel plans shaped around your needs</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
