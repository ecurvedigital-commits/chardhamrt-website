import JourneyDay from '../../components/package/JourneyDay.jsx';

const DAYS = [
  {
    day: "01",
    image: "/images/barkot1.png",
    alt: "Barkot",
    location: "BARKOT",
    topline: ["DAY 01", "HARIDWAR TO BARKOT"],
    title: "Haridwar to Barkot",
    text: "After breakfast, drive from Haridwar towards Barkot. The journey takes approximately 7–8 hours and covers around 220 km. In the evening, visit Barkot village on foot. Check in to your hotel and relax. Enjoy your overnight stay at Barkot.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Barkot",
  },
  {
    day: "02",
    image: "/images/yamnotri1.png",
    alt: "Yamunotri Temple",
    location: "YAMUNOTRI",
    topline: ["DAY 02", "BARKOT TO YAMUNOTRI"],
    title: "Barkot to Janki Chatti & Yamunotri",
    text: "After breakfast, drive from Barkot to Janki Chatti. The journey covers approximately 90 km up and down and takes around 2 hours. From Janki Chatti, start your 12 km uphill and downhill trek to Yamunotri. You can complete the trek on foot or choose a horse, pony or Doli at your own expense. Visit Yamunotri Temple and return to Janki Chatti.",
    meals: ["As per Package Meal Plan"],
    stay: "Night Stay: As per Hotel Arrangement",
  },
  {
    day: "03",
    image: "/images/uttarkashi1.png",
    alt: "Uttarkashi",
    location: "UTTARKASHI",
    topline: ["DAY 03", "BARKOT TO UTTARKASHI"],
    title: "Barkot to Uttarkashi",
    text: "After breakfast and lunch, check out from your hotel and drive towards Uttarkashi. The journey covers approximately 90 km and takes around 4–5 hours. Visit Tapkeshwar Mahadev Temple (Shiv Gufa), Kashi Vishwanath Temple and Uttarkashi Market, depending on available time. On arrival, check in to your hotel for an overnight stay at Uttarkashi.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Uttarkashi",
  },
  {
    day: "04",
    image: "/images/gangotri1.png",
    alt: "Gangotri Temple",
    location: "GANGOTRI",
    topline: ["DAY 04", "UTTARKASHI TO GANGOTRI"],
    title: "Uttarkashi to Gangotri & Return",
    text: "After breakfast, drive from Uttarkashi towards Gangotri. The round trip covers approximately 200 km and takes around 10–12 hours. Visit Tapt Kund and the beautiful Harshil Valley along the way. Visit Ganga Maya Temple and enjoy Ganga Snan at Gangotri. Later, drive back to Uttarkashi for dinner and overnight stay.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Uttarkashi",
  },
  {
    day: "05",
    image: "/images/haridwar11.png",
    alt: "Haridwar",
    location: "HARIDWAR",
    topline: ["DAY 05", "RETURN TO HARIDWAR"],
    title: "Uttarkashi to Haridwar",
    text: "After breakfast, check out from your hotel and drive towards Haridwar. Enjoy the scenic journey through the beautiful mountains. On arrival, your Yamunotri and Gangotri Yatra comes to an end. Thank you for travelling with us and making this journey memorable.",
    meals: ["Breakfast Only"],
    stay: "Tour Ends: Haridwar",
  },
];

/* Converted from <section class="journey-section"> — used by: gangotri_yamnotri.html */
export default function JourneySection() {
  return (
    <section className="journey-section">
      <div className="journey-wrap">
        <div className="journey-heading">
          <span>YOUR JOURNEY BEGINS</span>
          <h2>{"Yamunotri & Gangotri Yatra Itinerary"}</h2>
          <p>A beautiful 5-day spiritual journey through the sacred Himalayan destinations of Uttarakhand.</p>
        </div>
        <div className="journey-timeline">
          {DAYS.map((item) => <JourneyDay key={item.day} {...item} />)}
        </div>
      </div>
    </section>
  );
}
