// @manual — hand-converted (behaviour of the original hero <script>) + synced with CMS Desktop & Mobile Videos
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { isRealCmsMedia, resolveCmsMedia, useCmsHome } from '../../cms/useCmsHome.js';

const DEFAULT_DESKTOP_VIDEOS = ['/videos/banner_video1.mp4', '/videos/banner_video2.mp4'];
const DEFAULT_MOBILE_VIDEOS = ['/videos/mobile_video1.mp4', '/videos/mobile_video2.mp4'];

const DEFAULT_QUICK_LINKS = [
  { label: 'Kedarnath', link: '/kedernath.html' },
  { label: 'Chopta', link: '/tungnath.html' },
  { label: 'Ayodhya', link: '/ayodhya.html' },
  { label: 'Varanasi', link: '/varanshi.html' },
  { label: 'Nepal', link: '/nepal.html' },
  { label: 'Dubai', link: '/dubai.html' },
];

function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= breakpoint : false
  );

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint}px)`);
    const onChange = (e) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [breakpoint]);

  return isMobile;
}

/* Home hero: plays desktop videos on desktop, dedicated vertical videos on mobile. */
export default function Hero() {
  const cms = useCmsHome();
  const hero = cms?.hero;
  const isMobile = useIsMobile(768);

  const videos = useMemo(() => {
    if (isMobile) {
      const cmsMobile = (hero?.mobileVideos || [])
        .map((v) => v.videoUrl)
        .filter((url) => isRealCmsMedia(url) || url.startsWith('videos/'))
        .map(resolveCmsMedia);
      return cmsMobile.length > 0 ? cmsMobile : DEFAULT_MOBILE_VIDEOS;
    }

    const cmsDesktop = (hero?.videos || [])
      .map((v) => v.videoUrl)
      .filter((url) => isRealCmsMedia(url) || url === 'videos/banner_video1.mp4' || url === 'videos/banner_video2.mp4')
      .map(resolveCmsMedia);
    return cmsDesktop.length > 0 ? cmsDesktop : DEFAULT_DESKTOP_VIDEOS;
  }, [hero, isMobile]);

  const quickLinks = useMemo(() => {
    if (Array.isArray(hero?.quickLinks) && hero.quickLinks.length > 0) {
      return hero.quickLinks.map((item) => ({
        label: item.label,
        link: item.link?.startsWith('/') || item.link?.startsWith('http') ? item.link : `/${item.link || ''}`,
      }));
    }
    return DEFAULT_QUICK_LINKS;
  }, [hero]);

  const videoRefs = useRef([]);
  const [current, setCurrent] = useState(0);
  const changing = useRef(false);

  useEffect(() => {
    setCurrent(0);
    changing.current = false;
  }, [videos]);

  useEffect(() => {
    const first = videoRefs.current[0];
    if (!first) return;
    first.muted = true;
    first.currentTime = 0;
    first.play().catch((error) => console.log('Autoplay could not start:', error));
  }, [videos]);

  function playVideo(index) {
    if (changing.current || videos.length <= 1) return;
    changing.current = true;
    videoRefs.current[current]?.pause();
    setCurrent(index);
    const next = videoRefs.current[index];
    if (!next) {
      changing.current = false;
      return;
    }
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
        {videos.map((src, index) => (
          <video
            key={src}
            ref={(el) => (videoRefs.current[index] = el)}
            className={index === current ? 'cd-hero-video active' : 'cd-hero-video'}
            autoPlay={index === 0}
            muted
            playsInline
            loop={videos.length === 1}
            preload="auto"
            onEnded={() => {
              if (index === current) playVideo((current + 1) % videos.length);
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
        {quickLinks.map((item) =>
          item.link.startsWith('http') ? (
            <a key={item.label} href={item.link} target="_blank" rel="noopener noreferrer">
              {item.label}
            </a>
          ) : (
            <Link key={item.label} to={item.link}>
              {item.label}
            </Link>
          )
        )}
      </div>
      {/* BOTTOM LABELS */}
      <div className="cd-hero-bottom">
        <span>DISCOVER</span> <span className="cd-bottom-line"></span> <span>EXPERIENCE</span>{' '}
        <span className="cd-bottom-line"></span> <span>EXPLORE</span>
      </div>
    </section>
  );
}
