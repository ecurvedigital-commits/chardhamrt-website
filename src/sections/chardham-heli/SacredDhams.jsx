import DhamBox from '../../components/package/DhamBox.jsx';

const DHAMS = [
  {
    dham: "yamunotri",
    image: "/images/yamnotri1.png",
    alt: "Yamunotri",
    icon: "✿",
    title: "Yamunotri",
    lines: ["The sacred origin of", "River Yamuna"],
  },
  {
    dham: "gangotri",
    image: "/images/gangotri1.png",
    alt: "Gangotri",
    icon: "✿",
    title: "Gangotri",
    lines: ["The holy abode of", "Goddess Ganga"],
  },
  {
    dham: "kedarnath",
    image: "/images/kedernath.png",
    alt: "Kedarnath",
    icon: "🔱",
    title: "Kedarnath",
    lines: ["One of the twelve", "sacred Jyotirlingas"],
  },
  {
    dham: "badrinath",
    image: "/images/badrinath1.png",
    alt: "Badrinath",
    icon: "♧",
    title: "Badrinath",
    lines: ["The sacred home of", "Lord Vishnu"],
  },
];

/* Converted from <section class="sacred-dhams"> — used by: chardham_heli.html */
export default function SacredDhams() {
  return (
    <section className="sacred-dhams">
      <div className="dhams-container">
        <div className="dhams-heading">
          <div className="heading-top"><span></span> <b>ॐ</b> <span></span></div>
          <p>THE FOUR SACRED DHAMS</p>
          <h2>Chardham <span>Yatra(By Helicopter)</span> {"6 Days & 5 Nights"}</h2>
          <div className="heading-line"></div>
        </div>
        <div className="dhams-grid">
          {DHAMS.map((item) => <DhamBox key={item.title} {...item} />)}
        </div>
      </div>
    </section>
  );
}
