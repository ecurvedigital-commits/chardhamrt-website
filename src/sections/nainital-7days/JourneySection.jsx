import JourneyDay from '../../components/package/JourneyDay.jsx';

const DAYS = [
  {
    day: "01",
    image: "/images/jim.jpg",
    alt: "Corbett National Park",
    location: "CORBETT PARK",
    topline: ["DAY 01", "DELHI TO CORBETT PARK"],
    title: "Delhi to Corbett Park & Sightseeing",
    text: "Pickup from Delhi and drive towards Corbett Park. En route, visit Girija Devi Temple and Corbett Museum. You can also enjoy Corbett Jungle Safari. After sightseeing, proceed to your hotel for check-in. Overnight stay at Corbett Park.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Corbett Park",
  },
  {
    day: "02",
    image: "/images/kausani.jpg",
    alt: "Kausani Hill Station",
    location: "KAUSANI",
    topline: ["DAY 02", "CORBETT PARK TO KAUSANI"],
    title: "Corbett Park to Kausani via Ranikhet",
    text: "After breakfast, check out from your hotel and drive towards Kausani. En route, visit Ranikhet Golf Garden and Parade Ground. In the evening, arrive in Kausani and visit Gandhi Ashram. Enjoy the beautiful sunset views from Kausani. Overnight stay at Kausani.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Kausani",
  },
  {
    day: "03",
    image: "/images/kausani.jpg",
    alt: "Kausani Local Sightseeing",
    location: "KAUSANI LOCAL",
    topline: ["DAY 03", "KAUSANI LOCAL SIGHTSEEING"],
    title: "Explore Baijnath Temple & Kausani Tea Garden",
    text: "After breakfast, proceed for Kausani local sightseeing. Enjoy the beautiful sunrise views in the morning. Visit the famous Baijnath Temple, Tea Garden and Tea Factory. Explore the beautiful surroundings of Kausani and return to your hotel. Overnight stay at Kausani.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Kausani",
  },
  {
    day: "04",
    image: "/images/kanchi.png",
    alt: "Kainchi Dham Temple",
    location: "KAINCHI DHAM",
    topline: ["DAY 04", "KAUSANI TO NAINITAL"],
    title: "Kausani to Nainital via Almora",
    text: "After breakfast, check out from your hotel and drive towards Nainital. En route, visit Almora and explore Golu Devta Mandir, Kuber Mandir and Garam Pani. Also visit the sacred Neem Karoli Baba Kainchi Dham Temple. Continue your journey towards Nainital / Bhimtal. Check in to your hotel for an overnight stay.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Nainital / Bhimtal",
  },
  {
    day: "05",
    image: "/images/nainital.jpg",
    alt: "Nainital Lake",
    location: "NAINITAL",
    topline: ["DAY 05", "NAINITAL LOCAL SIGHTSEEING"],
    title: "Explore Naini Lake, Naina Devi Temple & Bhimtal",
    text: "After breakfast, proceed for Nainital local sightseeing. Visit the beautiful Naini Lake and seek blessings at Naina Devi Temple. Explore Snow View Point, Bhimtal and Tibetan Market. Enjoy shopping and explore the local attractions. Return to your hotel for an overnight stay in Nainital / Bhimtal.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Nainital / Bhimtal",
  },
  {
    day: "06",
    image: "/images/nainital.jpg",
    alt: "Tiffin Top Nainital",
    location: "NAINITAL LOCAL",
    topline: ["DAY 06", "NAINITAL LOCAL SIGHTSEEING"],
    title: "Visit Tiffin Top, Eco Cave Park & Mall Road",
    text: "After breakfast, proceed for another day of Nainital local sightseeing. Visit Tiffin Top and Eco Cave Park. Explore the famous Mall Road and enjoy the beautiful surroundings of Nainital. After sightseeing, return to your hotel. Overnight stay at Nainital / Bhimtal.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Nainital / Bhimtal",
  },
  {
    day: "07",
    image: "/images/delhi.png",
    alt: "Delhi Departure",
    location: "DELHI DROP",
    topline: ["DAY 07", "CHECKOUT & DELHI DROP"],
    title: "Departure from Nainital to Delhi",
    text: "Check out from your hotel by 12:00 PM. After completing the checkout formalities, start your journey towards Delhi. On arrival, you will be dropped at Delhi. This completes your beautiful and memorable Nainital tour.",
    meals: ["Breakfast"],
    stay: "Tour Ends: Delhi",
  },
];

/* Converted from <section class="journey-section"> — used by: nainital_7days.html */
export default function JourneySection() {
  return (
    <section className="journey-section">
      <div className="journey-wrap">
        <div className="journey-heading">
          <span>YOUR JOURNEY BEGINS</span>
          <h2>{"Nainital & Uttarakhand Tour Itinerary"}</h2>
          <p>A memorable 7-day journey exploring Corbett, Ranikhet, Kausani, Almora, Nainital and Bhimtal.</p>
        </div>
        <div className="journey-timeline">
          {DAYS.map((item) => <JourneyDay key={item.day} {...item} />)}
        </div>
      </div>
    </section>
  );
}
