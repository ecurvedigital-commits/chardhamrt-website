import JourneyDay from '../../components/package/JourneyDay.jsx';

const DAYS = [
  {
    day: "01",
    image: "/images/haridwar11.png",
    alt: "Haridwar Ganga Aarti",
    location: "HARIDWAR",
    topline: ["DAY 01", "ARRIVAL IN HARIDWAR"],
    title: "Arrival in Haridwar & Local Sightseeing",
    text: "Pickup from Haridwar Railway Station and transfer to your hotel for check-in. In the evening, visit Haridwar market and experience the divine Ganga Aarti. After dinner, return to your hotel. Overnight stay in Haridwar.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Haridwar",
  },
  {
    day: "02",
    image: "/images/pipal.png",
    alt: "Pipalkoti Uttarakhand",
    location: "PIPALKOTI",
    topline: ["DAY 02", "HARIDWAR TO PIPALKOTI"],
    title: "Haridwar to Pipalkoti via Sightseeing",
    text: "After breakfast, check out from your hotel and drive towards Pipalkoti. Enjoy beautiful sightseeing along the way, including the scenic views of Uttarakhand. On arrival at Pipalkoti, check in to your hotel. After dinner, enjoy an overnight stay in Pipalkoti.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Pipalkoti",
  },
  {
    day: "03",
    image: "/images/badrinath1.png",
    alt: "Badrinath Temple",
    location: "BADRINATH DHAM",
    topline: ["DAY 03", "PIPALKOTI TO BADRINATH"],
    title: "Pipalkoti to Badrinath Dham",
    text: "After breakfast, check out from your hotel and drive towards Shri Badrinath Dham. On arrival, visit the sacred Badrinath Temple and participate in Darshan, Pooja and religious rituals. Experience the peaceful spiritual atmosphere of this holy destination. After dinner, enjoy an overnight stay in Badrinath.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Badrinath",
  },
  {
    day: "04",
    image: "/images/dhari.png",
    alt: "Dhari Devi Temple",
    location: "DHARI DEVI / SRINAGAR",
    topline: ["DAY 04", "BADRINATH TO SRINAGAR"],
    title: "Badrinath to Srinagar via Dhari Devi Temple",
    text: "After breakfast, check out from your hotel and drive towards Srinagar. During the journey, visit the sacred Dhari Devi Temple and enjoy the beautiful surroundings. Continue your drive towards Srinagar. On arrival, check in to your hotel. Overnight stay in Srinagar.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Srinagar",
  },
  {
    day: "05",
    image: "/images/rudrapryag1.png",
    alt: "Devprayag and Rishikesh",
    location: "DEVPRAYAG / RISHIKESH",
    topline: ["DAY 05", "SRINAGAR TO HARIDWAR"],
    title: "Srinagar to Haridwar via Devprayag & Rishikesh",
    text: "After breakfast, check out from your hotel and drive towards Haridwar. En route, visit the holy confluence at Devprayag and enjoy sightseeing in Rishikesh. On reaching Haridwar, visit Chandi Devi Temple, Mansa Devi Temple and other local attractions. After dinner, return to your hotel. Overnight stay in Haridwar.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Haridwar",
  },
  {
    day: "06",
    image: "/images/haridwar11.png",
    alt: "Haridwar Departure",
    location: "HARIDWAR",
    topline: ["DAY 06", "DEPARTURE"],
    title: "Hotel Checkout & Tour Ends",
    text: "After breakfast, get ready to check out from your hotel by 11:30 AM. Complete the checkout formalities and proceed for your onward journey. This marks the end of your beautiful and memorable Badrinath Yatra.",
    meals: ["Breakfast"],
    stay: "Tour Ends: Haridwar",
  },
];

/* Converted from <section class="journey-section"> — used by: badrinath.html */
export default function JourneySection() {
  return (
    <section className="journey-section">
      <div className="journey-wrap">
        <div className="journey-heading">
          <span>YOUR JOURNEY BEGINS</span>
          <h2>Badrinath Yatra Itinerary</h2>
          <p>A divine 6-day spiritual journey from Haridwar to Shri Badrinath Dham.</p>
        </div>
        <div className="journey-timeline">
          {DAYS.map((item) => <JourneyDay key={item.day} {...item} />)}
        </div>
      </div>
    </section>
  );
}
