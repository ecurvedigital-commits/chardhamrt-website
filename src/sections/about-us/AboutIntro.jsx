import { usePageActions } from '../../context/PageActions.jsx';

/* Converted from <section class="about-intro"> — used by: about_us.html */
export default function AboutIntro() {
  const actions = usePageActions();

  return (
    <section className="about-intro" id="about-story">
      <div className="container">
        <div className="two-column">
          <div className="image-wrap">
            <img className="about-image" src={"https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1000&q=85"} alt="Himalayan mountain landscape" loading="lazy" />
          </div>
          <div>
            <span className="section-label">About ChardhamRT</span>
            <h2 className="section-title">Making Your Spiritual Journey <span>Meaningful</span></h2>
            <p className="section-description">
              At ChardhamRT, we understand that a Char Dham Yatra is more than a holiday. It is a personal journey of faith, devotion and spiritual discovery.
            </p>
            <p className="section-description">
              Our aim is to help pilgrims explore travel options and plan their Uttarakhand pilgrimage with clear information and thoughtful assistance. Whether you are travelling with family, senior citizens or a group, we want to make the planning process simpler.
            </p>
            <ul className="check-list">
              <li>
                <span className="check-icon">✓</span>
                {" "}
                <span>Travel options based on your itinerary and preferences.</span>
              </li>
              <li>
                <span className="check-icon">✓</span>
                {" "}
                <span>Information about destinations and travel arrangements.</span>
              </li>
              <li>
                <span className="check-icon">✓</span>
                {" "}
                <span>Options for family pilgrimages and group travel.</span>
              </li>
            </ul>
            <button type="button" className="ca-btn" data-open-booking="" data-package="Char Dham Yatra" onClick={(e) => actions.openBooking(e, "Char Dham Yatra")}>
              {" "}
              Plan Your Journey →
              {" "}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
