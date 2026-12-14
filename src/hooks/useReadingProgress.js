import { useEffect, useState } from 'react';

/*
 * Tracks how far the reader has scrolled through `rootRef` (0–100) and which
 * `.cr-section[id]` inside it is currently at the top of the screen.
 */
export function useReadingProgress(rootRef) {
  const [state, setState] = useState({ progress: 0, currentId: '' });

  useEffect(() => {
    const root = rootRef.current;
    let ticking = false;

    const measure = () => {
      const rootTop = window.scrollY + root.getBoundingClientRect().top;
      const total = root.offsetHeight - window.innerHeight;
      const current = window.scrollY - rootTop;
      const progress = total > 0 ? Math.min(100, Math.max(0, (current / total) * 100)) : 0;
      let currentId = '';
      root.querySelectorAll('.cr-section[id]').forEach((section) => {
        if (section.getBoundingClientRect().top <= 160) currentId = section.id;
      });
      setState({ progress, currentId });
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        measure();
        ticking = false;
      });
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [rootRef]);

  return state;
}
