import { usePageActions } from '../../context/PageActions.jsx';

/* Converted from <section class="cd-section cd-packages-section"> — used by: complete_chardham.html */
export default function CdPackagesSection() {
  const actions = usePageActions();

  return (
    <section className="cd-section cd-packages-section" id="cd-packages">
      <div className="cd-container">
        <div className="cd-section-heading">
          <span className="cd-eyebrow">FIND YOUR PERFECT JOURNEY</span>
          <h2>Char Dham Yatra Packages</h2>
          <p>Choose a pilgrimage package and request a customised itinerary for your travel dates.</p>
        </div>
        <div className="cd-package-grid">
          <article className="cd-package-card">
            <div className="cd-package-image">
              <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Kedarnath%20Temple.jpg?width=1000" alt="Do Dham Yatra" loading="lazy" />
              <span className="cd-package-badge">BASIC PACKAGS</span>
            </div>
            <div className="cd-package-content">
              <div className="cd-package-meta"><span>Do Dham</span><span>Flexible duration</span></div>
              <h3>{"Kedarnath & Badrinath Yatra"}</h3>
              <p>Visit two of Uttarakhand's most renowned pilgrimage destinations.</p>
              <ul className="cd-package-features">
                <li>Accommodation (Standard Hotels)</li>
                <li>{"Meals (Breakfast & Dinner)"}</li>
                <li>Transfers (By Car/Bus)</li>
                <li>Local Sightseeing</li>
                <li>Basic Darshan Arrangements</li>
              </ul>
              <div className="cd-package-bottom">
                <div><small>Package price(Approx.)</small><strong>₹30,000 - ₹40,000</strong></div>
                <div><small>Duration</small><strong>10-12 Days</strong></div>
                <button type="button" className="cd-btn cd-btn-primary cd-package-btn" data-package={"Kedarnath & Badrinath Do Dham"} onClick={(e) => actions.openBooking(e, "Kedarnath & Badrinath Do Dham")}>
                  Enquire
                </button>
              </div>
            </div>
          </article>
          <article className="cd-package-card">
            <div className="cd-package-image">
              <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Badrinath%20temple.jpg?width=1000" alt="Complete Char Dham Yatra" loading="lazy" />
              <span className="cd-package-badge">DELUX PACKAGAS</span>
            </div>
            <div className="cd-package-content">
              <div className="cd-package-meta"><span>Four Dhams</span><span>Multi-day trip</span></div>
              <h3>Complete Char Dham Yatra</h3>
              <p>Explore all four sacred Dhams on one carefully planned pilgrimage.</p>
              <ul className="cd-package-features">
                <li>Accommodation (Deluxe Hotels)</li>
                <li>Meals (All Meals)</li>
                <li>Transfers (By SUV/Deluxe Bus)</li>
                <li>Local Sightseeing</li>
                <li>VIP Darshan Arrangements</li>
                <li>Travel Insurance</li>
              </ul>
              <div className="cd-package-bottom">
                <div><small>Package price(Approx.)</small><strong>₹50,000 - ₹70,000</strong></div>
                <div><small>Duration</small><strong>10-12 Days</strong></div>
                <button type="button" className="cd-btn cd-btn-primary cd-package-btn" data-package="Complete Char Dham Yatra" onClick={(e) => actions.openBooking(e, "Complete Char Dham Yatra")}>
                  Enquire
                </button>
              </div>
            </div>
          </article>
          <article className="cd-package-card">
            <div className="cd-package-image">
              <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Kedarnath%20shrine.jpg?width=1000" alt="Kedarnath helicopter yatra" loading="lazy" />
              <span className="cd-package-badge">HELICOPTER PACKAGS</span>
            </div>
            <div className="cd-package-content">
              <div className="cd-package-meta">
                <span>Helicopter</span>
                <span>Availability dependent</span>
              </div>
              <h3>Chardham Helicopter Yatra</h3>
              <p>Explore helicopter travel options, subject to operational availability.</p>
              <ul className="cd-package-features">
                <li>Helicopter Transfers between Dhams</li>
                <li>Accommodation (Premium Lodges)</li>
                <li>Meals (All Meals)</li>
                <li>VIP Darshan</li>
                <li>Travel Insurance</li>
              </ul>
              <div className="cd-package-bottom">
                <div><small>Package price(Approx.)</small><strong>₹1,50,000 - ₹2,00,000</strong></div>
                <div><small>Duration</small><strong>6-8 Days</strong></div>
                <button type="button" className="cd-btn cd-btn-primary cd-package-btn" data-package="Kedarnath Helicopter Yatra" onClick={(e) => actions.openBooking(e, "Kedarnath Helicopter Yatra")}>
                  Enquire
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
