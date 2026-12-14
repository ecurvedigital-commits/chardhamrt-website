/*
 * Renders one of the site's original stylesheets, unchanged, as a <style> element.
 *
 * Each original HTML page carried its own inline CSS, and different pages define
 * the same selectors differently (e.g. `body`, `.hero`). Rendering the CSS with the
 * page means it is added when the page mounts and removed when it unmounts, so
 * pages never leak styles into each other, and the cascade order is the original one.
 */
export default function Style({ css }) {
  return <style dangerouslySetInnerHTML={{ __html: css }} />;
}
