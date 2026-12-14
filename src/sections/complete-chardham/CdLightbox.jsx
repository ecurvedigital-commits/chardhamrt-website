// @manual — hand-converted (gallery lightbox of the original page <script>)
import { useEffect, useRef } from 'react';

/* Full-size photo viewer. `image` is { src, alt } while open, null when closed. */
export default function CdLightbox({ image, onClose }) {
  const closeRef = useRef(null);
  useEffect(() => {
    if (image) closeRef.current.focus();
  }, [image]);

  return (
    <div
      className={image ? 'cd-lightbox is-open' : 'cd-lightbox'}
      aria-hidden={image ? 'false' : 'true'}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <button type="button" className="cd-lightbox-close" aria-label="Close gallery" ref={closeRef} onClick={onClose}>×</button>{' '}
      <img src={image ? image.src : undefined} alt={image ? image.alt : 'Expanded Char Dham photo'} />
    </div>
  );
}
