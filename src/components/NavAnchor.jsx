import { Link } from 'react-router-dom';

/*
 * A link that uses client-side routing for pages of this site (`to`) and a plain
 * anchor for everything else (`href`: "#", tel:, external or never-built pages).
 */
export default function NavAnchor({ to, href, children, ...rest }) {
  if (to) {
    return <Link to={to} {...rest}>{children}</Link>;
  }
  return <a href={href} {...rest}>{children}</a>;
}
