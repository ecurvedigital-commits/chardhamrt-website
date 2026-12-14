import { usePageActions } from '../../context/PageActions.jsx';

/* Converted from <section class="yp-section"> — used by: keder_gangotri.html */
export default function AboutYatra() {
  const actions = usePageActions();

  return (
    <section className="yp-section" id="about-yatra">
      <div className="yp-container yp-intro-grid">
        <div className="yp-intro-image">
          <img src={"https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1100&q=85"} alt="Himalayan mountain landscape" loading="lazy" />
        </div>
        <div className="yp-intro-text">
          <span className="yp-kicker">DISCOVER UTTARAKHAND</span>
          <h2>A Spiritual Journey to <span>{"Kedarnath & Gangotri"}</span></h2>
          <p>
            Kedarnath Temple, dedicated to Lord Shiva, is a revered pilgrimage destination in the Himalayas. Gangotri Temple is associated with Goddess Ganga and the sacred origins of the Ganges.
          </p>
          <p>
            A combined journey needs careful planning because travel distances, mountain roads, weather and temple schedules can affect your itinerary.
          </p>
          <div className="yp-intro-points">
            <div className="yp-intro-point">Kedarnath Temple Darshan</div>
            <div className="yp-intro-point">Gangotri Temple Darshan</div>
            <div className="yp-intro-point">Travel Route Assistance</div>
            <div className="yp-intro-point">Accommodation Planning</div>
          </div>
          <div style={{ marginTop: "24px" }}>
            <button type="button" className="yp-btn yp-open-booking" data-package="Combined Kedarnath and Gangotri Yatra" onClick={(e) => actions.openBooking(e, "Combined Kedarnath and Gangotri Yatra")}>
              Plan Your Yatra
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
