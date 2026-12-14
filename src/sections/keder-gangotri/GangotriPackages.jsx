import { usePageActions } from '../../context/PageActions.jsx';

/* Converted from <section class="yp-section"> — used by: keder_gangotri.html */
export default function GangotriPackages() {
  const actions = usePageActions();

  return (
    <section className="yp-section" id="gangotri-packages" style={{ background: "#FFF8F7" }}>
      <div className="yp-container">
        <div className="yp-heading">
          <div>
            <span className="yp-kicker">DIVINE GANGA DARSHAN</span>
            <h2>Gangotri Yatra <span>Packages</span></h2>
          </div>
          <p>
            Plan your Gangotri Temple visit with suitable travel arrangements and a personalised itinerary.
          </p>
        </div>
        <div className="yp-grid">
          <article className="yp-card">
            <div className="yp-photo">
              <img src={"https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=900&q=80"} alt="Green mountain landscape" loading="lazy" />
              {" "}
              <span className="yp-tag">BASIC PACKAGE</span>
            </div>
            <div className="yp-card-content">
              <span className="yp-meta">GANGOTRI DHAM</span>
              <h3>Gangotri Darshan Package</h3>
              <p>A pilgrimage travel option for visitors planning a Gangotri Temple darshan.</p>
              <div className="yp-price"><small>Package Price</small><strong>₹8,000-₹10,000</strong></div>
              <ul className="yp-list">
                <li>Accommodation (Standard Hotels)</li>
                <li>{"Meals (Breakfast & Dinner)"}</li>
                <li>Transfers (By Car/Bus)</li>
                <li>Local Sightseeing</li>
              </ul>
              <button className="yp-btn yp-open-booking" type="button" data-package="Gangotri Darshan Package" onClick={(e) => actions.openBooking(e, "Gangotri Darshan Package")}>
                Enquire Now
              </button>
            </div>
          </article>
          <article className="yp-card">
            <div className="yp-photo">
              <img src={"https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80"} alt="Mountain peaks under a clear sky" loading="lazy" />
              {" "}
              <span className="yp-tag">DELUXE PACKAGE</span>
            </div>
            <div className="yp-card-content">
              <span className="yp-meta">GANGOTRI DHAM</span>
              <h3>Gangotri Comfort Package</h3>
              <p>Plan your journey with accommodation and transport preferences in mind.</p>
              <div className="yp-price"><small>Package Price</small><strong>₹10,000-₹12,000</strong></div>
              <ul className="yp-list">
                <li>FlexAccommodation (Deluxe Hotels)</li>
                <li>Meals (All Meals)</li>
                <li>Transfers (By SUV/Deluxe Bus)</li>
                <li>Travel Insurance</li>
              </ul>
              <button className="yp-btn yp-open-booking" type="button" data-package="Gangotri Comfort Package" onClick={(e) => actions.openBooking(e, "Gangotri Comfort Package")}>
                Enquire Now
              </button>
            </div>
          </article>
          <article className="yp-card">
            <div className="yp-photo">
              <img src={"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80"} alt="Himalayan peaks" loading="lazy" />
              {" "}
              <span className="yp-tag">HELICOPTER PACKAGE</span>
            </div>
            <div className="yp-card-content">
              <span className="yp-meta">GANGOTRI DHAM</span>
              <h3>Gangotri Sightseeing Tour</h3>
              <p>Ask for a customised plan based on your available time and travel preferences.</p>
              <div className="yp-price"><small>Package Price</small><strong>₹10,000-₹12,000</strong></div>
              <ul className="yp-list">
                <li>Transfers (By Luxury SUV/Helicopter)</li>
                <li>Private Guide</li>
                <li>Personalized Darshan Arrangements</li>
                <li>Travel Insurance</li>
              </ul>
              <button className="yp-btn yp-open-booking" type="button" data-package="Gangotri Sightseeing Tour" onClick={(e) => actions.openBooking(e, "Gangotri Sightseeing Tour")}>
                Get a Quote
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
