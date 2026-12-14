import { useEffect, useState } from 'react';

export const FEATURED_IMAGES = [
  { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Beautiful%20Kedarnath.jpg', alt: 'Kedarnath Dham' },
  { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Badrinath%20Temple%20Side%20View.jpg', alt: 'Badrinath Dham' },
  { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gangotri%20temple.jpg', alt: 'Gangotri Dham' },
  { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Yamunotri%20temple%20and%20ashram.jpg', alt: 'Yamunotri Dham' },
];

/* Cross-fades the featured Dham photo every 5 seconds. */
export function useRotatingImage(images, interval = 5000, fade = 400) {
  const [index, setIndex] = useState(0);
  const [opacity, setOpacity] = useState(undefined); // no inline style until the first change

  useEffect(() => {
    images.forEach((image) => {
      new Image().src = image.src; // preload
    });
    let fadeTimer;
    const timer = setInterval(() => {
      setOpacity('0');
      fadeTimer = setTimeout(() => {
        setIndex((i) => (i + 1) % images.length);
        setOpacity('1');
      }, fade);
    }, interval);
    return () => {
      clearInterval(timer);
      clearTimeout(fadeTimer);
    };
  }, [images, interval, fade]);

  return { image: images[index], style: opacity === undefined ? undefined : { opacity } };
}
