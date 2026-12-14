// @manual — hand-converted (behaviour of the original hero <script>)
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const VIDEOS = ['/videos/banner_video1.mp4', '/videos/banner_video2.mp4'];

/* Home hero: two background videos that play one after the other, in a loop. */
export default function Hero() {
  const videoRefs = useRef([]);
  const [current, setCurrent] = useState(0);
  const changing = useRef(false);

  // start the first video (muted, so the browser allows autoplay)
  useEffect(() => {
    const first = videoRefs.current[0];
    first.muted = true;
    first.play().catch((error) => console.log('Autoplay could not start:', error));
  }, []);

  function playVideo(index) {
    if (changing.current) return;
    changing.current = true;
    videoRefs.current[current].pause();
    setCurrent(index);
    const next = videoRefs.current[index];
    next.currentTime = 0;
    next.muted = true;
    next
      .play()
      .catch((error) => console.log('Video playback error:', error))
      .finally(() => {
        changing.current = false;
      });
  }

  return (
    <section className="cd-hero">
      {/* BACKGROUND VIDEOS */}
      <div className="cd-hero-video-wrap">
        {VIDEOS.map((src, index) => (
          <video
            key={src}
            ref={(el) => (videoRefs.current[index] = el)}
            className={index === current ? 'cd-hero-video active' : 'cd-hero-video'}
            autoPlay={index === 0}
            muted
            playsInline
            preload="auto"
            onEnded={() => {
              if (index === current) playVideo((current + 1) % VIDEOS.length);
            }}
            onError={(e) => console.log('Unable to load video:', e.currentTarget.currentSrc)}
          >
            <source src={src} type="video/mp4" />
          </video>
        ))}
      </div>
      {/* DARK OVERLAY */}
      <div className="cd-hero-overlay"></div>
      {/* DESTINATION LINKS AT BOTTOM */}
      <div className="cd-hero-destinations">
        <a href="kedar.html">Kedarnath</a>{' '}
        <Link to="/tungnath.html">Chopta</Link>{' '}
        <Link to="/ayodhya.html">Ayodhya</Link>{' '}
        <Link to="/varanshi.html">Varanasi</Link>{' '}
        <Link to="/nepal.html">Nepal</Link>{' '}
        <Link to="/dubai.html">Dubai</Link>
      </div>
      {/* BOTTOM LABELS */}
      <div className="cd-hero-bottom">
        <span>DISCOVER</span> <span className="cd-bottom-line"></span> <span>EXPERIENCE</span>{' '}
        <span className="cd-bottom-line"></span> <span>EXPLORE</span>
      </div>
    </section>
  );
}
