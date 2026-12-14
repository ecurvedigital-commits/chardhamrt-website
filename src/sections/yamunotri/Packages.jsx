import { usePageActions } from '../../context/PageActions.jsx';

/* Converted from <section class="section packages"> — used by: yamunotri.html */
export default function Packages() {
  const actions = usePageActions();

  return (
    <section className="section packages" id="packages">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">SELECT YOUR PACKAGE</span>
            <h2>Yamunotri Yatra <span>Packages</span></h2>
          </div>
          <p>
            Choose a suitable Yamunotri pilgrimage package with travel planning, accommodation options and assistance for your sacred journey.
          </p>
        </div>
        <div className="package-grid">
          {/* Package 1 */}
          <article className="package-card">
            <div className="package-image">
              <img src={"https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=85"} alt="Himalayan landscape for Yamunotri pilgrimage" loading="lazy" />
              {" "}
              <span className="package-label"> BASIC PACKAGE </span>
            </div>
            <div className="package-body">
              <span className="package-meta"> 03 DAYS / 02 NIGHTS </span>
              <h3>Yamunotri Darshan Package</h3>
              <p className="package-desc">
                Plan your Yamunotri Temple visit with road travel arrangements, accommodation options and pilgrimage guidance.
              </p>
              <div className="price-block">
                <span className="price-caption"> Package price </span>
                <div className="price">₹6,000-₹8,000 <small>/ person</small></div>
              </div>
              <div className="inclusions">
                <div><b>✓</b> Accommodation (Standard Hotels)</div>
                <div><b>✓</b> {"Meals (Breakfast & Dinner)"}</div>
                <div><b>✓</b> Transfers (By Car/Bus)</div>
                <div><b>✓</b> Local Sightseeing</div>
                <div><b>✓</b> Basic Darshan Arrangements</div>
              </div>
              <button className="btn open-booking" type="button" data-package="Yamunotri Darshan Package" onClick={(e) => actions.openBooking(e, "Yamunotri Darshan Package")}>
                {" "}
                View Package ↗
                {" "}
              </button>
            </div>
          </article>
          {/* Package 2 */}
          <article className="package-card popular">
            <span className="popular-label"> POPULAR OPTION </span>
            <div className="package-image">
              <img src={"https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=85"} alt="Scenic Himalayan valley on a pilgrimage route" loading="lazy" />
              {" "}
              <span className="package-label"> DELUXE PACKAGE </span>
            </div>
            <div className="package-body">
              <span className="package-meta"> 04 DAYS / 03 NIGHTS </span>
              <h3>Yamunotri Comfort Package</h3>
              <p className="package-desc">
                Enjoy a thoughtfully planned pilgrimage with comfortable road transfers, accommodation options and time for rest.
              </p>
              <div className="price-block">
                <span className="price-caption"> Package price </span>
                <div className="price">₹8,000-₹12,000 <small>/ person</small></div>
              </div>
              <div className="inclusions">
                <div><b>✓</b> Accommodation (Deluxe Hotels)</div>
                <div><b>✓</b> Meals (All Meals)</div>
                <div><b>✓</b> Transfers (By SUV/Deluxe Bus)</div>
                <div><b>✓</b> Local Sightseeing</div>
                <div><b>✓</b> VIP Darshan Arrangements</div>
                <div><b>✓</b> Travel Insurance</div>
              </div>
              <button className="btn open-booking" type="button" data-package="Yamunotri Comfort Package" onClick={(e) => actions.openBooking(e, "Yamunotri Comfort Package")}>
                {" "}
                Book This Package ↗
                {" "}
              </button>
            </div>
          </article>
          {/* Package 3 */}
          <article className="package-card">
            <div className="package-image">
              <img src={"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=85"} alt="Mountain scenery in Uttarakhand" loading="lazy" />
              {" "}
              <span className="package-label"> HELICOPTER PACKAGE </span>
            </div>
            <div className="package-body">
              <span className="package-meta"> ITINERARY AS SELECTED </span>
              <h3>Yamunotri Sightseeing Tour</h3>
              <p className="package-desc">
                Explore Yamunotri Dham and nearby destinations such as Kharsali and scenic mountain viewpoints, subject to your itinerary and local conditions.
              </p>
              <div className="price-block">
                <span className="price-caption"> Package Price </span>
                <div className="price">₹20,000-₹30,000 <small>/ person</small></div>
              </div>
              <div className="inclusions">
                <div><b>✓</b> Transfers (By Luxury SUV/Helicopter)</div>
                <div><b>✓</b> Private Guide</div>
                <div><b>✓</b> Personalized Darshan Arrangements</div>
                <div><b>✓</b> Travel Insurance</div>
                <div><b>✓</b> Helicopter Transfers between Dhams</div>
                <div><b>✓</b> Meals (All Meals)</div>
              </div>
              <button className="btn open-booking" type="button" data-package="Yamunotri Sightseeing Tour" onClick={(e) => actions.openBooking(e, "Yamunotri Sightseeing Tour")}>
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
