import { usePageActions } from '../../context/PageActions.jsx';

/* Converted from <section class="section"> — used by: yamunotri.html */
export default function SectionSection() {
  const actions = usePageActions();

  return (
    <section className="section">
      <div className="container">
        <div className="cta">
          <div>
            <span className="eyebrow"> YOUR JOURNEY STARTS HERE </span>
            <h2>Ready to plan your Yamunotri Yatra?</h2>
            <p>
              Experience the spiritual beauty of Yamunotri Dham. Tell us your preferred travel dates and get a personalised pilgrimage package quotation.
            </p>
          </div>
          <button type="button" className="btn open-booking" data-package="Yamunotri Dham" onClick={(e) => actions.openBooking(e, "Yamunotri Dham")}>
            {" "}
            Get a Custom Quote ↗
            {" "}
          </button>
        </div>
      </div>
    </section>
  );
}
