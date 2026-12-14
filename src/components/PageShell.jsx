import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

/*
 * Wraps every page. A full page load in the original site started at the top
 * (or at the #hash target); client-side navigation does the same here.
 */
export default function PageShell({ Page }) {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return <Page key={pathname} />;
}
