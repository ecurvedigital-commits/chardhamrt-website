import JourneyDay from '../../components/package/JourneyDay.jsx';

const DAYS = [
  {
    day: "01",
    image: "/images/south2.png",
    alt: "Train Journey to South India",
    location: "TRAIN JOURNEY",
    topline: ["DAY 01", "TRAIN JOURNEY"],
    title: "Departure by Train Towards Renigunta",
    text: "Begin your journey towards South India. As mentioned in the itinerary, the train departs from Kurla Railway Station at 5:20 PM towards Renigunta. Enjoy your overnight train journey. The itinerary also mentions pickup and overnight stay arrangements at Haridwar.",
    meals: ["Train Journey"],
    stay: "Overnight: Train Journey",
  },
  {
    day: "02",
    image: "/images/south3.png",
    alt: "Tirupati Padmavati Temple",
    location: "TIRUPATI",
    topline: ["DAY 02", "ARRIVAL IN TIRUPATI"],
    title: "Renigunta Arrival & Padmavati Temple Darshan",
    text: "Arrive at Renigunta Railway Station at 12:30 PM. From there, proceed towards Tirupati by AC bus (approximately 12 km). Check in at the hotel and freshen up. After lunch at the hotel, proceed at 4:00 PM for darshan at Padmavati Temple. Return to the hotel for dinner and overnight stay.",
    meals: ["Lunch", "Dinner"],
    stay: "Overnight Stay: Tirupati",
  },
  {
    day: "03",
    image: "/images/south4.png",
    alt: "Tirumala Tirupati Balaji Temple",
    location: "TIRUMALA",
    topline: ["DAY 03", "TIRUPATI BALAJI DARSHAN"],
    title: "Visit the Famous Tirumala Balaji Temple",
    text: "Start early in the morning at 7:00 AM with tea and breakfast. Proceed towards Tirumala in a small tempo traveller for darshan of the world-famous Shri Tirupati Balaji Temple. Enjoy lunch at Tirumala. Later, return to the hotel in the evening for dinner and overnight stay.",
    meals: ["Breakfast", "Lunch", "Dinner"],
    stay: "Overnight Stay: Tirupati",
  },
  {
    day: "04",
    image: "/images/south5.png",
    alt: "Vellore Golden Temple",
    location: "VELLORE",
    topline: ["DAY 04", "TIRUPATI TO VELLORE"],
    title: "Travel to Vellore & Golden Temple Darshan",
    text: "After tea and breakfast at 7:00 AM, depart for Vellore, approximately 130 km away (2 to 3 hours). Enjoy lunch at the hotel. After lunch, proceed at 1:30 PM for darshan at the famous Golden Temple. Return to the hotel in the evening for dinner and overnight stay.",
    meals: ["Breakfast", "Lunch", "Dinner"],
    stay: "Overnight Stay: Vellore",
  },
  {
    day: "05",
    image: "/images/south6.png",
    alt: "Sri Ranganathaswamy Temple Trichy",
    location: "TRICHY",
    topline: ["DAY 05", "VELLORE TO TRICHY"],
    title: "Journey to Trichy & Sri Ranganathaswamy Temple",
    text: "After breakfast at 7:00 AM, depart for Trichy. The journey covers approximately 260 km and takes around 5 to 6 hours. Enjoy lunch during the journey. After lunch, proceed for darshan at Sri Ranganathaswamy Temple. Arrive at the hotel in the evening for dinner and overnight stay.",
    meals: ["Breakfast", "Lunch", "Dinner"],
    stay: "Overnight Stay: Trichy",
  },
  {
    day: "06",
    image: "/images/south7.png",
    alt: "Meenakshi Amman Temple Madurai",
    location: "MADURAI",
    topline: ["DAY 06", "TRICHY TO MADURAI"],
    title: "Madurai Journey & Meenakshi Amman Temple Darshan",
    text: "After tea and breakfast at 7:30 AM, depart for Madurai, approximately 160 km away. During the journey, the itinerary mentions a visit to Bhadreshwar Temple, approximately 120 km and 4 hours as stated in the package. Have lunch at the Madurai hotel. Later, visit the famous Meenakshi Amman Temple and explore the local market. Local market access may require an auto-rickshaw or walking at your own expense. Return to the hotel for dinner and overnight stay.",
    meals: ["Breakfast", "Lunch", "Dinner"],
    stay: "Overnight Stay: Madurai",
  },
  {
    day: "07",
    image: "/images/south8.png",
    alt: "Rameshwaram Ramanathaswamy Temple",
    location: "RAMESHWARAM",
    topline: ["DAY 07", "MADURAI TO RAMESHWARAM"],
    title: "Travel to Rameshwaram & Seaside Leisure",
    text: "After tea and breakfast at 7:00 AM, depart for Rameshwaram, approximately 170 km away (around 4 hours). Enjoy lunch at the hotel after arrival. Later, around 8:00 PM, enjoy tea and spend some relaxing time near the seashore. Explore the local market at your own pace. Return to the hotel for dinner and overnight stay.",
    meals: ["Breakfast", "Lunch", "Dinner"],
    stay: "Overnight Stay: Rameshwaram",
  },
  {
    day: "08",
    image: "/images/south9.png",
    alt: "Kanyakumari Coastal View",
    location: "KANYAKUMARI",
    topline: ["DAY 08", "RAMESHWARAM TO KANYAKUMARI"],
    title: "Early Morning Temple Darshan & Journey to Kanyakumari",
    text: "Begin the day at 4:00 AM with tea or coffee. Visit Ramanathaswamy Temple at 5:00 AM for darshan and the sacred water ritual at the 17 wells mentioned in the itinerary. Return to the hotel for a light breakfast at 7:00 AM. Enjoy approximately 2 hours of local sightseeing by small bus. Pack your luggage and have lunch at 11:30 AM before departing for Kanyakumari. Arrive at the hotel in the evening for dinner and overnight stay.",
    meals: ["Early Morning Darshan", "Breakfast", "Lunch", "Dinner"],
    stay: "Overnight Stay: Kanyakumari",
  },
  {
    day: "09",
    image: "/images/south6.png",
    alt: "Trivandrum Padmanabhaswamy Temple",
    location: "TRIVANDRUM",
    topline: ["DAY 09", "KANYAKUMARI TO TRIVANDRUM"],
    title: "Sunrise, Vivekananda Rock & Padmanabhaswamy Temple",
    text: "Wake up at 5:00 AM to enjoy the sunrise from the hotel terrace. After tea and breakfast at 6:30 AM, proceed by boat to Vivekananda Rock. Boat charges are at your own expense. Return, pack your luggage and have lunch at the hotel around 12:00 PM. Depart for Trivandrum, approximately 100 km away. During the journey, visit Suchindram Temple as mentioned in the itinerary. In Trivandrum, visit Padmanabhaswamy Temple. Return to the hotel for dinner and overnight stay.",
    meals: ["Breakfast", "Lunch", "Dinner"],
    stay: "Overnight Stay: Trivandrum",
  },
  {
    day: "10",
    image: "/images/south4.png",
    alt: "Trivandrum Airport Departure",
    location: "DEPARTURE",
    topline: ["DAY 10", "CHECKOUT & RETURN JOURNEY"],
    title: "Trivandrum Checkout & Departure to Mumbai",
    text: "Enjoy tea and breakfast at 8:00 AM. Pack your luggage and vacate the hotel room by 10:00 AM. Spend approximately 2 hours at leisure. At 12:00 PM, proceed towards Trivandrum Airport for your scheduled 5:00 PM flight to Mumbai. As mentioned in the itinerary, arrival at Navi Mumbai Airport is scheduled for 7:24 PM. Your memorable South India and Tirupati pilgrimage journey concludes here.",
    meals: ["Breakfast", "Airport Transfer"],
    stay: "Tour Ends: Mumbai",
  },
];

/* Converted from <section class="journey-section"> — used by: south.html */
export default function JourneySection() {
  return (
    <section className="journey-section">
      <div className="journey-wrap">
        <div className="journey-heading">
          <span>YOUR JOURNEY BEGINS</span>
          <h2>South India Tour – 9 Nights / 10 Days Itinerary</h2>
          <p>
            Explore Tirupati Balaji, Vellore, Trichy, Madurai, Rameshwaram, Kanyakumari and Trivandrum on this memorable South India journey.
          </p>
        </div>
        <div className="journey-timeline">
          {DAYS.map((item) => <JourneyDay key={item.day} {...item} />)}
        </div>
      </div>
    </section>
  );
}
