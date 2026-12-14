import JourneyDay from '../../components/package/JourneyDay.jsx';

const DAYS = [
  {
    day: "01",
    image: "/images/varanshi.jpg",
    alt: "Varanasi",
    location: "VARANASI",
    topline: ["DAY 01", "VARANASI LOCAL SIGHTSEEING"],
    title: "Arrival in Varanasi & Temple Sightseeing",
    text: "Pick up from Varanasi Railway Station or Airport. Visit the famous Kashi Vishwanath Temple and Sankat Mochan Hanuman Temple. In the evening, enjoy the Ganga Aarti at Dashashwamedh Ghat. Overnight stay at Varanasi.",
    meals: ["Dinner"],
    stay: "Overnight Stay: Varanasi",
  },
  {
    day: "02",
    image: "/images/ayodhya1.jpg",
    alt: "Ayodhya Ram Temple",
    location: "AYODHYA",
    topline: ["DAY 02", "VARANASI TO AYODHYA"],
    title: "Varanasi to Ayodhya via Prayagraj",
    text: "After breakfast, drive from Varanasi towards Ayodhya. En route, visit Prayagraj Triveni Sangam for a holy dip and Bada Hanuman Temple. Continue towards Ayodhya and visit Shri Ram Temple and enjoy Saryu Aarti. Check in to your hotel for an overnight stay at Ayodhya.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Ayodhya",
  },
  {
    day: "03",
    image: "/images/ayodhya2.jpg",
    alt: "Sonauli Border",
    location: "SONAULI BORDER",
    topline: ["DAY 03", "AYODHYA TO SONAULI BORDER"],
    title: "Ayodhya to Sonauli Border via Chhapaiya",
    text: "After breakfast, check out from your hotel and drive towards Sonauli Border via Chhapaiya. Reach Sonauli Border in the evening. Check in to your hotel and relax. Overnight stay at Sonauli Border.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Sonauli Border",
  },
  {
    day: "04",
    image: "/images/chitwan.jpg",
    alt: "Chitwan Nepal",
    location: "CHITWAN & POKHARA",
    topline: ["DAY 04", "SONAULI BORDER TO POKHARA"],
    title: "Journey to Pokhara via Chitwan",
    text: "After breakfast, proceed from Sonauli Border towards Pokhara via Chitwan. En route, visit Shashwat Dham. You can also enjoy Jungle Safari at your own expense. Continue your journey towards Pokhara. Check in to your hotel for an overnight stay at Pokhara.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Pokhara",
  },
  {
    day: "05",
    image: "/images/pokhara.jpg",
    alt: "Pokhara Nepal",
    location: "POKHARA",
    topline: ["DAY 05", "POKHARA LOCAL SIGHTSEEING"],
    title: "Explore Pokhara's Famous Attractions",
    text: "After breakfast, proceed for Pokhara local sightseeing. Visit Devi's Fall, Gupteshwar Temple and Phewa Lake. Explore Vindhyawasini Temple, Kundi Kot, Kedareshwar Temple and Moni River. Enjoy the beautiful surroundings of Pokhara. Overnight stay at Pokhara.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Pokhara",
  },
  {
    day: "06",
    image: "/images/pashupati.jpg",
    alt: "Manokamna Devi Temple",
    location: "MANOKAMNA TEMPLE",
    topline: ["DAY 06", "POKHARA TO KATHMANDU"],
    title: "Pokhara to Kathmandu via Manokamna Devi Temple",
    text: "After breakfast, check out from your hotel and drive towards Kathmandu. En route, visit the famous Manokamna Devi Temple. Continue your journey and reach Kathmandu. Check in to your hotel for an overnight stay at Kathmandu.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Kathmandu",
  },
  {
    day: "07",
    image: "/images/pokhara.jpg",
    alt: "Kathmandu Nepal",
    location: "KATHMANDU",
    topline: ["DAY 07", "ITINERARY NOT PROVIDED"],
    title: "Kathmandu – Day 7 Schedule to Be Confirmed",
    text: "The supplied Nepal tour document does not mention the sightseeing or travel schedule for Day 7. Please confirm the day's activities and hotel stay before publishing the final itinerary.",
    meals: ["Meals To Be Confirmed"],
    stay: "Stay: To Be Confirmed",
  },
  {
    day: "08",
    image: "/images/everst.jpg",
    alt: "Kathmandu Sightseeing",
    location: "KATHMANDU LOCAL",
    topline: ["DAY 08", "KATHMANDU LOCAL SIGHTSEEING"],
    title: "Explore Kathmandu's Heritage & Attractions",
    text: "After breakfast, proceed for Kathmandu local sightseeing. Visit Ason Bazar, Thamel and Bhaktapur Durbar. Explore Narayanhiti Palace Museum, Kapan Monastery and National Museum. Return to your hotel for an overnight stay at Kathmandu.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Kathmandu",
  },
  {
    day: "09",
    image: "/images/lumbini.jpg",
    alt: "Lumbini Nepal",
    location: "LUMBINI",
    topline: ["DAY 09", "KATHMANDU TO SONAULI BORDER"],
    title: "Kathmandu to Sonauli via Lumbini",
    text: "After breakfast, check out from your hotel and drive towards Sonauli Border. En route, visit Lumbini and the India-Nepal Border Gate. Continue towards Sonauli Border. Check in to your hotel for an overnight stay.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Sonauli Border",
  },
  {
    day: "10",
    image: "/images/gorakpur.jpg",
    alt: "Gorakhpur",
    location: "GORAKHPUR",
    topline: ["DAY 10", "SONAULI BORDER TO VARANASI"],
    title: "Return Journey via Gorakhpur",
    text: "After breakfast, check out from your hotel and drive from Sonauli Border towards Varanasi. En route, visit Gorakhpur. Reach Varanasi as per the available time. Overnight stay at Varanasi.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Varanasi",
  },
  {
    day: "11",
    image: "/images/varanshi.jpg",
    alt: "Varanasi Departure",
    location: "VARANASI DROP",
    topline: ["DAY 11", "DEPARTURE FROM VARANASI"],
    title: "Checkout & Varanasi Drop",
    text: "After breakfast, check out from your hotel. Proceed for your drop at Varanasi. Your beautiful and memorable Nepal tour comes to an end.",
    meals: ["Breakfast"],
    stay: "Tour Ends: Varanasi",
  },
];

/* Converted from <section class="journey-section"> — used by: nepal.html */
export default function JourneySection() {
  return (
    <section className="journey-section">
      <div className="journey-wrap">
        <div className="journey-heading">
          <span>YOUR JOURNEY BEGINS</span>
          <h2>Nepal Tour – 10 Nights / 11 Days Itinerary</h2>
          <p>
            A memorable journey covering Varanasi, Prayagraj, Ayodhya, Chitwan, Pokhara, Kathmandu and Lumbini.
          </p>
        </div>
        <div className="journey-timeline">
          {DAYS.map((item) => <JourneyDay key={item.day} {...item} />)}
        </div>
      </div>
    </section>
  );
}
