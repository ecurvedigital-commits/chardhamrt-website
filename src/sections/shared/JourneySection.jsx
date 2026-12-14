import JourneyDay from '../../components/package/JourneyDay.jsx';

const DAYS = [
  {
    day: "01",
    image: "/images/guptkashi1.png",
    alt: "Guptkashi and Sitapur",
    location: "GUPTKASHI / SITAPUR",
    topline: ["DAY 01", "HARIDWAR TO GUPTKASHI"],
    title: "Haridwar to Guptkashi / Sitapur",
    text: "Pickup from Haridwar and drive towards Guptkashi / Sitapur. Enjoy the beautiful sightseeing along the way. On arrival at Guptkashi / Sitapur, check in to your hotel. Relax and enjoy your stay. Overnight stay at Guptkashi / Sitapur.",
    meals: ["As per package meal plan"],
    stay: "Overnight Stay: Guptkashi / Sitapur",
  },
  {
    day: "02",
    image: "/images/kedernath.png",
    alt: "Kedarnath Temple",
    location: "KEDARNATH",
    topline: ["DAY 02", "KEDARNATH DARSHAN"],
    title: "Guptkashi to Kedarnath via Sonprayag",
    text: "Early in the morning, drive towards Sonprayag. From Sonprayag, take a government jeep to Gaurikund. The government jeep fare is ₹50 per person, payable directly. From Gaurikund, begin your 18–20 km trek towards Kedarnath. After reaching Kedarnath, check in to your hotel. Overnight stay at Kedarnath.",
    meals: ["Breakfast", "Lunch"],
    stay: "Overnight Stay: Kedarnath",
  },
  {
    day: "03",
    image: "/images/gauri.jpg",
    alt: "Kedarnath Return Trek",
    location: "GUPTKASHI / SITAPUR",
    topline: ["DAY 03", "KEDARNATH TO GUPTKASHI"],
    title: "Return Trek to Gaurikund & Drive to Guptkashi",
    text: "Early in the morning, start your return trek from Kedarnath towards Gaurikund. After reaching Gaurikund, drive towards Guptkashi / Sitapur. Enjoy the places along the way. On arrival, check in to your hotel. Overnight stay at Guptkashi / Sitapur.",
    meals: ["As per package meal plan"],
    stay: "Overnight Stay: Guptkashi / Sitapur",
  },
  {
    day: "04",
    image: "/images/haridwar11.png",
    alt: "Rishikesh and Haridwar",
    location: "RISHIKESH / HARIDWAR",
    topline: ["DAY 04", "RISHIKESH TO HARIDWAR"],
    title: "Rishikesh Sightseeing & Haridwar Drop",
    text: "After breakfast, drive towards Haridwar. Visit Lakshman Jhula, Ram Jhula, Parmarth Lok Ashram and Geeta Bhavan in Rishikesh. After sightseeing, proceed towards Haridwar. You will be dropped at Haridwar. This completes your beautiful and memorable Kedarnath Yatra.",
    meals: ["Breakfast"],
    stay: "Tour Ends: Haridwar",
  },
];

/* Converted from <section class="journey-section"> — used by: kedernath.html, test.html */
export default function JourneySection() {
  return (
    <section className="journey-section">
      <div className="journey-wrap">
        <div className="journey-heading">
          <span>YOUR JOURNEY BEGINS</span>
          <h2>Kedarnath Yatra Itinerary</h2>
          <p>A divine 4-day spiritual journey from Haridwar to Baba Kedarnath.</p>
        </div>
        <div className="journey-timeline">
          {DAYS.map((item) => <JourneyDay key={item.day} {...item} />)}
        </div>
      </div>
    </section>
  );
}
