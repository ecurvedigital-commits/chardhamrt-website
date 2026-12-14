// @manual — hand-converted (behaviour of the original story slider <script>)
import { useEffect, useRef, useState } from 'react';

const STORY_PHOTOS = {
  kedarnath: [
    { title: 'Kedarnath Temple', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kedarnath%20Temple.jpg' },
    { title: 'Kedarnath Dham', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kedarnath%20temple%20view.jpg' },
    { title: 'Kedarnath Yatra', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kedarnath%20Temple%20with%20Snow%20Covered%20Mountains%20in%20Background.jpg' },
  ],
  badrinath: [
    { title: 'Badrinath Temple', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Badrinath%20Temple%20-%20OCT%202014.jpg' },
    { title: 'Badrinath Dham', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Badrinath%20Dham.jpg' },
    { title: 'Badrinath Temple View', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Badrinath%20Temple%20Scenic%20View.jpg' },
  ],
  gangotri: [
    { title: 'Gangotri Temple', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gangotri%20temple.jpg' },
    { title: 'Gangotri Dham', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gangotri%20temple%20front%20view%20WTK20150915-IMG%200517.jpg' },
    { title: 'Gangotri Yatra', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gangotri%20temple%20in%20evening%20WTK20150915-DSC%204123.jpg' },
  ],
  yamunotri: [
    { title: 'Yamunotri Temple', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Yamunotri%20Temple.jpg' },
    { title: 'Yamunotri Shrine', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Yamunotri%20shrine.jpg' },
    { title: 'Yamunotri Temple & Ashram', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Yamunotri%20temple%20and%20ashram.jpg' },
  ],
};

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'chardham', label: 'Char Dham' },
  { id: 'dodham', label: 'Do Dham' },
  { id: 'kedarnath', label: 'Kedarnath' },
  { id: 'badrinath', label: 'Badrinath' },
  { id: 'gangotri', label: 'Gangotri' },
  { id: 'yamunotri', label: 'Yamunotri' },
];

function photosFor(category) {
  const { kedarnath, badrinath, gangotri, yamunotri } = STORY_PHOTOS;
  if (category === 'all' || category === 'chardham') return [...kedarnath, ...badrinath, ...gangotri, ...yamunotri];
  if (category === 'dodham') return [...kedarnath, ...badrinath];
  return STORY_PHOTOS[category] || [];
}

const PHOTO_GAP = 16;

/* "Our Story For Chardham": category chips + horizontally scrolling photo strip. */
export default function ChardhamStory() {
  const [category, setCategory] = useState('all');
  const [failed, setFailed] = useState(() => new Set()); // images that could not load are hidden
  const categoryScrollRef = useRef(null);
  const sliderRef = useRef(null);

  // a new category starts at the first photo
  useEffect(() => {
    sliderRef.current.scrollTo({ left: 0, behavior: 'smooth' });
  }, [category]);

  const scrollPhotos = (direction) => {
    const card = sliderRef.current.querySelector('.story-photo-card');
    if (!card) return;
    sliderRef.current.scrollBy({ left: direction * (card.offsetWidth + PHOTO_GAP), behavior: 'smooth' });
  };

  return (
    <section className="Chardham-story">
      <div className="Chardham-story-inner">
        {/* HEADER */}
        <div className="Chardham-story-heading">
          <h2>Our Story For Chardham !</h2>
          <p>Customer satisfaction is our major goal. See what our customers are saying about us.</p>
        </div>
        {/* CATEGORY NAVIGATION */}
        <div className="story-category-area">
          <button
            className="story-nav-btn story-cat-prev"
            type="button"
            onClick={() => categoryScrollRef.current.scrollBy({ left: -280, behavior: 'smooth' })}
          >
            {' '}‹{' '}
          </button>
          <div className="story-category-scroll" id="storyCategoryScroll" ref={categoryScrollRef}>
            {CATEGORIES.map((item) => (
              <button
                key={item.id}
                className={item.id === category ? 'story-category active' : 'story-category'}
                data-category={item.id}
                type="button"
                onClick={() => setCategory(item.id)}
              >
                {' '}{item.label}{' '}
              </button>
            ))}
          </div>
          <button
            className="story-nav-btn story-cat-next"
            type="button"
            onClick={() => categoryScrollRef.current.scrollBy({ left: 280, behavior: 'smooth' })}
          >
            {' '}›{' '}
          </button>
        </div>
        {/* PHOTO SLIDER */}
        <div className="story-photo-area">
          <button className="story-photo-arrow story-photo-prev" id="storyPhotoPrev" type="button" onClick={() => scrollPhotos(-1)}>
            {' '}‹{' '}
          </button>
          <div className="story-photo-slider" id="storyPhotoSlider" ref={sliderRef}>
            {photosFor(category).map((photo, index) => (
              <div className="story-photo-card" key={`${category}-${index}`}>
                <img
                  src={photo.image}
                  alt={photo.title}
                  loading="lazy"
                  style={failed.has(photo.image) ? { display: 'none' } : undefined}
                  onError={() => setFailed((prev) => new Set(prev).add(photo.image))}
                />
                <div className="story-photo-title">{photo.title}</div>
              </div>
            ))}
          </div>
          <button className="story-photo-arrow story-photo-next" id="storyPhotoNext" type="button" onClick={() => scrollPhotos(1)}>
            {' '}›{' '}
          </button>
        </div>
      </div>
    </section>
  );
}
