import DhamBox from '../../components/package/DhamBox.jsx';

const DHAMS = [
  {
    dham: "yamunotri",
    image: "/images/pashupati.jpg",
    alt: "pashupati Temple",
    icon: "✿",
    title: "Pashupatinath Temple",
    lines: ["Famous Hindu temple dedicated", "to Lord Shiva."],
  },
  {
    dham: "yamunotri",
    image: "/images/pokhara.jpg",
    alt: "pokhara",
    icon: "✿",
    title: "Pokhara",
    lines: ["Beautiful lakes, boating and Himalayan", "mountain views."],
  },
  {
    dham: "yamunotri",
    image: "/images/everst.jpg",
    alt: "Everest Base",
    icon: "✿",
    title: "Everest Base Camp",
    lines: ["World-famous trekking destination", "in the Himalayas."],
  },
  {
    dham: "yamunotri",
    image: "/images/lumbini.jpg",
    alt: "Yamunotri",
    icon: "✿",
    title: "Lumbini",
    lines: ["Birthplace of Lord Buddha.", ""],
  },
  {
    dham: "yamunotri",
    image: "/images/chitwan.jpg",
    alt: "Chitwan National Park",
    icon: "✿",
    title: "Chitwan National Park",
    lines: ["Famous for jungle safaris, rhinos and wildlife.", ""],
  },
  {
    dham: "gangotri",
    image: "/images/square.jpg",
    alt: "Bhaktapur Durbar Square",
    icon: "✿",
    title: "Bhaktapur Durbar Square",
    lines: ["Historic temples and traditional Nepalese architecture.", ""],
  },
  {
    dham: "kedarnath",
    image: "/images/muktinath.jpg",
    alt: "Muktinath Temple",
    icon: "🔱",
    title: "Muktinath Temple",
    lines: ["Sacred pilgrimage destination for", "Hindus and Buddhists."],
  },
  {
    dham: "badrinath",
    image: "/images/janaki.jpg",
    alt: "Badrinath",
    icon: "♧",
    title: "Janaki Temple",
    lines: ["Famous temple dedicated to Goddess Sita.", ""],
  },
];

/* Converted from <section class="sacred-dhams"> — used by: nepal.html */
export default function SacredDhams() {
  return (
    <section className="sacred-dhams">
      <div className="dhams-container">
        <div className="dhams-heading">
          <div className="heading-top"><span></span> <b>ॐ</b> <span></span></div>
          <p>FAMOUS PLACE IN NEPAL</p>
          <h2>Nepal <span>Packages</span> {"11 Days & 10 Nights"}</h2>
          <div className="heading-line"></div>
        </div>
        <div className="dhams-grid">
          {DHAMS.map((item) => <DhamBox key={item.title} {...item} />)}
        </div>
      </div>
    </section>
  );
}
