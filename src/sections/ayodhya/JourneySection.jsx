import JourneyDay from '../../components/package/JourneyDay.jsx';

const DAYS = [
  {
    day: "01",
    image: "/images/prayagraj.jpg",
    alt: "Prayagraj",
    location: "PRAYAGRAJ",
    topline: ["DAY 01", "ARRIVAL IN PRAYAGRAJ"],
    title: "Welcome to Prayagraj",
    text: "Pick up from Prayagraj Railway Station or Bus Stand. Transfer to your hotel and complete the check-in process. After lunch, visit Hanuman Temple and other nearby places. Return to your hotel for an overnight stay at Prayagraj.",
    meals: ["As per package meal plan"],
    stay: "Overnight Stay: Prayagraj",
  },
  {
    day: "02",
    image: "/images/chit.png",
    alt: "Chitrakoot Ram Ghat",
    location: "CHITRAKOOT",
    topline: ["DAY 02", "PRAYAGRAJ TO CHITRAKOOT"],
    title: "Chitrakoot Sightseeing & Return to Prayagraj",
    text: "After breakfast, drive towards Chitrakoot. Visit Ram Ghat, Lakshman Pahad and Hanuman Pahad. After completing the sightseeing, return to Prayagraj. Check in to your hotel for an overnight stay at Prayagraj.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Prayagraj",
  },
  {
    day: "03",
    image: "/images/ayodhya2.jpg",
    alt: "Ayodhya",
    location: "AYODHYA",
    topline: ["DAY 03", "PRAYAGRAJ TO AYODHYA"],
    title: "Journey to Ayodhya",
    text: "After breakfast, check out from your hotel and drive towards Ayodhya. On arrival, check in to your hotel and relax. Enjoy your overnight stay at Ayodhya.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Ayodhya",
  },
  {
    day: "04",
    image: "/images/ayodhya1.jpg",
    alt: "Ram Janmabhoomi Ayodhya",
    location: "AYODHYA LOCAL",
    topline: ["DAY 04", "AYODHYA LOCAL SIGHTSEEING"],
    title: "Explore Ayodhya's Sacred Temples",
    text: "After breakfast, proceed for Ayodhya local sightseeing. Visit Ram Janmabhoomi, Kanak Bhawan, Hanuman Garhi and Gulab Bari. Explore the spiritual surroundings of Ayodhya. Return to your hotel for an overnight stay at Ayodhya.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Ayodhya",
  },
  {
    day: "05",
    image: "/images/varanshi.jpg",
    alt: "Varanasi Ganga Ghat",
    location: "VARANASI",
    topline: ["DAY 05", "AYODHYA TO VARANASI"],
    title: "Journey to Varanasi & Evening Ganga Ceremony",
    text: "After breakfast, check out from your hotel and drive towards Varanasi. In the evening, enjoy the famous Ganga Ceremony and explore Varanasi Market by yourself. Check in to your hotel for an overnight stay at Varanasi.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Varanasi",
  },
  {
    day: "06",
    image: "/images/kashi.jpg",
    alt: "Kashi Vishwanath Temple",
    location: "VARANASI LOCAL",
    topline: ["DAY 06", "VARANASI LOCAL SIGHTSEEING"],
    title: "Kashi Vishwanath Temple & Assi Ghat",
    text: "After breakfast, proceed for Varanasi local sightseeing. Visit the famous Kashi Vishwanath Temple and Assi Ghat. Explore the spiritual atmosphere of Varanasi. Return to your hotel for an overnight stay at Varanasi.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Varanasi",
  },
  {
    day: "07",
    image: "/images/varanshi.jpg",
    alt: "Tibetan Temple Varanasi",
    location: "VARANASI LOCAL",
    topline: ["DAY 07", "VARANASI LOCAL SIGHTSEEING"],
    title: "Tibetan Temple & Ganga Ceremony",
    text: "After breakfast, proceed for Varanasi local sightseeing. Visit the Tibetan Temple and enjoy the Ganga Ceremony. Explore the local surroundings of Varanasi. Return to your hotel for an overnight stay at Varanasi.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Varanasi",
  },
  {
    day: "08",
    image: "/images/kashi.jpg",
    alt: "Varanasi Railway Station",
    location: "VARANASI DEPARTURE",
    topline: ["DAY 08", "DEPARTURE FROM VARANASI"],
    title: "Checkout & Railway Station Drop",
    text: "After breakfast, check out from your hotel by 11:30 AM. Proceed towards the Railway Station. Drop at the station for your onward journey. Your beautiful and memorable Ayodhya Tour comes to an end.",
    meals: ["As per package meal plan"],
    stay: "Tour Ends: Varanasi Railway Station",
  },
];

/* Converted from <section class="journey-section"> — used by: ayodhya.html */
export default function JourneySection() {
  return (
    <section className="journey-section">
      <div className="journey-wrap">
        <div className="journey-heading">
          <span>YOUR JOURNEY BEGINS</span>
          <h2>Ayodhya Tour – 7 Nights / 8 Days Itinerary</h2>
          <p>A spiritual journey covering Prayagraj, Chitrakoot, Ayodhya and Varanasi.</p>
        </div>
        <div className="journey-timeline">
          {DAYS.map((item) => <JourneyDay key={item.day} {...item} />)}
        </div>
      </div>
    </section>
  );
}
