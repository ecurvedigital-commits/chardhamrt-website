import { usePageActions } from '../../context/PageActions.jsx';

/* Converted from <section class="yp-section"> — used by: keder_gangotri.html */
export default function YatraEnquiry() {
  const actions = usePageActions();

  return (
    <section className="yp-section" id="yatra-enquiry">
      <div className="yp-container">
        <div className="yp-cta">
          <div>
            <span className="yp-kicker">START PLANNING</span>
            <h2>Ready to Plan Your Yatra?</h2>
            <p>
              Share your travel dates and preferences to request a personalised Kedarnath Gangotri package quotation.
            </p>
          </div>
          <button type="button" className="yp-btn yp-open-booking" data-package="Combined Kedarnath and Gangotri Yatra" onClick={(e) => actions.openBooking(e, "Combined Kedarnath and Gangotri Yatra")}>
            Book Your Yatra ↗
          </button>
        </div>
      </div>
    </section>
  );
}
