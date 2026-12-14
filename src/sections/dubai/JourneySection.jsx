import JourneyDay from '../../components/package/JourneyDay.jsx';

const DAYS = [
  {
    day: "01",
    image: "/images/arab.jpg",
    alt: "Dubai Arrival",
    location: "DUBAI",
    topline: ["DAY 01", "ARRIVAL IN DUBAI"],
    title: "Welcome to Dubai – Arrival & Dhow Cruise",
    text: "Arrive at Dubai International Airport and meet your local representative. Transfer to your hotel and spend the day at leisure. In the evening, enjoy a memorable Dhow Cruise with an international buffet dinner and live entertainment. Return to your hotel for an overnight stay in Dubai.",
    meals: ["Dhow Cruise Dinner"],
    stay: "Overnight Stay: Dubai",
  },
  {
    day: "02",
    image: "/images/burj.jpg",
    alt: "Burj Khalifa Dubai",
    location: "DUBAI CITY TOUR",
    topline: ["DAY 02", "DUBAI CITY TOUR"],
    title: "Dubai City Tour, Monorail Ride & Burj Khalifa",
    text: "Enjoy breakfast at your hotel. Proceed for a half-day Dubai city tour. Experience an exciting Monorail ride to Atlantis at Palm Jumeirah. Later, visit the iconic Burj Khalifa and enjoy breathtaking city views from the At The Top observation decks on the 124th and 125th floors. Enjoy dinner at a local or Indian restaurant.",
    meals: ["Breakfast", "Dinner"],
    stay: "Dubai Tour Accommodation",
  },
  {
    day: "03",
    image: "/images/desert.png",
    alt: "Dubai Desert Safari",
    location: "DESERT SAFARI",
    topline: ["DAY 03", "DUBAI DESERT SAFARI"],
    title: "Desert Safari, Dune Bashing & BBQ Dinner",
    text: "Start your day with breakfast at the hotel. Enjoy a relaxing morning at leisure. From afternoon to evening, experience an exciting Dubai Desert Safari. Enjoy thrilling dune bashing in a 4x4 vehicle. Experience traditional Tanoura and Belly Dance performances in the desert. End your evening with a delicious BBQ dinner under the beautiful Arabian night sky.",
    meals: ["Breakfast", "BBQ Dinner"],
    stay: "Dubai Tour Accommodation",
  },
  {
    day: "04",
    image: "/images/palm.jpg",
    alt: "Khorfakkan Rafisah Dam",
    location: "KHORFAKKAN TOUR",
    topline: ["DAY 04", "KHORFAKKAN & RAFISAH DAM"],
    title: "Discover A1 Rafisah Dam & Khorfakkan Attractions",
    text: "Enjoy breakfast at your hotel. Proceed for a scenic excursion to A1 Rafisah Dam and Khorfakkan Amphitheatre. Explore the beautiful waterfalls and enjoy relaxing beach leisure time. You can also enjoy optional water sports or spend some peaceful moments at the beach. After completing the tour, return to Dubai for an overnight stay.",
    meals: ["Breakfast"],
    stay: "Overnight Stay: Dubai",
  },
  {
    day: "05",
    image: "/images/lei.png",
    alt: "Dubai Leisure",
    location: "DUBAI LEISURE",
    topline: ["DAY 05", "FREE DAY IN DUBAI"],
    title: "Enjoy Your Day at Leisure in Dubai",
    text: "Start your morning with breakfast at the hotel. Enjoy a full day free for leisure. Explore Dubai at your own pace, enjoy shopping or relax at your hotel. Spend quality time experiencing the beautiful surroundings of Dubai. In the evening, enjoy dinner and overnight stay at Dubai.",
    meals: ["Breakfast", "Dinner"],
    stay: "Overnight Stay: Dubai",
  },
  {
    day: "06",
    image: "/images/frame.jpg",
    alt: "Ferrari World Abu Dhabi",
    location: "ABU DHABI",
    topline: ["DAY 06", "CHECKOUT & ABU DHABI TOUR"],
    title: "Abu Dhabi Tour & Ferrari World Photo Stop",
    text: "Start your day with an early breakfast and complete your hotel checkout. Proceed for a full-day Abu Dhabi tour. Visit Ferrari World and enjoy a memorable photo stop at this iconic attraction. Explore the beautiful surroundings and capture unforgettable memories. Your memorable Dubai holiday comes to an end.",
    meals: ["Early Breakfast"],
    stay: "Day 06: Hotel Checkout & Abu Dhabi Tour",
  },
];

/* Converted from <section class="journey-section"> — used by: dubai.html */
export default function JourneySection() {
  return (
    <section className="journey-section">
      <div className="journey-wrap">
        <div className="journey-heading">
          <span>YOUR JOURNEY BEGINS</span>
          <h2>Dubai Tour – 5 Nights / 6 Days Itinerary</h2>
          <p>
            Experience Dubai's iconic attractions, desert adventures, luxury experiences and Abu Dhabi sightseeing.
          </p>
        </div>
        <div className="journey-timeline">
          {DAYS.map((item) => <JourneyDay key={item.day} {...item} />)}
        </div>
      </div>
    </section>
  );
}
