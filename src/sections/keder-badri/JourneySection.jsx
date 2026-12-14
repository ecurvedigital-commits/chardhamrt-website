import JourneyDay from '../../components/package/JourneyDay.jsx';

const DAYS = [
  {
    day: "01",
    image: "/images/haridwar11.png",
    alt: "Haridwar Ganga Aarti",
    location: "HARIDWAR",
    topline: ["DAY 01", "WELCOME TO HARIDWAR"],
    title: "Arrival at Haridwar",
    text: "On arrival at Haridwar Railway Station, our representative will receive you and assist with your hotel check-in. In the evening, visit the famous Ganga Aarti ceremony and explore the local market on your own. Return to the hotel for an overnight stay at Haridwar.",
    meals: ["As per Package Meal Plan"],
    stay: "Overnight Stay: Haridwar",
  },
  {
    day: "02",
    image: "/images/guptkashi1.png",
    alt: "Guptkashi",
    location: "GUPTKASHI / SITAPUR",
    topline: ["DAY 02", "HARIDWAR TO GUPTKASHI"],
    title: "Haridwar to Guptkashi / Sitapur",
    text: "After breakfast, drive towards Guptkashi / Sitapur. Enjoy the beautiful places and scenic views along the mountain route. On reaching Guptkashi / Sitapur, check in to your hotel and relax. Overnight stay at Guptkashi / Sitapur.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Guptkashi / Sitapur",
  },
  {
    day: "03",
    image: "/images/kedernath.png",
    alt: "Kedarnath Temple",
    location: "KEDARNATH",
    topline: ["DAY 03", "GUPTKASHI TO KEDARNATH"],
    title: "Guptkashi to Kedarnath Dham",
    text: "After breakfast, check out from your hotel and drive towards Gaurikund. Enjoy the beautiful places along the way. From Gaurikund, begin your trek towards Kedarnath. You can complete the trek on foot or choose a horse, pony or Doli at your own expense. On reaching Kedarnath, visit the sacred temple for Darshan and Pooja. Overnight stay at Kedarnath.",
    meals: ["As per Package Meal Plan"],
    stay: "Overnight Stay: Kedarnath",
  },
  {
    day: "04",
    image: "/images/sonprayag1.png",
    alt: "Kedarnath Valley",
    location: "KEDARNATH VALLEY",
    topline: ["DAY 04", "KEDARNATH TO GUPTKASHI"],
    title: "Kedarnath to Guptkashi / Sitapur",
    text: "After breakfast, check out from your accommodation. Enjoy the beautiful views of Kedarnath Valley and the surrounding Himalayas. Begin your return journey towards Sitapur / Guptkashi. On arrival, check in to your hotel and relax. Overnight stay at Sitapur / Guptkashi.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Sitapur / Guptkashi",
  },
  {
    day: "05",
    image: "/images/badrinath1.png",
    alt: "Badrinath",
    location: "BADRINATH",
    topline: ["DAY 05", "GUPTKASHI TO BADRINATH"],
    title: "Guptkashi / Sitapur to Badrinath via Chopta",
    text: "After breakfast, check out from your hotel and start your drive towards Badrinath. Enjoy the scenic mountain route and visit Chopta along the way. Continue your journey towards Badrinath. On arrival, check in to your hotel for an overnight stay at Badrinath.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Badrinath",
  },
  {
    day: "06",
    image: "/images/rudrapryag1.png",
    alt: "Srinagar Uttarakhand",
    location: "SRINAGAR",
    topline: ["DAY 06", "BADRINATH TO SRINAGAR"],
    title: "Badrinath to Srinagar",
    text: "After breakfast, drive towards Srinagar. Enjoy the beautiful sightseeing and scenic views along the route. On reaching Srinagar, check in to your hotel. Relax and enjoy your overnight stay at Srinagar.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Srinagar",
  },
  {
    day: "07",
    image: "/images/haridwar11.png",
    alt: "Rishikesh and Haridwar",
    location: "RISHIKESH / HARIDWAR",
    topline: ["DAY 07", "SRINAGAR TO HARIDWAR"],
    title: "Srinagar to Haridwar via Rishikesh",
    text: "After breakfast, drive towards Haridwar. Enjoy sightseeing at Ram Jhula, Parmarth Niketan and Geeta Bhavan in Rishikesh. Continue your journey towards Haridwar. On arrival, check in to your hotel for an overnight stay at Haridwar.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Haridwar",
  },
  {
    day: "08",
    image: "/images/haridwar11.png",
    alt: "Haridwar Railway Station",
    location: "HARIDWAR",
    topline: ["DAY 08", "DEPARTURE"],
    title: "Checkout & Railway Station Drop",
    text: "After breakfast, check out from your hotel at 11:30 AM. Our team will arrange your drop at Haridwar Railway Station. This completes your beautiful and memorable Kedarnath and Badrinath journey with us.",
    meals: ["Breakfast"],
    stay: "Tour Ends: Haridwar Railway Station",
  },
];

/* Converted from <section class="journey-section"> — used by: keder_badri.html */
export default function JourneySection() {
  return (
    <section className="journey-section">
      <div className="journey-wrap">
        <div className="journey-heading">
          <span>YOUR JOURNEY BEGINS</span>
          <h2>{"Kedarnath & Badrinath Yatra"}</h2>
          <p>A memorable 8-day spiritual journey through the sacred Himalayas of Uttarakhand.</p>
        </div>
        <div className="journey-timeline">
          {DAYS.map((item) => <JourneyDay key={item.day} {...item} />)}
        </div>
      </div>
    </section>
  );
}
