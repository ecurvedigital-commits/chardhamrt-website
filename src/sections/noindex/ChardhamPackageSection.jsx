// @manual — hand-converted (behaviour of the original featured-image <script>)
import { FEATURED_IMAGES, useRotatingImage } from '../../hooks/useRotatingImage.js';

/* Converted from <section class="chardham-package-section"> — used by: noindex.html */
export default function ChardhamPackageSection() {
  const featured = useRotatingImage(FEATURED_IMAGES);
  return (
    <section className="chardham-package-section">
      <div className="chardham-package-wrapper">
        {/* =====================================
               LEFT FEATURED IMAGE
          ======================================*/}
        <div className="chardham-featured">
          <img id="chardhamFeaturedImage" src={featured.image.src} alt={featured.image.alt} style={featured.style} />
          <div className="chardham-featured-overlay"></div>
          <div className="chardham-featured-content">
            <span className="chardham-small-title"> UTTARAKHAND PILGRIMAGE </span>
            <h2>CHAR DHAM<br /> YATRA</h2>
            <p>Yamunotri · Gangotri · Kedarnath · Badrinath</p>
            <span className="chardham-badge"> 2026 YATRA PACKAGES </span>
          </div>
        </div>
        {/* =====================================
               RIGHT PACKAGE AREA
          ======================================*/}
        <div className="chardham-packages">
          {/* HEADER */}
          <div className="chardham-package-header">
            <div>
              <h2>Char Dham Yatra Packages</h2>
              <p>Spiritual journeys to Uttarakhand's sacred Himalayan shrines</p>
            </div>
            <a href="#" className="chardham-view-all"> View All </a>
          </div>
          {/* =================================
                 PACKAGE GRID
            ==================================*/}
          <div className="chardham-package-grid">
            {/* CARD 1 */}
            <div className="chardham-card">
              <div className="chardham-card-image">
                <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Beautiful%20Kedarnath.jpg" alt="Kedarnath Yatra" />
                <div className="chardham-card-info">
                  <span className="chardham-code">KD</span>
                  {" "}
                  <span>4N | 5D</span>
                  {" "}
                  <span></span>
                </div>
              </div>
              <div className="chardham-card-content">
                <h3>Kedarnath Yatra</h3>
                <p>Starts From <strong>₹14,000</strong></p>
              </div>
            </div>
            {/* CARD 2 */}
            <div className="chardham-card">
              <div className="chardham-card-image">
                <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Badrinath%20Temple%20Side%20View.jpg" alt="Badrinath Yatra" />
                <div className="chardham-card-info">
                  <span className="chardham-code">BD</span>
                  {" "}
                  <span>3N | 4D</span>
                  {" "}
                  <span></span>
                </div>
              </div>
              <div className="chardham-card-content">
                <h3>Badrinath Yatra</h3>
                <p>Starts From <strong>₹12,000</strong></p>
              </div>
            </div>
            {/* CARD 3 */}
            <div className="chardham-card">
              <div className="chardham-card-image">
                <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Gangotri%20temple.jpg" alt="Gangotri Yatra" />
                <div className="chardham-card-info">
                  <span className="chardham-code">GT</span>
                  {" "}
                  <span>3N | 4D</span>
                  {" "}
                  <span></span>
                </div>
              </div>
              <div className="chardham-card-content">
                <h3>Gangotri Yatra</h3>
                <p>Starts From <strong>₹12,000</strong></p>
              </div>
            </div>
            {/* CARD 4 */}
            <div className="chardham-card">
              <div className="chardham-card-image">
                <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Yamunotri%20temple%20and%20ashram.jpg" alt="Yamunotri Yatra" />
                <div className="chardham-card-info">
                  <span className="chardham-code">YT</span>
                  {" "}
                  <span>3N | 4D</span>
                  {" "}
                  <span></span>
                </div>
              </div>
              <div className="chardham-card-content">
                <h3>Yamunotri Yatra</h3>
                <p>Starts From <strong>₹12,500</strong></p>
              </div>
            </div>
            {/* CARD 5 */}
            <div className="chardham-card">
              <div className="chardham-card-image">
                <img src="https://commons.wikimedia.org/wiki/Special:FilePath/The%20kedarnath%20temple%20and%20himalyas%20.jpg" alt="Kedarnath Special" />
                <div className="chardham-card-info">
                  <span className="chardham-code">KS</span>
                  {" "}
                  <span>5N | 6D</span>
                  {" "}
                  <span></span>
                </div>
              </div>
              <div className="chardham-card-content">
                <h3>Kedarnath Special</h3>
                <p>Starts From <strong>₹18,000</strong></p>
              </div>
            </div>
            {/* CARD 6 */}
            <div className="chardham-card">
              <div className="chardham-card-image">
                <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Badrinath%20Temple%20Side%20View.jpg" alt="Badrinath Special" />
                <div className="chardham-card-info">
                  <span className="chardham-code">BS</span>
                  {" "}
                  <span>4N | 5D</span>
                  {" "}
                  <span></span>
                </div>
              </div>
              <div className="chardham-card-content">
                <h3>Badrinath Special</h3>
                <p>Starts From <strong>₹16,000</strong></p>
              </div>
            </div>
            {/* CARD 7 */}
            <div className="chardham-card">
              <div className="chardham-card-image">
                <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Gangotri%20temple.jpg" alt="Gangotri Dham" />
                <div className="chardham-card-info">
                  <span className="chardham-code">GD</span>
                  {" "}
                  <span>4N | 5D</span>
                  {" "}
                  <span>20 Apr</span>
                </div>
              </div>
              <div className="chardham-card-content">
                <h3>Gangotri Dham</h3>
                <p>Starts From <strong>₹13,500</strong></p>
              </div>
            </div>
            {/* CARD 8 */}
            <div className="chardham-card">
              <div className="chardham-card-image">
                <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Yamunotri%20temple%20and%20ashram.jpg" alt="Complete Char Dham" />
                <div className="chardham-card-info">
                  <span className="chardham-code">CD</span>
                  {" "}
                  <span>10N | 11D</span>
                  {" "}
                  <span></span>
                </div>
              </div>
              <div className="chardham-card-content">
                <h3>Complete Char Dham</h3>
                <p>Starts From <strong>₹32,000*</strong></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
