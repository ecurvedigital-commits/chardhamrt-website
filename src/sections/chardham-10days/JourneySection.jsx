import JourneyDay from '../../components/package/JourneyDay.jsx';

const DAYS = [
  {
    day: "01",
    image: "/images/barkot1.png",
    alt: "Barkot",
    location: "BARKOT",
    topline: ["DAY 01", "HARIDWAR TO BARKOT"],
    title: "Haridwar to Barkot Journey",
    text: "Pickup from Haridwar and drive towards Barkot. The journey covers approximately 220 km and takes around 7–8 hours. Enjoy the beautiful mountain scenery along the way. In the evening, visit Barkot village on foot. Check in to your hotel and enjoy your overnight stay at Barkot.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Barkot",
  },
  {
    day: "02",
    image: "/images/yamnotri1.png",
    alt: "Yamunotri Temple",
    location: "YAMUNOTRI",
    topline: ["DAY 02", "YAMUNOTRI DARSHAN"],
    title: "Barkot to Janki Chatti & Yamunotri Darshan",
    text: "After breakfast, drive from Barkot to Janki Chatti. The journey covers approximately 90 km (round trip). From Janki Chatti, begin your 12 km uphill and downhill trek to Yamunotri. You can complete the trek on foot or choose a horse, pony or Doli at your own expense. Visit Yamunotri Temple and return to Janki Chatti. Later, drive back to Barkot for your overnight stay.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Barkot",
  },
  {
    day: "03",
    image: "/images/uttarkashi1.png",
    alt: "Uttarkashi",
    location: "UTTARKASHI",
    topline: ["DAY 03", "BARKOT TO UTTARKASHI"],
    title: "Barkot to Uttarkashi Journey",
    text: "After breakfast and lunch, check out from your hotel and drive towards Uttarkashi. The distance is approximately 90 km and the journey takes around 4–5 hours. Visit Tapkeshwar Mahadev Temple (Shiv Gufa), Kashi Vishwanath Temple and Uttarkashi Market, depending on available time. Arrive in Uttarkashi and check in to your hotel for an overnight stay.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Uttarkashi",
  },
  {
    day: "04",
    image: "/images/gangotri1.png",
    alt: "Gangotri Temple",
    location: "GANGOTRI",
    topline: ["DAY 04", "GANGOTRI DARSHAN"],
    title: "Uttarkashi to Gangotri & Return",
    text: "After breakfast, drive from Uttarkashi towards Gangotri. The round-trip journey covers approximately 200 km and takes around 10–12 hours. Visit Tapt Kund and the beautiful Harsil Valley. Visit Ganga Maya Temple and enjoy Ganga Snan. After completing your visit, drive back to Uttarkashi for dinner and overnight stay.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Uttarkashi",
  },
  {
    day: "05",
    image: "/images/guptkashi1.png",
    alt: "Guptkashi",
    location: "GUPTKASHI",
    topline: ["DAY 05", "UTTARKASHI TO GUPTKASHI"],
    title: "Uttarkashi to Guptkashi / Sitapur",
    text: "After breakfast, check out from your hotel and drive towards Guptkashi / Sitapur. The journey takes approximately 9–10 hours and covers around 260 km. Visit Guptkashi Shiv Temple along the way. On arrival, check in to your hotel. Enjoy dinner and overnight stay at Guptkashi / Sitapur.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Guptkashi / Sitapur",
  },
  {
    day: "06",
    image: "/images/kedernath.png",
    alt: "Kedarnath Temple",
    location: "KEDARNATH",
    topline: ["DAY 06", "KEDARNATH DARSHAN"],
    title: "Guptkashi to Sonprayag & Kedarnath Trek",
    text: "After breakfast, check out from your hotel and drive from Guptkashi to Sonprayag. From Sonprayag, reach Gaurikund using a government vehicle at your own expense. Start your approximately 22 km trek from Gaurikund to Kedarnath, which takes around 8–9 hours. You can choose to trek on foot or use a horse, pony or Doli as per your choice. Visit Kedarnath Temple for Darshan and Pooja. Overnight stay at Kedarnath.",
    meals: ["Meals Not Included"],
    stay: "Overnight Stay: Kedarnath",
  },
  {
    day: "07",
    image: "/images/sonprayag1.png",
    alt: "Sonprayag",
    location: "SONPRAYAG",
    topline: ["DAY 07", "KEDARNATH RETURN"],
    title: "Kedarnath to Gaurikund & Guptkashi",
    text: "After breakfast, check out from your stay and begin your return trek from Kedarnath to Gaurikund. The trek is approximately 22 km and takes around 8–9 hours by foot or by horse / pony as per your choice. From Gaurikund, take a government vehicle to Sonprayag. Continue your drive towards Guptkashi / Sitapur. Check in to your hotel for an overnight stay.",
    meals: ["Breakfast Not Included", "Dinner"],
    stay: "Overnight Stay: Guptkashi / Sitapur",
  },
  {
    day: "08",
    image: "/images/badrinath1.png",
    alt: "Badrinath Temple",
    location: "BADRINATH",
    topline: ["DAY 08", "BADRINATH DARSHAN"],
    title: "Guptkashi / Sitapur to Badrinath",
    text: "After breakfast, check out from your hotel and drive towards Badrinath. The journey takes approximately 6–7 hours and covers around 216 km. On arrival, visit Badrinath Temple and participate in Darshan, Pooja and rituals. Check in to your hotel and enjoy your overnight stay at Badrinath.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Badrinath",
  },
  {
    day: "09",
    image: "/images/rudrapryag1.png",
    alt: "Rudraprayag",
    location: "RUDRAPRAYAG",
    topline: ["DAY 09", "BADRINATH TO RUDRAPRAYAG"],
    title: "Badrinath to Rudraprayag / Srinagar",
    text: "After breakfast, check out from your hotel and drive towards Rudraprayag / Srinagar. The journey takes approximately 5–6 hours and covers around 190 km. Visit Dhari Devi Temple along the way. On arrival, check in to your hotel and enjoy your overnight stay at Rudraprayag / Srinagar.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Rudraprayag / Srinagar",
  },
  {
    day: "10",
    image: "/images/haridwar11.png",
    alt: "Haridwar",
    location: "HARIDWAR",
    topline: ["DAY 10", "RETURN TO HARIDWAR"],
    title: "Rudraprayag / Srinagar to Haridwar",
    text: "After breakfast, drive towards Haridwar via Rishikesh, depending on the available time. Proceed towards Haridwar or Delhi Railway Station / Bus Stand as per your drop location. You will be dropped at the Railway Station or Bus Stand. This completes your memorable and beautiful Chardham Yatra.",
    meals: ["Breakfast"],
    stay: "Tour Ends: Haridwar / Delhi",
  },
];

/* Converted from <section class="journey-section"> — used by: chardham_10days.html */
export default function JourneySection() {
  return (
    <section className="journey-section">
      <div className="journey-wrap">
        <div className="journey-heading">
          <span>YOUR JOURNEY BEGINS</span>
          <h2>Explore the Chardham Journey</h2>
          <p>A memorable 10-day spiritual journey through the sacred land of Uttarakhand.</p>
        </div>
        <div className="journey-timeline">
          {DAYS.map((item) => <JourneyDay key={item.day} {...item} />)}
        </div>
      </div>
    </section>
  );
}
