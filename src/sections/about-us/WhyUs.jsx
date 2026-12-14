import { usePageActions } from '../../context/PageActions.jsx';

/* Converted from <section class="why-us"> — used by: about_us.html */
export default function WhyUs() {
  const actions = usePageActions();

  return (
    <section className="why-us">
      <div className="container">
        <div className="two-column">
          <div>
            <span className="section-label">The ChardhamRT Approach</span>
            <h2 className="section-title">Why Plan Your Yatra <span>With Us?</span></h2>
            <p className="section-description">
              Every pilgrimage has different requirements. We focus on helping you understand your options before beginning your journey.
            </p>
            <button type="button" className="ca-btn" data-open-booking="" data-package="Char Dham Yatra" onClick={(e) => actions.openBooking(e, "Char Dham Yatra")}>
              {" "}
              Talk to Our Team →
              {" "}
            </button>
          </div>
          <div className="why-grid">
            <div className="why-card">
              <div className="icon-box"><i className="fa-solid fa-person"></i></div>
              <div>
                <h3>Personalised Planning</h3>
                <p>Explore itinerary options based on your dates, group and preferences.</p>
              </div>
            </div>
            <div className="why-card">
              <div className="icon-box"><i className="fa-solid fa-suitcase"></i></div>
              <div>
                <h3>Travel Guidance</h3>
                <p>Get useful information to help prepare for your pilgrimage.</p>
              </div>
            </div>
            <div className="why-card">
              <div className="icon-box"><i className="fa-solid fa-children"></i></div>
              <div>
                <h3>Family Travel Options</h3>
                <p>Explore arrangements suitable for families and different age groups.</p>
              </div>
            </div>
            <div className="why-card">
              <div className="icon-box"><i className="fa-solid fa-heart"></i></div>
              <div>
                <h3>Traveller-Focused Service</h3>
                <p>We aim to keep communication and trip planning straightforward.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
