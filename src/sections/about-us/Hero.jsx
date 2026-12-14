import { usePageActions } from '../../context/PageActions.jsx';

/* Converted from <section class="hero"> — used by: about_us.html */
export default function Hero() {
  const actions = usePageActions();

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <span className="section-label">Welcome to ChardhamRT</span>
          <h1>Your Sacred Journey to the <span>Char Dham</span></h1>
          <p>
            Discover the spiritual beauty of Uttarakhand with a journey centred around devotion, thoughtful planning and unforgettable Himalayan experiences.
          </p>
          <button type="button" className="ca-btn" data-open-booking="" data-package="Char Dham Yatra" onClick={(e) => actions.openBooking(e, "Char Dham Yatra")}>
            {" "}
            Plan Your Yatra
            {" "}
            <span>→</span>
            {" "}
          </button>
          <div className="breadcrumb"><a href="/">Home</a> {"/   About Us"}</div>
        </div>
      </div>
    </section>
  );
}
