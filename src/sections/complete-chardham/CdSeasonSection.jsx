import { usePageActions } from '../../context/PageActions.jsx';

/* Converted from <section class="cd-section cd-season-section"> — used by: complete_chardham.html */
export default function CdSeasonSection() {
  const actions = usePageActions();

  return (
    <section className="cd-section cd-season-section">
      <div className="cd-container cd-season-layout">
        <div>
          <span className="cd-eyebrow">PLAN AHEAD</span>
          <h2>Best Time to Plan Char Dham Yatra</h2>
          <p>
            Temples generally operate seasonally. Opening and closing dates change each year, and access may be affected by weather or official restrictions.
          </p>
          <p>
            Before travelling, verify temple dates, registration requirements, road conditions and weather advisories through official sources.
          </p>
          <button type="button" className="cd-btn cd-btn-primary cd-package-btn" data-package="Travel Dates Enquiry" onClick={(e) => actions.openBooking(e, "Travel Dates Enquiry")}>
            Ask About Travel Dates
          </button>
        </div>
        <div className="cd-season-card">
          <div className="cd-season-row"><span>Spring</span><strong>Opening period varies</strong></div>
          <div className="cd-season-row"><span>Summer</span><strong>Popular travel period</strong></div>
          <div className="cd-season-row"><span>Monsoon</span><strong>Check weather alerts</strong></div>
          <div className="cd-season-row"><span>Autumn</span><strong>Check closing dates</strong></div>
          <p>These are general seasonal descriptions, not confirmation that a temple or route is open.</p>
        </div>
      </div>
    </section>
  );
}
