import JourneyDay from '../../components/package/JourneyDay.jsx';

const DAYS = [
  {
    day: "01",
    image: "/images/jim.jpg",
    alt: "Corbett National Park",
    location: "CORBETT PARK",
    topline: ["DAY 01", "HARIDWAR TO CORBETT PARK"],
    title: "Haridwar to Corbett Park via Local Sightseeing",
    text: "Pickup from Haridwar and drive towards Corbett Park. En route, visit Corbett Museum and Garjiya Devi Temple. You can also enjoy a jungle safari at Corbett Park (safari expenses will be borne by you). After sightseeing, proceed to your hotel for check-in. Dinner and overnight stay at Corbett Park.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Corbett Park",
  },
  {
    day: "02",
    image: "/images/nainital.jpg",
    alt: "Nainital Lake",
    location: "NAINITAL",
    topline: ["DAY 02", "CORBETT PARK TO NAINITAL"],
    title: "Journey from Corbett Park to Nainital",
    text: "After breakfast in the morning, check out from your hotel and drive towards Nainital. On arrival, visit the famous Naina Devi Temple and explore the beautiful surroundings. After sightseeing, check in to your hotel. Enjoy your evening at leisure. Dinner and overnight stay in Nainital.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Nainital",
  },
  {
    day: "03",
    image: "/images/kanchi.png",
    alt: "Bhimtal Lake",
    location: "NAINITAL LOCAL",
    topline: ["DAY 03", "NAINITAL LOCAL SIGHTSEEING"],
    title: "Explore Kainchi Dham, Bhimtal & Naini Lake",
    text: "After breakfast, proceed for Nainital local sightseeing. Visit the famous Kainchi Dham Temple and seek blessings. Continue your journey towards the beautiful Bhimtal and enjoy the scenic views of Naini Lake. Explore the surrounding attractions and enjoy the natural beauty of the region. Return to your hotel for an overnight stay in Nainital.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Nainital",
  },
  {
    day: "04",
    image: "/images/jim.jpg",
    alt: "Delhi Departure",
    location: "DELHI DROP",
    topline: ["DAY 04", "NAINITAL TO DELHI"],
    title: "Departure from Nainital to Delhi",
    text: "After breakfast in the morning, check out from your hotel and start your drive towards Delhi. Enjoy the scenic journey as you proceed towards your destination. On arrival, you will be dropped at Delhi Railway Station. This completes your memorable and beautiful Nainital and Corbett journey.",
    meals: ["Breakfast"],
    stay: "Tour Ends: Delhi Railway Station",
  },
];

/* Converted from <section class="journey-section"> — used by: nanital_corbet.html */
export default function JourneySection() {
  return (
    <section className="journey-section">
      <div className="journey-wrap">
        <div className="journey-heading">
          <span>YOUR JOURNEY BEGINS</span>
          <h2>{"Nainital & Corbett Tour Itinerary"}</h2>
          <p>A memorable 4-day journey exploring the beautiful destinations of Uttarakhand.</p>
        </div>
        <div className="journey-timeline">
          {DAYS.map((item) => <JourneyDay key={item.day} {...item} />)}
        </div>
      </div>
    </section>
  );
}
