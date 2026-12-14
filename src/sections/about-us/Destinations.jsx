import { usePageActions } from '../../context/PageActions.jsx';

/* Converted from <section class="destinations"> — used by: about_us.html */
export default function Destinations() {
  const actions = usePageActions();

  return (
    <section className="destinations">
      <div className="container">
        <div className="section-intro">
          <span className="section-label">Explore the Sacred Himalayas</span>
          <h2 className="section-title">The Four Sacred <span>Dhams</span></h2>
          <p className="section-description">
            Each destination has its own spiritual importance and breathtaking Himalayan surroundings.
          </p>
        </div>
        <div className="destination-grid">
          <article className="destination-card">
            <img src={"https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=700&q=80"} alt="Kedarnath pilgrimage region" loading="lazy" />
            <div className="destination-body">
              <h3>Kedarnath</h3>
              <p>Visit the sacred shrine of Lord Shiva amid the magnificent Garhwal Himalayas.</p>
              <button type="button" className="ca-btn" data-open-booking="" data-package="Kedarnath Dham" onClick={(e) => actions.openBooking(e, "Kedarnath Dham")}>
                {" "}
                Book Enquiry →
                {" "}
              </button>
            </div>
          </article>
          <article className="destination-card">
            <img src={"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=80"} alt="Badrinath Himalayan scenery" loading="lazy" />
            <div className="destination-body">
              <h3>Badrinath</h3>
              <p>Experience the spiritual atmosphere of the revered shrine dedicated to Lord Vishnu.</p>
              <button type="button" className="ca-btn" data-open-booking="" data-package="Badrinath Dham" onClick={(e) => actions.openBooking(e, "Badrinath Dham")}>
                {" "}
                Book Enquiry →
                {" "}
              </button>
            </div>
          </article>
          <article className="destination-card">
            <img src={"https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=700&q=80"} alt="Mountain landscape for Yamunotri travel" loading="lazy" />
            <div className="destination-body">
              <h3>Yamunotri</h3>
              <p>Discover the sacred origin of the Yamuna River in a peaceful mountain setting.</p>
              <button type="button" className="ca-btn" data-open-booking="" data-package="Yamunotri Dham" onClick={(e) => actions.openBooking(e, "Yamunotri Dham")}>
                {" "}
                Book Enquiry →
                {" "}
              </button>
            </div>
          </article>
          <article className="destination-card">
            <img src={"https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=700&q=80"} alt="Gangotri region mountain landscape" loading="lazy" />
            <div className="destination-body">
              <h3>Gangotri</h3>
              <p>Explore the sacred region associated with the holy River Ganga.</p>
              <button type="button" className="ca-btn" data-open-booking="" data-package="Gangotri Dham" onClick={(e) => actions.openBooking(e, "Gangotri Dham")}>
                {" "}
                Book Enquiry →
                {" "}
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
