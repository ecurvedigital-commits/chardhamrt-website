import { usePageActions } from '../../context/PageActions.jsx';

/* Converted from <section class="cd-section"> — used by: complete_chardham.html */
export default function CdItinerary() {
  const actions = usePageActions();

  return (
    <section className="cd-section" id="cd-itinerary">
      <div className="cd-container">
        <div className="cd-section-heading">
          <span className="cd-eyebrow">PLAN YOUR ROUTE</span>
          <h2>Suggested Char Dham Itinerary</h2>
          <p>This is a sample route. Actual travel duration depends on road, weather and temple schedules.</p>
        </div>
        <div className="cd-itinerary-layout">
          <div className="cd-itinerary-list">
            <article className="cd-itinerary-item">
              <span className="cd-day">DAY 01</span>
              <div>
                <h3>Arrival in Haridwar or Dehradun</h3>
                <p>Meet your travel provider and prepare for the Himalayan journey.</p>
              </div>
            </article>
            <article className="cd-itinerary-item">
              <span className="cd-day">DAY 02</span>
              <div>
                <h3>Travel Towards Yamunotri</h3>
                <p>Drive towards the designated base for Yamunotri and stay overnight as planned.</p>
              </div>
            </article>
            <article className="cd-itinerary-item">
              <span className="cd-day">DAY 03</span>
              <div>
                <h3>Yamunotri Darshan</h3>
                <p>Visit Yamunotri subject to weather, route access and temple operations.</p>
              </div>
            </article>
            <article className="cd-itinerary-item">
              <span className="cd-day">DAY 04</span>
              <div>
                <h3>Gangotri Dham</h3>
                <p>Continue towards Gangotri and arrange temple darshan according to local conditions.</p>
              </div>
            </article>
            <article className="cd-itinerary-item">
              <span className="cd-day">DAY 05–06</span>
              <div>
                <h3>Kedarnath Dham</h3>
                <p>Plan your trek or separately arranged helicopter service, subject to availability.</p>
              </div>
            </article>
            <article className="cd-itinerary-item">
              <span className="cd-day">DAY 07–08</span>
              <div>
                <h3>Badrinath Dham</h3>
                <p>Continue to Badrinath for darshan and nearby sightseeing when possible.</p>
              </div>
            </article>
            <article className="cd-itinerary-item">
              <span className="cd-day">FINAL DAY</span>
              <div>
                <h3>Return Journey</h3>
                <p>Return to your selected drop-off location according to the confirmed plan.</p>
              </div>
            </article>
          </div>
          <aside className="cd-itinerary-note">
            <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Badrinath%20temple.jpg?width=900" alt="Badrinath Temple" loading="lazy" />
            <div className="cd-itinerary-note-body">
              <span className="cd-eyebrow">TRAVEL TIP</span>
              <h3>Allow Time for the Mountains</h3>
              <p>Keep buffer days for weather, road closures, acclimatisation and darshan arrangements.</p>
              <button type="button" className="cd-btn cd-btn-primary cd-package-btn" data-package="Customised Char Dham Yatra" onClick={(e) => actions.openBooking(e, "Customised Char Dham Yatra")}>
                Customise My Itinerary
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
