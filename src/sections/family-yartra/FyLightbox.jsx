// @manual — hand-converted (gallery lightbox of the original page <script>)

/* Full-size photo viewer. `image` is { src, alt } while open, null when closed. */
export default function FyLightbox({ image, onClose }) {
  return (
    <div
      className={image ? 'fy-lightbox is-open' : 'fy-lightbox'}
      id="fyGalleryLightbox"
      aria-hidden={image ? 'false' : 'true'}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <button type="button" className="fy-lightbox-close" aria-label="Close gallery" onClick={onClose}>×</button>{' '}
      <img src={image ? image.src : undefined} alt={image ? image.alt : 'Expanded family travel landscape'} />
    </div>
  );
}
