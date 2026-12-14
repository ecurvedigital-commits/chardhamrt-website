import JourneyDay from '../../components/package/JourneyDay.jsx';

const DAYS = [
  {
    day: "01",
    image: "/images/haridwar11.png",
    alt: "Haridwar Ganga Ghat",
    location: "HARIDWAR",
    topline: ["DAY 01", "ARRIVAL IN HARIDWAR"],
    title: "Welcome to Haridwar",
    text: "Pick up from Haridwar Railway Station or Bus Stand. Transfer to your hotel and complete the check-in process. In the evening, visit the famous Ganga Ceremony and explore Haridwar Market. Return to your hotel for an overnight stay at Haridwar.",
    meals: ["Dinner"],
    stay: "Overnight Stay: Haridwar",
  },
  {
    day: "02",
    image: "/images/kempty.jpg",
    alt: "Mansa Devi Temple Haridwar",
    location: "HARIDWAR LOCAL",
    topline: ["DAY 02", "HARIDWAR LOCAL SIGHTSEEING"],
    title: "Explore Haridwar Temples & Attractions",
    text: "After breakfast, proceed for Haridwar local sightseeing. Visit the famous Mansa Devi Temple, Chandi Devi Temple and Bharat Mata Temple. Explore the spiritual surroundings of Haridwar. Return to your hotel for an overnight stay at Haridwar.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Haridwar",
  },
  {
    day: "03",
    image: "/images/haridwar11.png",
    alt: "Rishikesh",
    location: "RISHIKESH",
    topline: ["DAY 03", "HARIDWAR TO RISHIKESH"],
    title: "Haridwar to Rishikesh via Neelkanth Mahadev",
    text: "After breakfast, check out from your hotel and drive towards Rishikesh. Visit Neelkanth Mahadev Temple and Neel Waterfall. In the evening, attend the Ganga Ceremony at Triveni Ghat and explore Rishikesh Market. Check in to your hotel for an overnight stay at Rishikesh.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Rishikesh",
  },
  {
    day: "04",
    image: "/images/dhan.jpg",
    alt: "Lakshman Jhula Rishikesh",
    location: "RISHIKESH LOCAL",
    topline: ["DAY 04", "RISHIKESH LOCAL SIGHTSEEING"],
    title: "Explore Lakshman Jhula, Ram Jhula & Ashrams",
    text: "After breakfast, proceed for Rishikesh local sightseeing. Visit Lakshman Jhula, Ram Jhula, Parmarth Lok Ashram and Geeta Bhavan. You can also enjoy River Rafting at your own expense. Return to your hotel for an overnight stay at Rishikesh.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Rishikesh",
  },
  {
    day: "05",
    image: "/images/dhan.jpg",
    alt: "Dhanaulti Hill Station",
    location: "DHANAULTI",
    topline: ["DAY 05", "RISHIKESH TO DHANAULTI"],
    title: "Rishikesh to Dhanaulti Sightseeing",
    text: "After breakfast, check out from your hotel and drive towards Dhanaulti. Visit Surkanda Devi Temple, Eco Parks and Dasavatar Temple. You can also enjoy paragliding and other activities as per your choice. Check in to your hotel for an overnight stay at Dhanaulti.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Dhanaulti",
  },
  {
    day: "06",
    image: "/images/mall.jpg",
    alt: "Mussoorie Hill Station",
    location: "MUSSOORIE",
    topline: ["DAY 06", "MUSSOORIE LOCAL SIGHTSEEING"],
    title: "Explore Mussoorie Lake, Kempty Falls & Mall Road",
    text: "After breakfast, proceed for Mussoorie local sightseeing. Visit the beautiful Mussoorie Lake and Kempty Falls. In the evening, explore the famous Mussoorie Mall Road and enjoy a walk to Gun Hill. Return to your hotel for an overnight stay at Mussoorie.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Mussoorie",
  },
  {
    day: "07",
    image: "/images/lal.jpg",
    alt: "Dehradun Sightseeing",
    location: "HARIDWAR DROP",
    topline: ["DAY 07", "MUSSOORIE TO HARIDWAR"],
    title: "Mussoorie to Haridwar via Dehradun",
    text: "After breakfast, check out from your hotel and drive towards Haridwar. En route, visit Prakasheshwar Temple, FRI in Dehradun, Robber's Cave and Sahastradhara. After sightseeing, proceed towards Haridwar. Drop at Haridwar Railway Station or Bus Stand. Your memorable journey concludes here.",
    meals: ["Breakfast"],
    stay: "Tour Ends: Haridwar",
  },
];

/* Converted from <section class="journey-section"> — used by: mussorie.html */
export default function JourneySection() {
  return (
    <section className="journey-section">
      <div className="journey-wrap">
        <div className="journey-heading">
          <span>YOUR JOURNEY BEGINS</span>
          <h2>Mussoorie 7 Days Tour Itinerary</h2>
          <p>A memorable 7-day journey exploring Haridwar, Rishikesh, Dhanaulti, Mussoorie and Dehradun.</p>
        </div>
        <div className="journey-timeline">
          {DAYS.map((item) => <JourneyDay key={item.day} {...item} />)}
        </div>
      </div>
    </section>
  );
}
