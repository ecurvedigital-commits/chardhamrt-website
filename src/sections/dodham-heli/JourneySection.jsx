import JourneyDay from '../../components/package/JourneyDay.jsx';

const DAYS = [
  {
    day: "01",
    image: "/images/haridwar11.png",
    alt: "Dehradun",
    location: "DEHRADUN",
    topline: ["DAY 01", "ARRIVAL AT DEHRADUN"],
    title: "Arrival at Dehradun Hotel",
    text: "Your tour begins with a pick-up from Dehradun Airport or Railway Station, one day prior to the Do Dham Yatra. Our team will transfer you to your hotel in Dehradun. Check in, relax and enjoy dinner at the hotel. Overnight stay at Dehradun.",
    meals: ["Dinner"],
    stay: "Overnight Stay: Dehradun",
  },
  {
    day: "02",
    image: "/images/kedernath.png",
    alt: "Kedarnath Temple",
    location: "KEDARNATH",
    topline: ["DAY 02", "DEHRADUN TO KEDARNATH"],
    title: "Dehradun to Kedarnath by Helicopter",
    text: "The helicopter journey begins between 10:00 AM and 12:00 PM from Sahastradhara Helipad, Dehradun. Fly to Sitapur, where passengers will be transferred to another helicopter for the onward journey to Kedarnath Helipad. The Kedarnath Temple is approximately 500 metres from the helipad and takes around 15 minutes to reach. Enjoy VIP Darshan at the sacred Kedarnath Temple. After Darshan, return to the hotel for dinner and an overnight stay.",
    meals: ["Dinner"],
    stay: "Overnight Stay: Kedarnath / Guptkashi",
  },
  {
    day: "03",
    image: "/images/badrinath1.png",
    alt: "Badrinath Temple",
    location: "BADRINATH",
    topline: ["DAY 03", "KEDARNATH TO BADRINATH"],
    title: "Kedarnath to Badrinath by Helicopter",
    text: "On arrival at Badrinath, our team will receive you and assist with hotel check-in. After that, proceed to Badrinath Temple for VIP Darshan. Enjoy lunch after Darshan, followed by sightseeing at Mana Village, the first village of India. Shayan Aarti can also be arranged in the evening on special request. Return to the hotel for dinner and an overnight stay at Badrinath.",
    meals: ["Lunch", "Dinner"],
    stay: "Overnight Stay: Badrinath",
  },
  {
    day: "04",
    image: "/images/haridwar11.png",
    alt: "Dehradun Sahastradhara Helipad",
    location: "DEHRADUN",
    topline: ["DAY 04", "BADRINATH TO DEHRADUN"],
    title: "Badrinath to Dehradun Departure",
    text: "After breakfast, check out from your hotel and proceed to the Badrinath Helipad. Board your helicopter for the return journey to Sahastradhara Helipad, Dehradun. The estimated arrival time at Sahastradhara is between 11:00 AM and 2:00 PM. After reaching Dehradun, collect your luggage. Our vehicle will drop you at Dehradun Airport or Railway Station. This marks the end of your Do Dham Helicopter Yatra.",
    meals: ["Breakfast"],
    stay: "Tour Ends: Dehradun Airport / Railway Station",
  },
];

/* Converted from <section class="journey-section"> — used by: dodham_heli.html */
export default function JourneySection() {
  return (
    <section className="journey-section">
      <div className="journey-wrap">
        <div className="journey-heading">
          <span>YOUR JOURNEY BEGINS</span>
          <h2>{"Kedarnath & Badrinath Helicopter Yatra"}</h2>
          <p>A divine 4-day helicopter journey to the sacred Dhams of Uttarakhand with VIP Darshan.</p>
        </div>
        <div className="journey-timeline">
          {DAYS.map((item) => <JourneyDay key={item.day} {...item} />)}
        </div>
      </div>
    </section>
  );
}
