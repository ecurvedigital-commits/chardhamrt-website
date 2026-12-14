import { usePageActions } from '../../context/PageActions.jsx';

/* Converted from <section class="cd-section cd-gallery-section"> — used by: complete_chardham.html */
export default function CdGallerySection() {
  const actions = usePageActions();

  return (
    <section className="cd-section cd-gallery-section">
      <div className="cd-container">
        <div className="cd-section-heading">
          <span className="cd-eyebrow">BEAUTY OF THE HIMALAYAS</span>
          <h2>Char Dham Photo Gallery</h2>
          <p>Explore the temples and mountain landscapes of this pilgrimage.</p>
        </div>
        <div className="cd-gallery-grid">
          <button className="cd-gallery-item" type="button" data-full="https://commons.wikimedia.org/wiki/Special:FilePath/Kedarnath%20Temple.jpg?width=1800" aria-label="View Kedarnath photo" onClick={() => actions.openGallery("https://commons.wikimedia.org/wiki/Special:FilePath/Kedarnath%20Temple.jpg?width=1800", "Kedarnath Temple")}>
            <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Kedarnath%20Temple.jpg?width=800" alt="Kedarnath Temple" loading="lazy" />
            <span>Kedarnath</span>
          </button>
          {" "}
          <button className="cd-gallery-item" type="button" data-full="https://commons.wikimedia.org/wiki/Special:FilePath/Badrinath%20temple.jpg?width=1800" aria-label="View Badrinath photo" onClick={() => actions.openGallery("https://commons.wikimedia.org/wiki/Special:FilePath/Badrinath%20temple.jpg?width=1800", "Badrinath Temple")}>
            <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Badrinath%20temple.jpg?width=800" alt="Badrinath Temple" loading="lazy" />
            <span>Badrinath</span>
          </button>
          {" "}
          <button className="cd-gallery-item" type="button" data-full="https://commons.wikimedia.org/wiki/Special:FilePath/Gangotri%20temple.jpg?width=1800" aria-label="View Gangotri photo" onClick={() => actions.openGallery("https://commons.wikimedia.org/wiki/Special:FilePath/Gangotri%20temple.jpg?width=1800", "Gangotri Temple")}>
            <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Gangotri%20temple.jpg?width=800" alt="Gangotri Temple" loading="lazy" />
            <span>Gangotri</span>
          </button>
          {" "}
          <button className="cd-gallery-item" type="button" data-full="https://commons.wikimedia.org/wiki/Special:FilePath/Yamunotri%20Temple.jpg?width=1800" aria-label="View Yamunotri photo" onClick={() => actions.openGallery("https://commons.wikimedia.org/wiki/Special:FilePath/Yamunotri%20Temple.jpg?width=1800", "Yamunotri Temple")}>
            <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Yamunotri%20Temple.jpg?width=800" alt="Yamunotri Temple" loading="lazy" />
            <span>Yamunotri</span>
          </button>
        </div>
      </div>
    </section>
  );
}
