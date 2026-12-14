import JourneyDay from '../../components/package/JourneyDay.jsx';

const DAYS = [
  {
    day: "01",
    image: "/images/pithora.jpg",
    alt: "Pithoragarh",
    location: "PITHORAGARH",
    topline: ["DAY 01", "KATHGODAM TO PITHORAGARH"],
    title: "Kathgodam to Pithoragarh via Almora",
    text: "Pick up from Kathgodam Bus Stop and drive towards Pithoragarh. After reaching Pithoragarh, visit Almora, Jageshwar Dham, Kainchi Dham and Chity Golu Temple. Explore these beautiful spiritual destinations during your journey. Overnight stay at a hotel in Pithoragarh.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Pithoragarh",
  },
  {
    day: "02",
    image: "/images/dhar.png",
    alt: "Dharchula",
    location: "DHARCHULA",
    topline: ["DAY 02", "PITHORAGARH TO DHARCHULA"],
    title: "Drive to Dharchula & Inner Line Permit Process",
    text: "After breakfast at Pithoragarh, drive towards Dharchula. Travellers will be sent to the government hospital for a medical report required for the Inner Line Permit. Visit Dharchula local areas. Overnight stay at a hotel in Dharchula.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Dharchula",
  },
  {
    day: "03",
    image: "/images/kempty.jpg",
    alt: "Nabi Gunji Village",
    location: "NABI GUNJI",
    topline: ["DAY 03", "DHARCHULA TO NABI GUNJI / NAPALCHU"],
    title: "Journey to Nabi Gunji or Napalchu Village",
    text: "After breakfast at Dharchula, drive towards Nabi Gunji or Napalchu Village. Travel via Malipa, Buddhi, Piyalekh, Gabryang and Siti. If pilgrims reach Nabi Village before nightfall, they will be allowed to visit Manokamna Temple. Otherwise, the temple visit will take place the next day. Overnight stay at Nabi Gunji or Napalchu Village.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Nabi Gunji / Napalchu",
  },
  {
    day: "04",
    image: "/images/adi.jpg",
    alt: "Adi Kailash",
    location: "ADI KAILASH",
    topline: ["DAY 04", "ADI KAILASH DARSHAN"],
    title: "Explore Adi Kailash & Sacred Himalayan Sites",
    text: "After breakfast at Nabi Gunji or Napalchu Village, travellers will depart for Adi Kailash at 5:00 AM. Enjoy the views of Brahma Parvat and Pandav Parvat. Also visit Parvati Mukut, Gauri Kund and Parvati Sarovar. Return to Nabi Gunji or Napalchu Village for an overnight stay.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Nabi Gunji / Napalchu",
  },
  {
    day: "05",
    image: "/images/om.jpg",
    alt: "Om Parvat",
    location: "OM PARVAT",
    topline: ["DAY 05", "NABI GUNJI TO NARAYAN ASHRAM"],
    title: "Kailash Darshan, Lake Pass & Om Parvat",
    text: "After breakfast, proceed for Kailash Darshan. Visit Lake Pass and the sacred Om Parvat. On the return journey, visit Kali Mata Temple, Sheshnag Mountain and Vedvyas Cave. Continue towards Narayan Ashram. Explore Narayanji's courtyard and temple. Overnight stay at Narayan Ashram.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Narayan Ashram",
  },
  {
    day: "06",
    image: "/images/lal.jpg",
    alt: "Patal Bhuvaneshwar",
    location: "PATAL BHUVANESHWAR",
    topline: ["DAY 06", "NARAYAN ASHRAM EXCURSION"],
    title: "Visit Patal Bhuvaneshwar Mahadev",
    text: "After breakfast, proceed towards Patal Bhuvaneshwar. Explore the sacred Patal Bhuvaneshwar Mahadev Temple. After completing the visit, return to Narayan Ashram. Overnight stay at Narayan Ashram.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Narayan Ashram",
  },
  {
    day: "07",
    image: "/images/kath.png",
    alt: "Kathgodam Haldwani",
    location: "KATHGODAM DROP",
    topline: ["DAY 07", "KATHGODAM / HALDWANI DROP"],
    title: "Departure from Narayan Ashram",
    text: "After breakfast, the group of travellers will be dropped at Kathgodam or Haldwani. Your beautiful and memorable Adi Kailash Yatra comes to an end.",
    meals: ["Breakfast"],
    stay: "Tour Ends: Kathgodam / Haldwani",
  },
];

/* Converted from <section class="journey-section"> — used by: aadi_kelash.html */
export default function JourneySection() {
  return (
    <section className="journey-section">
      <div className="journey-wrap">
        <div className="journey-heading">
          <span>YOUR JOURNEY BEGINS</span>
          <h2>Adi Kailash Yatra – 7 Days Itinerary</h2>
          <p>
            A spiritual Himalayan journey covering Pithoragarh, Dharchula, Adi Kailash, Om Parvat and Patal Bhuvaneshwar.
          </p>
        </div>
        <div className="journey-timeline">
          {DAYS.map((item) => <JourneyDay key={item.day} {...item} />)}
        </div>
      </div>
    </section>
  );
}
