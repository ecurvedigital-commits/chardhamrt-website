import { usePageActions } from '../../context/PageActions.jsx';

/* Converted from <section class="yp-section"> — used by: keder_gangotri.html */
export default function YatraGallery() {
  const actions = usePageActions();

  return (
    <section className="yp-section" id="yatra-gallery">
      <div className="yp-container">
        <div className="yp-heading">
          <div>
            <span className="yp-kicker">EXPLORE THE HIMALAYAS</span>
            <h2>Yatra Photo <span>Gallery</span></h2>
          </div>
          <p>Explore the mountain landscapes associated with your pilgrimage.</p>
        </div>
        <div className="yp-gallery">
          <button type="button" className="yp-gallery-item" data-full={"https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1600&q=90"} aria-label="View Kedarnath mountain photo" onClick={() => actions.openGallery("https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1600&q=90", "Himalayan landscape")}>
            {" "}
            <img src={"https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80"} alt="Himalayan landscape" loading="lazy" />
            {" "}
            <span className="yp-gallery-caption">Kedarnath Region</span>
            {" "}
          </button>
          {" "}
          <button type="button" className="yp-gallery-item" data-full={"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=90"} aria-label="View Himalayan mountain photo" onClick={() => actions.openGallery("https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=90", "Snow-covered mountains")}>
            {" "}
            <img src={"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=80"} alt="Snow-covered mountains" loading="lazy" />
            {" "}
            <span className="yp-gallery-caption">Himalayan Peaks</span>
            {" "}
          </button>
          {" "}
          <button type="button" className="yp-gallery-item" data-full={"https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1600&q=90"} aria-label="View nature photo" onClick={() => actions.openGallery("https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1600&q=90", "Mountain nature scenery")}>
            {" "}
            <img src={"https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=700&q=80"} alt="Mountain nature scenery" loading="lazy" />
            {" "}
            <span className="yp-gallery-caption">Nature Trails</span>
            {" "}
          </button>
          {" "}
          <button type="button" className="yp-gallery-item" data-full={"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=90"} aria-label="View mountain landscape photo" onClick={() => actions.openGallery("https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=90", "Scenic mountain destination")}>
            {" "}
            <img src={"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=80"} alt="Scenic mountain destination" loading="lazy" />
            {" "}
            <span className="yp-gallery-caption">Mountain Views</span>
            {" "}
          </button>
          {" "}
          <button type="button" className="yp-gallery-item" data-full={"https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1600&q=90"} aria-label="View mountain peaks photo" onClick={() => actions.openGallery("https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1600&q=90", "Mountain peaks and sky")}>
            {" "}
            <img src={"https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=700&q=80"} alt="Mountain peaks and sky" loading="lazy" />
            {" "}
            <span className="yp-gallery-caption">Himalayan Scenery</span>
            {" "}
          </button>
        </div>
        <p style={{ fontSize: "11px", color: "#697386", marginTop: "12px" }}>
          Replace sample landscape photographs with verified Kedarnath Temple and Gangotri Temple photographs for accurate destination representation.
        </p>
      </div>
    </section>
  );
}
