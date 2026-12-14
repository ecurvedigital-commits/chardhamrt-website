import JourneyDay from '../../components/package/JourneyDay.jsx';

const DAYS = [
  {
    day: "01",
    image: "/images/haridwar11.png",
    alt: "Dehradun Arrival",
    location: "DEHRADUN",
    topline: ["DAY 01", "ARRIVAL IN DEHRADUN"],
    title: "Arrival and Hotel Stay in Dehradun",
    text: "Our team will pick you up from Dehradun Airport or Railway Station and transfer you to your hotel. After check-in, our staff will conduct a briefing session and measure the body weight of each passenger. Attendance at this briefing is important for the helicopter journey. Enjoy dinner and an overnight stay at the hotel in Dehradun.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Dehradun",
  },
  {
    day: "02",
    image: "/images/yamnotri1.png",
    alt: "Yamunotri Temple",
    location: "YAMUNOTRI",
    topline: ["DAY 02", "DEHRADUN TO YAMUNOTRI"],
    title: "Dehradun to Kharsali and Yamunotri Darshan",
    text: "Early in the morning, fly from Sahastradhara Helipad, Dehradun, to Kharsali Helipad. From Kharsali, travel by vehicle to Janki Chatti. From Janki Chatti, proceed towards Yamunotri Temple via an approximately 5 km trek. Pony or Palki arrangements are available as per the package terms. After completing Yamunotri Darshan, return to Kharsali Helipad. Enjoy dinner and an overnight stay at Kharsali.",
    meals: ["Breakfast", "Lunch", "Dinner"],
    stay: "Overnight Stay: Kharsali",
  },
  {
    day: "03",
    image: "/images/gangotri1.png",
    alt: "Gangotri Temple",
    location: "GANGOTRI",
    topline: ["DAY 03", "KHARSALI TO GANGOTRI"],
    title: "Kharsali to Harsil and Gangotri Darshan",
    text: "Early in the morning, after breakfast, fly from Kharsali Helipad to Harsil Helipad. Upon arrival at Harsil, known as Mini Switzerland, travel approximately 22 km by road to Gangotri Temple. The drive takes around 50 minutes. Visit Gangotri Temple and seek the blessings of Goddess Ganga. After Darshan, return to Harsil for an overnight stay.",
    meals: ["Breakfast", "Lunch", "Dinner"],
    stay: "Overnight Stay: Harsil",
  },
  {
    day: "04",
    image: "/images/kedernath.png",
    alt: "Kedarnath Temple",
    location: "KEDARNATH",
    topline: ["DAY 04", "GANGOTRI TO KEDARNATH"],
    title: "Harsil to Guptkashi and Kedarnath Darshan",
    text: "Early in the morning, after breakfast, fly from Harsil Helipad to Guptkashi Helipad. The helicopter will land approximately 500 metres from Kedarnath Temple. Our ground staff will assist passengers with VIP Darshan at the sacred Kedarnath Temple. After completing Darshan, return to Guptkashi Helipad. Enjoy dinner and an overnight stay at Guptkashi.",
    meals: ["Breakfast", "Lunch", "Dinner"],
    stay: "Overnight Stay: Guptkashi",
  },
  {
    day: "05",
    image: "/images/badrinath1.png",
    alt: "Badrinath Temple",
    location: "BADRINATH",
    topline: ["DAY 05", "KEDARNATH TO BADRINATH"],
    title: "Guptkashi to Badrinath and Temple Darshan",
    text: "Early in the morning, after breakfast, fly from Guptkashi Helipad to Badrinath Helipad. Upon arrival, our team will transfer you to your hotel near the temple for check-in. Our staff will assist you with a smooth and hassle-free Darshan at Badrinath Temple. After Darshan, return to your hotel for dinner and an overnight stay in Badrinath.",
    meals: ["Breakfast", "Lunch", "Dinner"],
    stay: "Overnight Stay: Badrinath",
  },
  {
    day: "06",
    image: "/images/haridwar11.png",
    alt: "Dehradun Departure",
    location: "DEHRADUN",
    topline: ["DAY 06", "BADRINATH TO DEHRADUN"],
    title: "Return to Dehradun and Tour Departure",
    text: "Early in the morning, after breakfast, board your helicopter from Badrinath Helipad for the return journey to Dehradun Helipad. Upon arrival, our team will assist with your onward drop at Dehradun. This marks the completion of your memorable Chardham Helicopter Yatra.",
    meals: ["Breakfast"],
    stay: "Tour Ends: Dehradun",
  },
];

/* Converted from <section class="journey-section"> — used by: chardham_heli.html */
export default function JourneySection() {
  return (
    <section className="journey-section">
      <div className="journey-wrap">
        <div className="journey-heading">
          <span>YOUR JOURNEY BEGINS</span>
          <h2>Chardham Helicopter Yatra</h2>
          <p>
            Experience the divine blessings of Yamunotri, Gangotri, Kedarnath and Badrinath in a memorable 6-day helicopter journey.
          </p>
        </div>
        <div className="journey-timeline">
          {DAYS.map((item) => <JourneyDay key={item.day} {...item} />)}
        </div>
      </div>
    </section>
  );
}
