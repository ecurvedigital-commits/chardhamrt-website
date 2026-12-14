import { useCallback, useEffect, useRef, useState } from 'react';

/*
 * State for an auto-advancing slider of `count` slides.
 * Every manual navigation restarts the timer (as the original sliders did);
 * pause()/resume() stop and restart it (e.g. while hovered).
 */
export function useAutoSlider(count, delay) {
  const [current, setCurrent] = useState(0);
  const [running, setRunning] = useState(true);
  const [cycle, setCycle] = useState(0); // changing it restarts the interval

  useEffect(() => {
    if (!running) return undefined;
    const timer = setInterval(() => setCurrent((c) => (c + 1) % count), delay);
    return () => clearInterval(timer);
  }, [running, cycle, count, delay]);

  const restart = useCallback(() => {
    setRunning(true);
    setCycle((c) => c + 1);
  }, []);

  return {
    current,
    goTo: (index) => {
      setCurrent(((index % count) + count) % count);
      restart();
    },
    next: () => {
      setCurrent((c) => (c + 1) % count);
      restart();
    },
    prev: () => {
      setCurrent((c) => (c - 1 + count) % count);
      restart();
    },
    pause: () => setRunning(false),
    resume: restart,
  };
}

/* Touch handlers that call onNext/onPrev for a horizontal swipe of 50px or more. */
export function useSwipe(onNext, onPrev) {
  const startX = useRef(0);
  return {
    onTouchStart: (e) => {
      startX.current = e.touches[0].clientX;
    },
    onTouchEnd: (e) => {
      const distance = startX.current - e.changedTouches[0].clientX;
      if (Math.abs(distance) < 50) return;
      if (distance > 0) onNext();
      else onPrev();
    },
  };
}
