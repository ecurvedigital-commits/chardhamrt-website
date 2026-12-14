import { usePageActions } from '../../context/PageActions.jsx';

/* Converted from <section class="fy-section"> — used by: family_yartra.html */
export default function FamilyGallery() {
  const actions = usePageActions();

  return (
    <section className="fy-section" id="family-gallery">
      <div className="fy-container">
        <div className="fy-heading">
          <div>
            <span className="fy-kicker">COLLECT MOMENTS, NOT JUST MILES</span>
            <h2>Get Inspired for Your <span>Next Journey</span></h2>
          </div>
          <p>Explore scenic landscapes and get inspired to plan your next family getaway.</p>
        </div>
        <div className="fy-gallery">
          <button type="button" className="fy-gallery-item" data-full={"https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1600&q=90"} aria-label="View nature landscape" onClick={() => actions.openGallery("https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1600&q=90", "Nature and green mountain scenery")}>
            {" "}
            <img src={"https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=900&q=80"} alt="Nature and green mountain scenery" loading="lazy" />
            {" "}
            <span className="fy-gallery-caption">Nature Escapes</span>
            {" "}
          </button>
          {" "}
          <button type="button" className="fy-gallery-item" data-full={"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=90"} aria-label="View Himalayan mountains" onClick={() => actions.openGallery("https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=90", "Mountain peaks and Himalayan scenery")}>
            {" "}
            <img src={"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=80"} alt="Mountain peaks and Himalayan scenery" loading="lazy" />
            {" "}
            <span className="fy-gallery-caption">Mountain Views</span>
            {" "}
          </button>
          {" "}
          <button type="button" className="fy-gallery-item" data-full={"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=90"} aria-label="View holiday landscape" onClick={() => actions.openGallery("https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=90", "Scenic destination for a holiday")}>
            {" "}
            <img src={"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=80"} alt="Scenic destination for a holiday" loading="lazy" />
            {" "}
            <span className="fy-gallery-caption">Holiday Moments</span>
            {" "}
          </button>
          {" "}
          <button type="button" className="fy-gallery-item" data-full={"https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1600&q=90"} aria-label="View mountain peaks" onClick={() => actions.openGallery("https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1600&q=90", "Beautiful mountain peaks")}>
            {" "}
            <img src={"https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=700&q=80"} alt="Beautiful mountain peaks" loading="lazy" />
            {" "}
            <span className="fy-gallery-caption">Scenic Getaways</span>
            {" "}
          </button>
          {" "}
          <button type="button" className="fy-gallery-item" data-full={"https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1600&q=90"} aria-label="View mountain landscape" onClick={() => actions.openGallery("https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1600&q=90", "Mountain travel landscape")}>
            {" "}
            <img src={"https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=700&q=80"} alt="Mountain travel landscape" loading="lazy" />
            {" "}
            <span className="fy-gallery-caption">Mountain Journeys</span>
            {" "}
          </button>
        </div>
        <p style={{ color: "#697386", fontSize: "10px", lineHeight: "1.8", marginTop: "12px" }}>
          Sample landscape images are used here. Replace them with licensed destination-specific and family travel photographs for your business.
        </p>
      </div>
    </section>
  );
}
