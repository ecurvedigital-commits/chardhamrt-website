// @manual — hand-converted (behaviour of the original review slider <script>)
import { useAutoSlider, useSwipe } from '../../hooks/useAutoSlider.js';

const REVIEW_COUNT = 4;

/* Converted from <section class="premium-reviews"> — used by: index.html, noindex.html */
export default function PremiumReviews() {
  const slider = useAutoSlider(REVIEW_COUNT, 5500);
  const swipe = useSwipe(slider.next, slider.prev);
  const reviewClass = (index) => (index === slider.current ? 'premium-review active' : 'premium-review');

  return (
    <section className="premium-reviews" id="reviews">
      <div className="reviews-wrapper">
        {/* =========================
               SECTION HEADER
          ==========================*/}
        <div className="reviews-header">
          <div className="reviews-header-content">
            <div className="reviews-kicker"><span></span> TRAVELLER STORIES <span></span></div>
            <h2>Experiences That <em>Speak For Us</em></h2>
            <p>
              Every journey carries a story. Read what our travellers experienced during their Char Dham pilgrimage.
            </p>
          </div>
          {/* GOOGLE RATING */}
          <div className="google-review-card">
            <div className="google-icon">G</div>
            <div className="google-review-content">
              <div className="google-title">Google Reviews</div>
              <div className="google-rating-row">
                <strong>4.9</strong>
                <div className="google-stars">★★★★★</div>
              </div>
              <span className="google-caption"> Traveller experiences </span>
            </div>
          </div>
        </div>
        {/* =========================
               REVIEWS CONTENT
          ==========================*/}
        <div className="reviews-layout">
          {/* =========================
                 RATING PANEL
            ==========================*/}
          <aside className="rating-panel">
            <div className="rating-panel-inner">
              <span className="rating-label"> Overall Experience </span>
              <div className="rating-number">4.9</div>
              <div className="rating-stars">★★★★★</div>
              <p className="rating-description">
                Traveller feedback reflects our focus on comfortable, organised and memorable pilgrimage experiences.
              </p>
              {/* DIVIDER */}
              <div className="rating-divider"></div>
              {/* RATING BREAKDOWN */}
              <div className="rating-breakdown">
                <div className="rating-line">
                  <span>5</span>
                  {" "}
                  <span className="small-star">★</span>
                  <div className="rating-bar"><span style={{ width: "92%" }}></span></div>
                  <small>92%</small>
                </div>
                <div className="rating-line">
                  <span>4</span>
                  {" "}
                  <span className="small-star">★</span>
                  <div className="rating-bar"><span style={{ width: "6%" }}></span></div>
                  <small>6%</small>
                </div>
                <div className="rating-line">
                  <span>3</span>
                  {" "}
                  <span className="small-star">★</span>
                  <div className="rating-bar"><span style={{ width: "2%" }}></span></div>
                  <small>2%</small>
                </div>
                <div className="rating-line">
                  <span>2</span>
                  {" "}
                  <span className="small-star">★</span>
                  <div className="rating-bar"><span style={{ width: "0%" }}></span></div>
                  <small>0%</small>
                </div>
                <div className="rating-line">
                  <span>1</span>
                  {" "}
                  <span className="small-star">★</span>
                  <div className="rating-bar"><span style={{ width: "0%" }}></span></div>
                  <small>0%</small>
                </div>
              </div>
              {/* TRUST INFO */}
              <div className="rating-trust">
                <div className="trust-row">
                  <div className="trust-check">✓</div>
                  <div><strong>Traveller Focused</strong> <span>Comfort throughout the journey</span></div>
                </div>
                <div className="trust-row">
                  <div className="trust-check">✓</div>
                  <div><strong>Personal Assistance</strong> <span>Support when you need it</span></div>
                </div>
              </div>
            </div>
          </aside>
          {/* =========================
                 REVIEW SLIDER
            ==========================*/}
          <div className="review-slider-area">
            <button className="premium-review-arrow review-left" id="reviewPrev" aria-label="Previous review" onClick={slider.prev}>
              {" "}
              <span>←</span>
              {" "}
            </button>
            <div
              className="premium-review-slider"
              id="reviewSlider"
              onMouseEnter={slider.pause}
              onMouseLeave={slider.resume}
              {...swipe}
            >
              {/* REVIEW 1 */}
              <article className={reviewClass(0)}>
                <div className="review-top">
                  <div className="review-user">
                    <div className="review-avatar-wrap">
                      <img src={"https://plus.unsplash.com/premium_photo-1682096592504-5bc960bea6d7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YnVzaW5lc3NtYW4lMjBtZW4lMjBpbWFnZXMufGVufDB8fDB8fHww"} alt="Rajesh Sharma" />
                      {" "}
                      <span className="avatar-check"> ✓ </span>
                    </div>
                    <div className="review-user-info"><h3>Rajesh Sharma</h3><span> Delhi, India </span></div>
                  </div>
                  <div className="review-google"><span>G</span> Google</div>
                </div>
                <div className="review-info-row">
                  <div className="review-stars">★★★★★</div>
                  <span className="review-date"> 2 weeks ago </span>
                </div>
                <div className="trip-tags"><span> Char Dham Yatra </span> <span> 8 Days </span></div>
                <div className="review-content">
                  <div className="quote-mark">“</div>
                  <h4>A beautifully organised pilgrimage experience</h4>
                  <p>
                    The entire Char Dham journey was managed very smoothly. The team was helpful throughout the trip, the hotels were comfortable and the travel arrangements were well organised. It made our pilgrimage much more peaceful and enjoyable.
                  </p>
                </div>
                <div className="review-bottom">
                  <span className="verified-review"> <b>✓</b> Verified Traveller </span>
                  {" "}
                  <span className="review-destination"> Char Dham </span>
                </div>
              </article>
              {/* REVIEW 2 */}
              <article className={reviewClass(1)}>
                <div className="review-top">
                  <div className="review-user">
                    <div className="review-avatar-wrap">
                      <img src={"https://images.unsplash.com/photo-1758599543125-0a927f1d7a3b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGJ1c2luZXNzbWFuJTIwbGFkeSUyMGltYWdlcy58ZW58MHx8MHx8fDA%3D"} alt="Anita Verma" />
                      {" "}
                      <span className="avatar-check"> ✓ </span>
                    </div>
                    <div className="review-user-info"><h3>Anita Verma</h3><span> Mumbai, India </span></div>
                  </div>
                  <div className="review-google"><span>G</span> Google</div>
                </div>
                <div className="review-info-row">
                  <div className="review-stars">★★★★★</div>
                  <span className="review-date"> 1 month ago </span>
                </div>
                <div className="trip-tags"><span> Do Dham Yatra </span> <span> 5 Days </span></div>
                <div className="review-content">
                  <div className="quote-mark">“</div>
                  <h4>Very helpful team for senior citizens</h4>
                  <p>
                    We travelled with our parents and were initially worried about the journey. The team guided us properly and helped us at every stage. Everything was explained clearly and the overall experience was comfortable.
                  </p>
                </div>
                <div className="review-bottom">
                  <span className="verified-review"> <b>✓</b> Verified Traveller </span>
                  {" "}
                  <span className="review-destination"> Kedarnath · Badrinath </span>
                </div>
              </article>
              {/* REVIEW 3 */}
              <article className={reviewClass(2)}>
                <div className="review-top">
                  <div className="review-user">
                    <div className="review-avatar-wrap">
                      <img src={"https://images.unsplash.com/photo-1599475735868-a8924c458792?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8c2VsZiUyMGVtcGxveWVzJTIwbWVuJTIwaW1hZ2VzLnxlbnwwfHwwfHx8MA%3D%3D"} alt="Amit Kapoor" />
                      {" "}
                      <span className="avatar-check"> ✓ </span>
                    </div>
                    <div className="review-user-info">
                      <h3>Amit Kapoor</h3>
                      <span> Bengaluru, India </span>
                    </div>
                  </div>
                  <div className="review-google"><span>G</span> Google</div>
                </div>
                <div className="review-info-row">
                  <div className="review-stars">★★★★★</div>
                  <span className="review-date"> 2 months ago </span>
                </div>
                <div className="trip-tags"><span> Kedarnath Helicopter </span> <span> 2 Days </span></div>
                <div className="review-content">
                  <div className="quote-mark">“</div>
                  <h4>Excellent helicopter travel experience</h4>
                  <p>
                    Our Kedarnath helicopter trip was handled professionally. The team shared all the required information beforehand and kept us updated about the journey. The experience was convenient, organised and memorable.
                  </p>
                </div>
                <div className="review-bottom">
                  <span className="verified-review"> <b>✓</b> Verified Traveller </span>
                  {" "}
                  <span className="review-destination"> Kedarnath Dham </span>
                </div>
              </article>
              {/* REVIEW 4 */}
              <article className={reviewClass(3)}>
                <div className="review-top">
                  <div className="review-user">
                    <div className="review-avatar-wrap">
                      <img src={"https://plus.unsplash.com/premium_photo-1681494630816-6711406f51f5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8c2VsZiUyMGVtcGxveWVzJTIwd29tYW4lMjBpbWFnZXMufGVufDB8fDB8fHww"} alt="Neha Agarwal" />
                      {" "}
                      <span className="avatar-check"> ✓ </span>
                    </div>
                    <div className="review-user-info"><h3>Neha Agarwal</h3><span> Jaipur, India </span></div>
                  </div>
                  <div className="review-google"><span>G</span> Google</div>
                </div>
                <div className="review-info-row">
                  <div className="review-stars">★★★★★</div>
                  <span className="review-date"> 3 months ago </span>
                </div>
                <div className="trip-tags"><span> Family Char Dham </span> <span> 9 Days </span></div>
                <div className="review-content">
                  <div className="quote-mark">“</div>
                  <h4>A memorable family spiritual journey</h4>
                  <p>
                    From hotel arrangements to transportation, everything was planned properly. Our family enjoyed the journey and the team remained available whenever we needed assistance. A truly memorable spiritual journey.
                  </p>
                </div>
                <div className="review-bottom">
                  <span className="verified-review"> <b>✓</b> Verified Traveller </span>
                  {" "}
                  <span className="review-destination"> Char Dham Yatra </span>
                </div>
              </article>
            </div>
            <button className="premium-review-arrow review-right" id="reviewNext" aria-label="Next review" onClick={slider.next}>
              {" "}
              <span>→</span>
              {" "}
            </button>
            {" "}
            {/* DOTS */}
            <div className="premium-review-dots">
              {Array.from({ length: REVIEW_COUNT }, (_, index) => (
                <button
                  key={index}
                  className={index === slider.current ? 'premium-dot active' : 'premium-dot'}
                  data-index={index}
                  onClick={() => slider.goTo(index)}
                >
                  {' '}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
