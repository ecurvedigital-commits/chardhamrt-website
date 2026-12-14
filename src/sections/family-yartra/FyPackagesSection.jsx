import { usePageActions } from '../../context/PageActions.jsx';

/* Converted from <section class="fy-section fy-packages-section"> — used by: family_yartra.html */
export default function FyPackagesSection() {
  const actions = usePageActions();

  return (
    <section className="fy-section fy-packages-section" id="family-packages">
      <div className="fy-container">
        <div className="fy-heading">
          <div>
            <span className="fy-kicker">FIND YOUR PERFECT GETAWAY</span>
            <h2>Explore Our <span>Family Packages</span></h2>
          </div>
          <p>
            From spiritual journeys to scenic holidays, discover travel options that can be customised to suit your family.
          </p>
        </div>
        <div className="fy-grid">
          <article className="fy-card">
            <div className="fy-photo">
              <img src={"https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80"} alt="Himalayan landscape for a spiritual family pilgrimage" loading="lazy" />
              {" "}
              <span className="fy-tag">SPIRITUAL JOURNEY</span>
            </div>
            <div className="fy-card-content">
              <span className="fy-meta">FAMILY PILGRIMAGE</span>
              <h3>Family Char Dham Yatra</h3>
              <p>
                Plan a meaningful family pilgrimage through the sacred destinations of Uttarakhand with a customised itinerary.
              </p>
              <div className="fy-price"><small>Package price</small> <strong>Request Quote</strong></div>
              <ul className="fy-list">
                <li>Personalised travel itinerary</li>
                <li>Transport planning assistance</li>
                <li>Accommodation coordination</li>
                <li>Travel schedule guidance</li>
              </ul>
              <button type="button" className="fy-btn fy-open-booking" data-package="Family Char Dham Yatra" onClick={(e) => actions.openBooking(e, "Family Char Dham Yatra")}>
                {" "}
                Enquire Now
                {" "}
                <span className="fy-arrow">↗</span>
                {" "}
              </button>
            </div>
          </article>
          <article className="fy-card">
            <div className="fy-photo">
              <img src={"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80"} alt="Scenic Himalayan mountains for a family getaway" loading="lazy" />
              {" "}
              <span className="fy-tag">MOUNTAIN ESCAPE</span>
            </div>
            <div className="fy-card-content">
              <span className="fy-meta">NATURE AND ADVENTURE</span>
              <h3>Family Himalayan Tour</h3>
              <p>
                Enjoy beautiful mountain scenery, selected attractions and a travel schedule designed around your preferences.
              </p>
              <div className="fy-price"><small>Package price</small> <strong>Request Quote</strong></div>
              <ul className="fy-list">
                <li>Scenic sightseeing options</li>
                <li>Family transport choices</li>
                <li>Accommodation planning</li>
                <li>Flexible trip duration</li>
              </ul>
              <button type="button" className="fy-btn fy-open-booking" data-package="Family Himalayan Tour" onClick={(e) => actions.openBooking(e, "Family Himalayan Tour")}>
                {" "}
                Enquire Now
                {" "}
                <span className="fy-arrow">↗</span>
                {" "}
              </button>
            </div>
          </article>
          <article className="fy-card">
            <div className="fy-photo">
              <img src={"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80"} alt="Scenic holiday destination for a family vacation" loading="lazy" />
              {" "}
              <span className="fy-tag">YOUR OWN ADVENTURE</span>
            </div>
            <div className="fy-card-content">
              <span className="fy-meta">PERSONALISED HOLIDAY</span>
              <h3>Custom Family Holiday</h3>
              <p>
                Choose your preferred destination, travel duration and activities for a holiday that suits your family.
              </p>
              <div className="fy-price"><small>Package price</small> <strong>Request Quote</strong></div>
              <ul className="fy-list">
                <li>Destination of your choice</li>
                <li>Custom sightseeing plan</li>
                <li>Group-size-based planning</li>
                <li>Personalised quotation</li>
              </ul>
              <button type="button" className="fy-btn fy-open-booking" data-package="Custom Family Holiday" onClick={(e) => actions.openBooking(e, "Custom Family Holiday")}>
                {" "}
                Get a Quote
                {" "}
                <span className="fy-arrow">↗</span>
                {" "}
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
