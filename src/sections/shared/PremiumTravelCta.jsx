import { Link } from 'react-router-dom';

/* Converted from <section class="premium-travel-cta"> — used by: index.html, noindex.html */
export default function PremiumTravelCta() {
  return (
    <section className="premium-travel-cta">
      <div className="premium-cta-wrapper">
        {/* LEFT CONTENT */}
        <div className="premium-cta-left">
          <div className="premium-trust-badge">
            <span className="premium-badge-dot"></span>
            {" "}
            TRUSTED TRAVEL PARTNER
          </div>
          <h2>Travel With <span>Confidence.</span> <br /> Journey With Us.</h2>
          <p className="premium-cta-description">
            From spiritual pilgrimages to unforgettable holidays, our experienced team takes care of every detail to make your journey comfortable, safe and memorable.
          </p>
          {/* MINI TRUST POINTS */}
          <div className="premium-trust-points">
            <div className="premium-trust-point">
              <span className="premium-check">✓</span>
              {" "}
              <span>Experienced Travel Team</span>
            </div>
            <div className="premium-trust-point">
              <span className="premium-check">✓</span>
              {" "}
              <span>Personalized Tour Planning</span>
            </div>
            <div className="premium-trust-point">
              <span className="premium-check">✓</span>
              {" "}
              <span>Dedicated Customer Support</span>
            </div>
          </div>
          {/* CTA BUTTONS */}
          <div className="premium-cta-buttons">
            <Link to="/contact_us.html" className="premium-main-btn"> Plan Your Journey <span>→</span> </Link>
          </div>
        </div>
        {/* RIGHT STATS */}
        <div className="premium-cta-right">
          <div className="premium-stats-heading">
            <span>WHY TRAVEL WITH US?</span>
            <h3>Experience You Can Trust</h3>
          </div>
          <div className="premium-stat-grid">
            {/* STAT 1 */}
            <div className="premium-stat-card">
              <div className="premium-stat-icon"><span>👥</span></div>
              <div className="premium-stat-content">
                <h4><span className="counter-number">500</span>+</h4>
                <p>Happy Customers</p>
              </div>
            </div>
            {/* STAT 2 */}
            <div className="premium-stat-card">
              <div className="premium-stat-icon"><span>★</span></div>
              <div className="premium-stat-content">
                <h4><span className="counter-number">10</span>+</h4>
                <p>Years Experience</p>
              </div>
            </div>
            {/* STAT 3 */}
            <div className="premium-stat-card">
              <div className="premium-stat-icon"><span>✈</span></div>
              <div className="premium-stat-content">
                <h4><span className="counter-number">20</span>+</h4>
                <p>Tours Completed</p>
              </div>
            </div>
            {/* STAT 4 */}
            <div className="premium-stat-card">
              <div className="premium-stat-icon"><span>✓</span></div>
              <div className="premium-stat-content"><h4>100%</h4><p>Professional Team</p></div>
            </div>
          </div>
          {/* BOTTOM TRUST STRIP */}
          <div className="premium-support-strip">
            <div className="premium-support-icon">✓</div>
            <div>
              <strong> Your Journey, Our Responsibility </strong>
              <p>We are here to support you at every step.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
