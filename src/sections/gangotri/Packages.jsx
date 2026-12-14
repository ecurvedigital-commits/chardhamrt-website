import { usePageActions } from '../../context/PageActions.jsx';

/* Converted from <section class="section packages"> — used by: gangotri.html */
export default function Packages() {
  const actions = usePageActions();

  return (
    <section className="section packages" id="packages">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">SELECT YOUR PACKAGE</span>
            <h2>Gangotri Yatra <span>Packages</span></h2>
          </div>
          <p>
            Explore our Gangotri Dham travel packages with comfortable transportation, accommodation options and pilgrimage planning assistance.
          </p>
        </div>
        <div className="package-grid">
          {/* Package 1 */}
          <article className="package-card">
            <div className="package-image">
              <img src={"https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=85"} alt="Gangotri Dham Himalayan pilgrimage" loading="lazy" />
              {" "}
              <span className="package-label"> BASIC PACKAGE </span>
            </div>
            <div className="package-body">
              <span className="package-meta"> 03 DAYS / 02 NIGHTS </span>
              <h3>Gangotri Darshan Package</h3>
              <p className="package-desc">
                A convenient pilgrimage package for devotees planning Gangotri Temple darshan with road transfers and accommodation.
              </p>
              <div className="price-block">
                <span className="price-caption"> Package Price </span>
                <div className="price">₹6,000-₹8,000 <small>/ person</small></div>
              </div>
              <div className="inclusions">
                <div><b>✓</b> Accommodation (Standard Hotels)</div>
                <div><b>✓</b> {"Meals (Breakfast & Dinner)"}</div>
                <div><b>✓</b> Transfers (By Car/Bus)</div>
                <div><b>✓</b> Local Sightseeing</div>
                <div><b>✓</b> Basic Darshan Arrangements</div>
              </div>
              <button className="btn open-booking" type="button" data-package="Gangotri Darshan Package" onClick={(e) => actions.openBooking(e, "Gangotri Darshan Package")}>
                {" "}
                View Package ↗
                {" "}
              </button>
            </div>
          </article>
          {/* Package 2 */}
          <article className="package-card popular">
            <span className="popular-label"> POPULAR PACKAGE </span>
            <div className="package-image">
              <img src={"https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=85"} alt="Scenic mountain valley during Gangotri Yatra" loading="lazy" />
              {" "}
              <span className="package-label"> DELUXE PACKAGE </span>
            </div>
            <div className="package-body">
              <span className="package-meta"> 04 DAYS / 03 NIGHTS </span>
              <h3>Gangotri Comfort Package</h3>
              <p className="package-desc">
                Enjoy a comfortable Gangotri pilgrimage with a relaxed itinerary, planned road transfers and additional time for rest.
              </p>
              <div className="price-block">
                <span className="price-caption"> Package Price </span>
                <div className="price">₹8, 000-₹10, 000 <small>/ person</small></div>
              </div>
              <div className="inclusions">
                <div><b>✓</b> Accommodation (Deluxe Hotels)</div>
                <div><b>✓</b> Meals (All Meals)</div>
                <div><b>✓</b> Transfers (By SUV/Deluxe Bus)</div>
                <div><b>✓</b> Local Sightseeing</div>
                <div><b>✓</b> VIP Darshan Arrangements</div>
                <div><b>✓</b> Travel Insurance</div>
              </div>
              <button className="btn open-booking" type="button" data-package="Gangotri Comfort Package" onClick={(e) => actions.openBooking(e, "Gangotri Comfort Package")}>
                {" "}
                Book This Package ↗
                {" "}
              </button>
            </div>
          </article>
          {/* Package 3 */}
          <article className="package-card">
            <div className="package-image">
              <img src={"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=85"} alt="Mountain scenery on the Gangotri sightseeing route" loading="lazy" />
              {" "}
              <span className="package-label"> HELICOPTER PACKAGE </span>
            </div>
            <div className="package-body">
              <span className="package-meta"> ITINERARY AS SELECTED </span>
              <h3>Gangotri Sightseeing Tour</h3>
              <p className="package-desc">
                Discover Gangotri Dham and nearby attractions such as Harsil Valley and Bhagirathi river viewpoints, subject to your itinerary and conditions.
              </p>
              <div className="price-block">
                <span className="price-caption"> Package Price </span>
                <div className="price">₹15,000-₹30,000 <small>/ person</small></div>
              </div>
              <div className="inclusions">
                <div><b>✓</b> Transfers (By Luxury SUV/Helicopter)</div>
                <div><b>✓</b> Private Guide</div>
                <div><b>✓</b> Personalized Darshan Arrangements</div>
                <div><b>✓</b> Travel Insurance</div>
                <div><b>✓</b> Helicopter Transfers between Dhams</div>
                <div><b>✓</b> Meals (All Meals)</div>
              </div>
              <button className="btn open-booking" type="button" data-package="Gangotri Sightseeing Tour" onClick={(e) => actions.openBooking(e, "Gangotri Sightseeing Tour")}>
                {" "}
                Check Package ↗
                {" "}
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
