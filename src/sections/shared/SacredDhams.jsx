import DhamBox from '../../components/package/DhamBox.jsx';

const DHAMS = [
  {
    dham: "gangotri",
    image: "/images/kedernath.png",
    alt: "Gangotri",
    icon: "✿",
    title: "Kedernath Temple",
    lines: ["One of the 12 Jyotirlingas of Lord Shiva and a major,", "Char Dham pilgrimage destination."],
  },
  {
    dham: "yamunotri",
    image: "/images/bhairavnath.jpg",
    alt: "Yamunotri",
    icon: "✿",
    title: "Bhairavnath Temple",
    lines: ["A sacred temple dedicated to Lord Bhairav,", "located above the Kedarnath shrine."],
  },
  {
    dham: "kedarnath",
    image: "/images/adi.jpg",
    alt: "Kedarnath",
    icon: "🔱",
    title: "Adi Shankaracharya Samadhi",
    lines: ["A spiritual memorial located,", "behind Kedarnath Temple."],
  },
  {
    dham: "badrinath",
    image: "/images/rudra.jpg",
    alt: "Badrinath",
    icon: "♧",
    title: "Rudra Meditation Cave",
    lines: ["A peaceful meditation cave near,", "the Kedarnath temple complex."],
  },
];

/* Converted from <section class="sacred-dhams"> — used by: kedernath.html, test.html */
export default function SacredDhams() {
  return (
    <section className="sacred-dhams">
      <div className="dhams-container">
        <div className="dhams-heading">
          <div className="heading-top"><span></span> <b>ॐ</b> <span></span></div>
          <p>THE Kedernath DHAMS</p>
          <h2>Kedernath <span>Yatra</span> {"4 Days & 3 Nights"}</h2>
          <div className="heading-line"></div>
        </div>
        <div className="dhams-grid">
          {DHAMS.map((item) => <DhamBox key={item.title} {...item} />)}
        </div>
      </div>
    </section>
  );
}
