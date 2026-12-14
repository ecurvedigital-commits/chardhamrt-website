import { usePageActions } from '../../context/PageActions.jsx';

/* Converted from <section class="purpose"> — used by: about_us.html */
export default function Purpose() {
  const actions = usePageActions();

  return (
    <section className="purpose">
      <div className="container">
        <div className="section-intro">
          <span className="section-label">What Guides Us</span>
          <h2 className="section-title">{"Our Mission, Vision &"} <span>Values</span></h2>
          <p className="section-description">
            We want pilgrims to approach their journey with confidence, clarity and a deeper connection to the spiritual heritage of the Himalayas.
          </p>
        </div>
        <div className="purpose-grid">
          <article className="purpose-card">
            <div className="icon-box"><i className="fa-solid fa-bullseye"></i></div>
            <h3>Our Mission</h3>
            <p>
              To simplify Char Dham Yatra planning by helping travellers understand their options and choose arrangements suited to their needs.
            </p>
            <button type="button" className="ca-btn" data-open-booking="" data-package="Char Dham Yatra" onClick={(e) => actions.openBooking(e, "Char Dham Yatra")}>
              {" "}
              Enquire Now →
              {" "}
            </button>
          </article>
          <article className="purpose-card">
            <div className="icon-box"><i className="fa-solid fa-arrows-to-dot"></i></div>
            <h3>Our Vision</h3>
            <p>
              To become a trusted travel resource for pilgrims seeking meaningful and well-planned journeys through Uttarakhand's sacred destinations.
            </p>
            <button type="button" className="ca-btn" data-open-booking="" data-package="Custom Tour" onClick={(e) => actions.openBooking(e, "Custom Tour")}>
              {" "}
              Plan a Trip →
              {" "}
            </button>
          </article>
          <article className="purpose-card">
            <div className="icon-box"><i className="fa-solid fa-heart"></i></div>
            <h3>Our Values</h3>
            <p>
              We value respectful service, transparent communication, thoughtful planning and the spiritual significance of every pilgrimage.
            </p>
            <button type="button" className="ca-btn" data-open-booking="" data-package="Family Yatra" onClick={(e) => actions.openBooking(e, "Family Yatra")}>
              {" "}
              Family Enquiry →
              {" "}
            </button>
          </article>
        </div>
      </div>
    </section>
  );
}
