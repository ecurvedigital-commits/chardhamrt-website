import { usePageActions } from '../../context/PageActions.jsx';

/* Converted from <section class="cd-section cd-dhams-section"> — used by: complete_chardham.html */
export default function CdDhamsSection() {
  const actions = usePageActions();

  return (
    <section className="cd-section cd-dhams-section">
      <div className="cd-container">
        <div className="cd-section-heading">
          <span className="cd-eyebrow">FOUR SACRED DESTINATIONS</span>
          <h2>Explore the Four Dhams</h2>
          <p>Discover the spiritual significance and Himalayan beauty of each pilgrimage destination.</p>
        </div>
        <div className="cd-dham-grid">
          <article className="cd-dham-card">
            <div className="cd-card-image">
              <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Yamunotri%20Temple.jpg?width=1000" alt="Yamunotri Temple" loading="lazy" />
              <span className="cd-card-number">01</span>
            </div>
            <div className="cd-card-body">
              <span className="cd-card-tag">FIRST DHAM</span>
              <h3>Yamunotri Dham</h3>
              <p>Visit the sacred temple dedicated to Goddess Yamuna in the beautiful Himalayas.</p>
              <a href="#cd-enquiry" data-destination="Yamunotri Dham" className="cd-text-link cd-book-link" onClick={(e) => actions.openBooking(e, "Yamunotri Dham")}>
                Plan Yamunotri Yatra →
              </a>
            </div>
          </article>
          <article className="cd-dham-card">
            <div className="cd-card-image">
              <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Gangotri%20temple.jpg?width=1000" alt="Gangotri Temple" loading="lazy" />
              <span className="cd-card-number">02</span>
            </div>
            <div className="cd-card-body">
              <span className="cd-card-tag">SECOND DHAM</span>
              <h3>Gangotri Dham</h3>
              <p>Experience the peaceful surroundings of Gangotri Temple and the holy Ganga.</p>
              <a href="#cd-enquiry" data-destination="Gangotri Dham" className="cd-text-link cd-book-link" onClick={(e) => actions.openBooking(e, "Gangotri Dham")}>
                Plan Gangotri Yatra →
              </a>
            </div>
          </article>
          <article className="cd-dham-card">
            <div className="cd-card-image">
              <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Kedarnath%20Temple.jpg?width=1000" alt="Kedarnath Temple" loading="lazy" />
              <span className="cd-card-number">03</span>
            </div>
            <div className="cd-card-body">
              <span className="cd-card-tag">THIRD DHAM</span>
              <h3>Kedarnath Dham</h3>
              <p>Seek blessings at the revered Shiva temple surrounded by Himalayan peaks.</p>
              <a href="#cd-enquiry" data-destination="Kedarnath Dham" className="cd-text-link cd-book-link" onClick={(e) => actions.openBooking(e, "Kedarnath Dham")}>
                Plan Kedarnath Yatra →
              </a>
            </div>
          </article>
          <article className="cd-dham-card">
            <div className="cd-card-image">
              <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Badrinath%20temple.jpg?width=1000" alt="Badrinath Temple" loading="lazy" />
              <span className="cd-card-number">04</span>
            </div>
            <div className="cd-card-body">
              <span className="cd-card-tag">FOURTH DHAM</span>
              <h3>Badrinath Dham</h3>
              <p>Visit the sacred abode of Lord Vishnu in the Alaknanda valley.</p>
              <a href="#cd-enquiry" data-destination="Badrinath Dham" className="cd-text-link cd-book-link" onClick={(e) => actions.openBooking(e, "Badrinath Dham")}>
                Plan Badrinath Yatra →
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
