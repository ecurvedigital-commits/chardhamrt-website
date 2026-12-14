/*
 * One day of a package itinerary (the timeline cards on every package page).
 *
 * day      "01"                          location  "HARIDWAR"
 * image    "/images/haridwar11.png"      alt       image alt text
 * topline  ["DAY 01", "HARIDWAR ARRIVAL"] title    card heading
 * text     description paragraph          meals    ["Breakfast", "Dinner"]
 * stay     "Overnight Stay: Haridwar"
 */
export default function JourneyDay({ day, image, alt, location, topline, title, text, meals, stay }) {
  return (
    <article className="journey-day">
      <div className="timeline-marker"><span>{day}</span><small>DAY</small></div>
      <div className="journey-card">
        <div className="journey-photo">
          <img src={image} alt={alt} />
          <span className="photo-location">{location}</span>
        </div>
        <div className="journey-details">
          <div className="day-topline">
            {topline.map((label, i) => <span key={i}>{label}</span>)}
          </div>
          <h3>{title}</h3>
          <p className="hindi-content">{text}</p>
          <div className="journey-bottom">
            <div className="meal-tags">
              {meals.map((meal, i) => <span key={i}>{meal}</span>)}
            </div>
            <div className="stay-info"><span className="stay-dot"></span>{stay}</div>
          </div>
        </div>
      </div>
    </article>
  );
}
