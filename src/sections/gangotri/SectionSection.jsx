import { usePageActions } from '../../context/PageActions.jsx';

/* Converted from <section class="section"> — used by: gangotri.html */
export default function SectionSection() {
  const actions = usePageActions();

  return (
    <section className="section">
      <div className="container">
        <div className="cta">
          <div>
            <span className="eyebrow"> YOUR JOURNEY STARTS HERE </span>
            <h2>Ready to plan your Gangotri Yatra?</h2>
            <p>
              Experience the sacred beauty of Gangotri Dham. Share your preferred travel dates and get a customised pilgrimage package quotation.
            </p>
          </div>
          <button type="button" className="btn open-booking" data-package="Gangotri Dham" onClick={(e) => actions.openBooking(e, "Gangotri Dham")}>
            {" "}
            Get a Custom Quote ↗
            {" "}
          </button>
        </div>
      </div>
    </section>
  );
}
