import JourneyDay from '../../components/package/JourneyDay.jsx';

const DAYS = [
  {
    day: "01",
    image: "/images/haridwar11.png",
    alt: "Haridwar Ganga Aarti",
    location: "HARIDWAR",
    topline: ["DAY 01", "HARIDWAR ARRIVAL"],
    title: "Arrival and Stay in Haridwar",
    text: "You will be picked up from Haridwar Railway Station and transferred to the hotel. After lunch, you will have free time to explore Haridwar at your own convenience. In the evening, you can attend the Ganga Aarti and visit Haridwar Market (expenses will be borne by you). Afterward, return to the hotel for dinner and an overnight stay in Haridwar.",
    meals: ["Lunch", "Dinner"],
    stay: "Overnight Stay: Haridwar",
  },
  {
    day: "02",
    image: "/images/barkot1.png",
    alt: "Barkot waterfall",
    location: "BARKOT",
    topline: ["DAY 02", "HARIDWAR TO BARKOT"],
    title: "Journey from Haridwar to Barkot",
    text: "After breakfast in the morning, depart from Haridwar for Barkot. Lunch arrangements will be made along the way. The distance from Haridwar to Barkot is approximately 220 kilometres, and the journey will take around 7 to 8 hours. In the evening, reach Barkot and proceed to the hotel for an overnight stay.",
    meals: ["Breakfast", "Lunch", "Dinner"],
    stay: "Overnight Stay: Barkot",
  },
  {
    day: "03",
    image: "/images/yamnotri1.png",
    alt: "Yamunotri Temple",
    location: "YAMUNOTRI",
    topline: ["DAY 03", "YAMUNOTRI DARSHAN"],
    title: "Darshan at Maa Yamunotri Dham",
    text: "At 5:00 AM, after tea and breakfast in Barkot, depart for Maa Yamunotri Darshan. After reaching Janki Chatti, undertake the 6-kilometre journey to Yamunotri on foot, by horse or by palanquin (Doli). The expenses for horses or palanquins must be borne separately by the passengers. After completing the darshan, return from Janki Chatti to the hotel. Dinner and an overnight stay will be arranged in Barkot.",
    meals: ["Breakfast", "Lunch", "Dinner"],
    stay: "Overnight Stay: Barkot",
  },
  {
    day: "04",
    image: "/images/uttarkashi1.png",
    alt: "Uttarkashi Temple",
    location: "UTTARKASHI",
    topline: ["DAY 04", "BARKOT TO UTTARKASHI"],
    title: "Journey from Barkot to Uttarkashi",
    text: "After tea and breakfast in Barkot, depart for Uttarkashi. Lunch will be served at the Barkot hotel at 11:30 AM. The distance from Barkot to Uttarkashi is approximately 90 kilometres, and the journey will take around 4 to 5 hours. Continue towards Uttarkashi. En route, visit Shiv Gufa and seek blessings at Kashi Vishwanath Temple in Uttarkashi.",
    meals: ["Tea & Breakfast", "Lunch"],
    stay: "Arrival: Uttarkashi",
  },
  {
    day: "05",
    image: "/images/gangotri1.png",
    alt: "Gangotri Temple",
    location: "GANGOTRI",
    topline: ["DAY 05", "GANGOTRI DARSHAN"],
    title: "Gangotri Dham Darshan and Visit to Harsil Valley",
    text: "Early in the morning, after tea and breakfast in Uttarkashi, depart for Gangotri. The journey will cover approximately 200 kilometres and take around 10 to 12 hours. En route, take a bath in the hot water springs at Gangnani, followed by Gangotri Temple Darshan and Ganga Puja. After lunch, visit the beautiful Harsil Valley. Dinner and overnight accommodation will be arranged at the hotel in Uttarkashi.",
    meals: ["Breakfast", "Lunch", "Dinner"],
    stay: "Overnight Stay: Uttarkashi",
  },
  {
    day: "06",
    image: "/images/guptkashi1.png",
    alt: "Guptkashi",
    location: "GUPTKASHI",
    topline: ["DAY 06", "UTTARKASHI TO GUPTKASHI"],
    title: "Journey from Uttarkashi to Guptkashi",
    text: "At 5:00 AM, after tea and breakfast in Uttarkashi, depart for Guptkashi. The journey will cover approximately 260 kilometres and take around 9 to 10 hours. There are no major sightseeing attractions along this route, and since the journey is long, an early morning departure from Uttarkashi is necessary. Upon reaching Guptkashi / Sitapur in the evening, dinner and overnight accommodation will be arranged.",
    meals: ["Breakfast", "Lunch", "Dinner"],
    stay: "Overnight Stay: Guptkashi / Sitapur",
  },
  {
    day: "07",
    image: "/images/kedernath.png",
    alt: "Kedarnath Temple",
    location: "KEDARNATH",
    topline: ["DAY 07", "KEDARNATH DARSHAN"],
    title: "Kedarnath Dham Trek and Darshan",
    text: "After tea and breakfast in Guptkashi, depart for Sonprayag. From Sonprayag, travel to Gaurikund using a government-operated vehicle. After reaching Gaurikund, proceed towards Kedarnath on foot, by horse or by palanquin (Doli). The trekking distance is approximately 20 kilometres. Seek blessings at Baba Kedarnath Temple. Dormitory or basic room accommodation will be arranged for the overnight stay in Kedarnath.",
    meals: ["Breakfast", "Lunch", "Dinner Not Included"],
    stay: "Overnight Stay: Kedarnath",
  },
  {
    day: "08",
    image: "/images/sonprayag1.png",
    alt: "Kedarnath mountain route",
    location: "SONPRAYAG",
    topline: ["DAY 08", "KEDARNATH RETURN"],
    title: "Return from Kedarnath to Guptkashi / Sitapur",
    text: "In the morning, return from Kedarnath to Gaurikund on foot, by horse or by palanquin. From Gaurikund, travel to Sonprayag by government-operated jeep. All passengers will be picked up after reaching the Sonprayag parking area. The distance from Sonprayag to Sitapur / Guptkashi is approximately 40 kilometres, and the journey will take around 3 to 4 hours. After reaching the hotel, meals and overnight accommodation will be arranged.",
    meals: ["Breakfast", "Lunch", "Dinner"],
    stay: "Overnight Stay: Sitapur / Guptkashi",
  },
  {
    day: "09",
    image: "/images/badrinath1.png",
    alt: "Badrinath Temple",
    location: "BADRINATH",
    topline: ["DAY 09", "BADRINATH JOURNEY"],
    title: "Journey from Guptkashi / Sitapur to Badrinath",
    text: "At 5:00 AM, after tea and breakfast in Guptkashi / Sitapur, depart for Badrinath. The journey will cover approximately 216 kilometres and take around 6 to 7 hours. Lunch will be served in Chamoli, followed by arrival in Badrinath in the evening. Dinner and overnight accommodation will be arranged in Badrinath.",
    meals: ["Breakfast", "Lunch", "Dinner"],
    stay: "Overnight Stay: Badrinath",
  },
  {
    day: "10",
    image: "/images/rudrapryag1.png",
    alt: "Rudraprayag confluence",
    location: "RUDRAPRAYAG",
    topline: ["DAY 10", "BADRINATH TO RUDRAPRAYAG"],
    title: "Journey from Badrinath to Rudraprayag / Srinagar",
    text: "In the morning, depart from Badrinath for Rudraprayag / Srinagar. The journey will cover approximately 190 kilometres and take around 5 to 6 hours. En route, visit Dhari Devi Temple and the Rudraprayag Sangam. After dinner, overnight accommodation will be arranged in Rudraprayag / Srinagar.",
    meals: ["Breakfast", "Lunch", "Dinner"],
    stay: "Overnight Stay: Rudraprayag / Srinagar",
  },
  {
    day: "11",
    image: "/images/haridwar11.png",
    alt: "Devprayag and Rishikesh",
    location: "HARIDWAR",
    topline: ["DAY 11", "RETURN TO HARIDWAR"],
    title: "Return from Rudraprayag / Srinagar to Haridwar",
    text: "At 6:00 AM, after tea and breakfast in Rudraprayag / Srinagar, check out from the hotel and depart for Haridwar. En route, visit Devprayag, Karnaprayag and Rishikesh. Arrive in Haridwar in the evening. After reaching the hotel in Haridwar, dinner and overnight accommodation will be arranged.",
    meals: ["Breakfast", "Lunch", "Dinner"],
    stay: "Overnight Stay: Haridwar",
  },
  {
    day: "12",
    image: "/images/chardham.png",
    alt: "Haridwar temple",
    location: "TOUR END",
    topline: ["DAY 12", "DEPARTURE"],
    title: "Conclusion of the Char Dham Yatra",
    text: "At 7:00 AM, after tea and breakfast, passengers who wish to explore the market or go shopping will have free time until 11:00 AM. All rooms must be checked out by 11:30 AM. This marks the conclusion of your memorable Char Dham Yatra.",
    meals: ["Tea", "Breakfast"],
    stay: "Tour Completed",
  },
];

/* Converted from <section class="journey-section"> — used by: chardham_english.html */
export default function JourneySection() {
  return (
    <section className="journey-section">
      <div className="journey-wrap">
        <div className="journey-heading">
          <span>YOUR JOURNEY BEGINS</span>
          <h2>Explore the Journey</h2>
          <p>A memorable spiritual experience in the sacred land of Uttarakhand.</p>
        </div>
        <div className="journey-timeline">
          {DAYS.map((item) => <JourneyDay key={item.day} {...item} />)}
        </div>
      </div>
    </section>
  );
}
