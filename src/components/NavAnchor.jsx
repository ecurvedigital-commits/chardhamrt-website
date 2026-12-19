import { Link } from 'react-router-dom';
import { toCleanPath } from '../routes.js';

/*
 * A link that uses client-side routing with clean slugs (`to`) and a plain
 * anchor for everything else (`href`: "#", tel:, external or never-built pages).
 */
export default function NavAnchor({ to, href, children, ...rest }) {
  if (to) {
    return (
      <Link to={toCleanPath(to)} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}
