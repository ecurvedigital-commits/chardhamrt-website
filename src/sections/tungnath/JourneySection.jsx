import JourneyDay from '../../components/package/JourneyDay.jsx';

const DAYS = [
  {
    day: "01",
    image: "/images/haridwar11.png",
    alt: "Dhari Devi Temple",
    location: "HARIDWAR TO CHOPTA",
    topline: ["DAY 01", "17 MAY 2026"],
    title: "Haridwar to Chopta via Dhari Devi & Ukhimath",
    text: "Pickup from Haridwar and drive towards Chopta. En route, visit the famous Dhari Devi Temple and Omkareshwar Temple in Ukhimath. Continue your scenic journey towards Chopta. On arrival, check in to your hotel and relax. Overnight stay at Chopta.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Chopta",
  },
  {
    day: "02",
    image: "/images/chop.png",
    alt: "Chopta Hill Station",
    location: "CHOPTA LOCAL",
    topline: ["DAY 02", "18 MAY 2026"],
    title: "Explore Chopta – The Mini Switzerland of Uttarakhand",
    text: "After breakfast, spend the entire day exploring the beautiful surroundings of Chopta. Enjoy the peaceful Himalayan atmosphere, scenic mountain views and natural beauty. Spend quality time in the beautiful landscapes of Chopta. Overnight stay at Chopta Hotel.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Chopta",
  },
  {
    day: "03",
    image: "/images/kartik.jpg",
    alt: "Tungnath Temple and Chandrashila Trek",
    location: "TUNGNATH & CHANDRASHILA",
    topline: ["DAY 03", "19 MAY 2026"],
    title: "Chopta to Tungnath Temple & Chandrashila Peak Trek",
    text: "After breakfast, check out from your hotel and begin your trek from Chopta to Tungnath Temple. The trek is approximately 4 km one way. After visiting Tungnath Temple, continue your trek towards Chandrashila Peak, approximately 1.5 km further. Enjoy breathtaking Himalayan mountain views. After completing the trek, proceed towards Sari Village. Check in to your hotel. Overnight stay at Sari Village.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Sari Village",
  },
  {
    day: "04",
    image: "/images/kar.jpg",
    alt: "Deoria Tal Lake",
    location: "DEORIA TAL",
    topline: ["DAY 04", "20 MAY 2026"],
    title: "Sari Village to Deoria Tal Trek",
    text: "After breakfast, proceed from Sari Village towards the beautiful Deoria Tal. Start your trek of approximately 3 to 3.5 km one way through scenic mountain trails. Enjoy the peaceful surroundings and beautiful Himalayan views at Deoria Tal. After sightseeing, trek back to Sari Village. Overnight stay at Sari Village.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Sari Village",
  },
  {
    day: "05",
    image: "/images/himal.jpg",
    alt: "Kartik Swami Temple",
    location: "KARTIK SWAMI TEMPLE",
    topline: ["DAY 05", "21 MAY 2026"],
    title: "Sari Village to Kartik Swami Temple via Kanakchauri",
    text: "After breakfast, drive from Sari Village to Kanakchauri Village. Upon reaching Kanakchauri, start your trek of approximately 3.5 km towards Kartik Swami Temple. Visit the sacred temple dedicated to Lord Kartikeya and enjoy the beautiful Himalayan surroundings. After darshan, return and drive towards Rudraprayag. Overnight stay at Rudraprayag.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Rudraprayag",
  },
  {
    day: "06",
    image: "/images/photo.jpg",
    alt: "Koteshwar Mahadev Temple",
    location: "RUDRAPRAYAG SIGHTSEEING",
    topline: ["DAY 06", "22 MAY 2026"],
    title: "Rudraprayag Local Temple Sightseeing",
    text: "After breakfast, proceed for local sightseeing in Rudraprayag. Visit the famous Rudranath Temple, Triveni Sangam and Koteshwar Mahadev Temple. Explore the spiritual attractions and beautiful surroundings of Rudraprayag. Return to your hotel after sightseeing. Overnight stay at Rudraprayag.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Rudraprayag",
  },
  {
    day: "07",
    image: "/images/haridwar11.png",
    alt: "Haridwar",
    location: "TOUR DEPARTURE",
    topline: ["DAY 07", "23 MAY 2026"],
    title: "Departure – 7 Days Chopta Kartik Swami Tour",
    text: "Your 6 Nights / 7 Days Chopta and Kartik Swami tour reaches its final day. Departure schedule and drop location will be as per the confirmed travel arrangement. Please confirm the Day 7 transport and departure details before finalizing the itinerary.",
    meals: ["Breakfast"],
    stay: "Tour Ends: Departure Details to Be Confirmed",
  },
];

/* Converted from <section class="journey-section"> — used by: tungnath.html */
export default function JourneySection() {
  return (
    <section className="journey-section">
      <div className="journey-wrap">
        <div className="journey-heading">
          <span>YOUR JOURNEY BEGINS</span>
          <h2>{"Chopta Tungnath & Kartik Swami Tour Itinerary"}</h2>
          <p>
            Experience a memorable 7-day Himalayan journey covering Chopta, Tungnath, Chandrashila, Deoria Tal and Kartik Swami Temple.
          </p>
        </div>
        <div className="journey-timeline">
          {DAYS.map((item) => <JourneyDay key={item.day} {...item} />)}
        </div>
      </div>
    </section>
  );
}
