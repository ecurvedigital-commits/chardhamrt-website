import JourneyDay from '../../components/package/JourneyDay.jsx';

const DAYS = [
  {
    day: "01",
    image: "/images/ayodhya1.jpg",
    alt: "Ayodhya",
    location: "AYODHYA",
    topline: ["PRAYAGRAJ TO AYODHYA"],
    title: "Welcome to Ayodhya – Arrival & Sightseeing",
    text: "Pick up from Prayagraj Airport or Railway Station. Transfer to your hotel and complete the check-in process at 12:00 PM. After lunch, visit Bada Hanuman Temple and Shaktipeeth. In the evening, attend the divine Saryu Aarti. Return to your hotel for dinner and overnight stay at Ayodhya.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Ayodhya",
  },
  {
    day: "02",
    image: "/images/assi.jpg",
    alt: "Chitrakoot",
    location: "CHITRAKOOT",
    topline: ["AYODHYA TO CHITRAKOOT TO PRAYAGRAJ"],
    title: "Chitrakoot Sightseeing & Prayagraj Sangam Aarti",
    text: "In the morning, after breakfast, proceed towards Chitrakoot. Visit Hanuman Dhara Waterfall Temple, the mystical Gupt Godavari Caves and the beautiful Janaki Kund. In the evening, visit Prayagraj and attend the sacred Sangam Aarti. After darshan, check in to your hotel. Enjoy dinner and overnight stay at Prayagraj.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Prayagraj",
  },
  {
    day: "03",
    image: "/images/ayodhya2.jpg",
    alt: "Ram Mandir Ayodhya",
    location: "AYODHYA",
    topline: ["PRAYAGRAJ TO AYODHYA"],
    title: "Ayodhya Local Sightseeing & Temple Darshan",
    text: "Early in the morning, after breakfast, proceed towards Ayodhya from Prayagraj. After reaching Ayodhya, check in to your hotel. After lunch, proceed for local sightseeing. Visit Hanuman Garhi, Shri Ram Mandir and Lata Mangeshkar Chowk. In the evening, attend the divine Saryu Aarti. Return to your hotel for dinner and overnight stay at Ayodhya.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Ayodhya",
  },
  {
    day: "04",
    image: "/images/dash.jpg",
    alt: "Varanasi",
    location: "VARANASI",
    topline: ["AYODHYA TO VARANASI"],
    title: "Temple Visit & Journey to Varanasi",
    text: "Early in the morning, after breakfast, check out from your hotel. Proceed to visit Jain Mandir and Swaminarayan Temple. After completing the temple visits, continue your journey towards Varanasi. On arrival, check in to your hotel. Enjoy dinner and overnight stay at Varanasi.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Varanasi",
  },
  {
    day: "05",
    image: "/images/kashi.jpg",
    alt: "Varanasi Ghats",
    location: "VARANASI LOCAL",
    topline: ["VARANASI LOCAL SIGHTSEEING"],
    title: "Explore the Spiritual Beauty of Varanasi",
    text: "In the morning, after breakfast, proceed for Varanasi local sightseeing. Visit the beautiful Assi Ghat, sacred Kaal Bhairav Temple and Annapurna Mata Temple. In the evening, experience the divine Ganga Aarti at the holy Ganga Ghats. Return to your hotel for dinner and overnight stay at Varanasi.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Varanasi",
  },
  {
    day: "06",
    image: "/images/sarnath.jpg",
    alt: "Sarnath",
    location: "SARNATH",
    topline: ["VARANASI TO SARNATH"],
    title: "Discover the Historical Heritage of Sarnath",
    text: "In the morning, after breakfast, check out from your hotel and proceed towards Sarnath from Varanasi. Visit Sarnath Museum, the historic Ashoka Pillar and Chaukhandi Stupa. Explore the historical and spiritual significance of these famous attractions. After sightseeing, return to Varanasi. Enjoy dinner and overnight stay at Varanasi.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Varanasi",
  },
  {
    day: "07",
    image: "/images/kashi.jpg",
    alt: "Varanasi Departure",
    location: "VARANASI DEPARTURE",
    topline: ["DEPARTURE FROM VARANASI"],
    title: "Checkout & Airport / Railway Station Drop",
    text: "In the morning, after breakfast, check out from your hotel at 11:00 AM. Proceed towards Varanasi Airport or Railway Station. Drop at your preferred departure point for your onward journey. Here your beautiful and memorable Ayodhya Tour comes to an end.",
    meals: ["Breakfast"],
    stay: "Tour Ends: Varanasi Airport / Railway Station",
  },
];

/* Converted from <section class="journey-section"> — used by: varanshi.html */
export default function JourneySection() {
  return (
    <section className="journey-section">
      <div className="journey-wrap">
        <div className="journey-heading">
          <span>YOUR JOURNEY BEGINS</span>
          <h2>Varanasi Tour – 6 Nights / 7 Days Itinerary</h2>
          <p>A spiritual journey covering Prayagraj, Chitrakoot, Ayodhya and Varanasi.</p>
        </div>
        <div className="journey-timeline">
          {DAYS.map((item) => <JourneyDay key={item.day} {...item} />)}
        </div>
      </div>
    </section>
  );
}
