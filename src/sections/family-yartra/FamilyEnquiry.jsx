import { usePageActions } from '../../context/PageActions.jsx';

/* Converted from <section class="fy-section"> — used by: family_yartra.html */
export default function FamilyEnquiry() {
  const actions = usePageActions();

  return (
    <section className="fy-section" id="family-enquiry">
      <div className="fy-container">
        <div className="fy-cta">
          <div className="fy-cta-content">
            <span className="fy-kicker">YOUR NEXT FAMILY STORY STARTS HERE</span>
            <h2>Let's Plan Something Special</h2>
            <p>
              Tell us where you want to go, when you want to travel and how many family members are joining. Enquire about a suitable package.
            </p>
          </div>
          <button type="button" className="fy-btn fy-open-booking" data-package="Family Yatra Custom Package" onClick={(e) => actions.openBooking(e, "Family Yatra Custom Package")}>
            {" "}
            Plan My Family Trip
            {" "}
            <span className="fy-arrow">↗</span>
            {" "}
          </button>
        </div>
      </div>
    </section>
  );
}
