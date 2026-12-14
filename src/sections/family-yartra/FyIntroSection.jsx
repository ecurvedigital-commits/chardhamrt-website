import { usePageActions } from '../../context/PageActions.jsx';

/* Converted from <section class="fy-section fy-intro-section"> — used by: family_yartra.html */
export default function FyIntroSection() {
  const actions = usePageActions();

  return (
    <section className="fy-section fy-intro-section" id="about-family-yatra">
      <div className="fy-container fy-intro-grid">
        <div className="fy-intro-visual">
          <div className="fy-intro-image">
            <img src={"https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1100&q=85"} alt="Peaceful landscape for a family holiday" loading="lazy" />
          </div>
          <div className="fy-intro-note">
            <strong>Every journey becomes special when shared.</strong>
            {" "}
            <small>Discover destinations and create lasting memories together.</small>
          </div>
        </div>
        <div className="fy-intro-text">
          <span className="fy-kicker">MORE THAN JUST A HOLIDAY</span>
          <h2>Make Every Family Trip <span>Meaningful</span></h2>
          <p>
            Family travel is about spending quality time together, exploring new places and creating memories that last. From spiritual journeys to mountain getaways, the right travel plan can help make the experience more enjoyable.
          </p>
          <p>
            Share your travel dates, starting location, group size and preferred destinations. We can help you explore suitable arrangements based on your family's preferences and budget.
          </p>
          <div className="fy-points">
            <div className="fy-point">Personalised Itineraries</div>
            <div className="fy-point">Flexible Travel Plans</div>
            <div className="fy-point">Accommodation Options</div>
            <div className="fy-point">Custom Package Enquiries</div>
          </div>
          <button type="button" className="fy-btn fy-open-booking" data-package="Family Yatra Custom Package" onClick={(e) => actions.openBooking(e, "Family Yatra Custom Package")}>
            {" "}
            Start Planning
            {" "}
            <span className="fy-arrow">↗</span>
            {" "}
          </button>
        </div>
      </div>
    </section>
  );
}
