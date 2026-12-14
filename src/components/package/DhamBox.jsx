import { Fragment } from 'react';

/*
 * A destination card in the "sacred dhams" grid at the top of package pages.
 *
 * dham    colour theme class: "yamunotri" | "gangotri" | "kedarnath" | "badrinath"
 * image   "/images/..."      alt    image alt text
 * icon    small symbol shown above the title
 * title   card heading
 * lines   description lines (rendered with <br /> between them)
 */
export default function DhamBox({ dham, image, alt, icon, title, lines }) {
  return (
    <div className={dham ? `dham-box ${dham}` : 'dham-box'}>
      <div className="dham-image"><img src={image} alt={alt} /></div>
      <div className="dham-content">
        <div className="dham-icon">{icon}</div>
        <h3>{title}</h3>
        <p>
          {lines.map((line, i) => (
            <Fragment key={i}>{i > 0 && <br />}{line}</Fragment>
          ))}
        </p>
      </div>
    </div>
  );
}
