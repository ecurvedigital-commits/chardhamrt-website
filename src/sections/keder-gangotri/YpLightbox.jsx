// @manual — hand-converted (gallery lightbox of the original page <script>)

/* Full-size photo viewer. `image` is { src, alt } while open, null when closed. */
export default function YpLightbox({ image, onClose }) {
  return (
    <div
      className={image ? 'yp-lightbox is-open' : 'yp-lightbox'}
      id="ypGalleryLightbox"
      aria-hidden={image ? 'false' : 'true'}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <button type="button" className="yp-lightbox-close" aria-label="Close gallery" onClick={onClose}>×</button>{' '}
      <img src={image ? image.src : undefined} alt={image ? image.alt : 'Expanded Himalayan gallery photograph'} />
    </div>
  );
}
