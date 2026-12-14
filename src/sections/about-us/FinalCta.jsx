import { usePageActions } from '../../context/PageActions.jsx';

/* Converted from <section class="final-cta"> — used by: about_us.html */
export default function FinalCta() {
  const actions = usePageActions();

  return (
    <section className="final-cta" id="contact">
      <div className="container">
        <div className="cta-inner">
          <div>
            <span className="section-label">Your Journey Begins Here</span>
            <h2>Ready to Plan Your Char Dham Yatra?</h2>
            <p>Tell us about your travel dates, group size and itinerary requirements.</p>
          </div>
          <div className="cta-actions">
            <button type="button" className="ca-btn" data-open-booking="" data-package="Char Dham Yatra" onClick={(e) => actions.openBooking(e, "Char Dham Yatra")}>
              {" "}
              Contact Us →
              {" "}
            </button>
            {" "}
            <button type="button" className="ca-btn ca-btn-outline" data-open-booking="" data-package="Custom Tour" onClick={(e) => actions.openBooking(e, "Custom Tour")}>
              {" "}
              Explore Packages
              {" "}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
