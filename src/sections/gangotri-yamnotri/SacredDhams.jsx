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
    image: "/images/divya.jpg",
    alt: "Gangotri",
    icon: "✿",
    title: "Divya Shila",
    lines: ["A sacred rock near Surya Kund where pilgrims offer,", "prayers before visiting the temple."],
  },
  {
    dham: "kedarnath",
    image: "/images/gangotri1.png",
    alt: "Kedarnath",
    icon: "🔱",
    title: "Gangotri Temple",
    lines: ["A famous temple dedicated to Goddess Ganga,", "situated beside the Bhagirathi River."],
  },
  {
    dham: "badrinath",
    image: "/images/harshil.jpg",
    alt: "Badrinath",
    icon: "♧",
    title: "Harsil Vally",
    lines: ["A peaceful Himalayan destination famous for apple orchards,", "rivers and mountain scenery."],
  },
];

/* Converted from <section class="sacred-dhams"> — used by: gangotri_yamnotri.html */
export default function SacredDhams() {
  return (
    <section className="sacred-dhams">
      <div className="dhams-container">
        <div className="dhams-heading">
          <div className="heading-top"><span></span> <b>ॐ</b> <span></span></div>
          <p>DO SACRED DHAMS</p>
          <h2>DoDham <span>Yatra</span> {"5 Days & 4 Nights"}</h2>
          <div className="heading-line"></div>
        </div>
        <div className="dhams-grid">
          {DHAMS.map((item) => <DhamBox key={item.title} {...item} />)}
        </div>
      </div>
    </section>
  );
}
