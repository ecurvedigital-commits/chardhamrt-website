import DhamBox from '../../components/package/DhamBox.jsx';

const DHAMS = [
  {
    dham: "yamunotri",
    image: "/images/kempty.jpg",
    alt: "Yamunotri",
    icon: "✿",
    title: "Kempty Fall",
    lines: ["Famous for its beautiful waterfall, natural pool,", "and refreshing surroundings."],
  },
  {
    dham: "gangotri",
    image: "/images/mall.jpg",
    alt: "Gangotri",
    icon: "✿",
    title: "Mall Road",
    lines: ["Popular shopping destination with cafes, restaurants,", "and mountain views."],
  },
  {
    dham: "kedarnath",
    image: "/images/lal.jpg",
    alt: "Kedarnath",
    icon: "🔱",
    title: "Lal Tibba",
    lines: ["One of the highest viewpoints in Mussoorie, known", "for spectacular mountain scenery."],
  },
  {
    dham: "badrinath",
    image: "/images/bhim.jpg",
    alt: "Badrinath",
    icon: "♧",
    title: "Company Gardan",
    lines: ["Beautiful landscaped garden with flowers,", "boating, and family activities."],
  },
];

/* Converted from <section class="sacred-dhams"> — used by: mussorie.html */
export default function SacredDhams() {
  return (
    <section className="sacred-dhams">
      <div className="dhams-container">
        <div className="dhams-heading">
          <div className="heading-top"><span></span> <b>ॐ</b> <span></span></div>
          <p>FAMOUS PLACE IN UTTARAKHAND</p>
          <h2>Mussoorie <span>Packages</span> {"7 Days & 6 Nights"}</h2>
          <div className="heading-line"></div>
        </div>
        <div className="dhams-grid">
          {DHAMS.map((item) => <DhamBox key={item.title} {...item} />)}
        </div>
      </div>
    </section>
  );
}
