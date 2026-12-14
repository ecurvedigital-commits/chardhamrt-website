import DhamBox from '../../components/package/DhamBox.jsx';

const DHAMS = [
  {
    dham: "gangotri",
    image: "/images/badrinath1.png",
    alt: "Gangotri",
    icon: "✿",
    title: "Badrinath Temple",
    lines: ["One of India's most sacred pilgrimage destinations,", "dedicated to Lord Vishnu and situated beside the Alaknanda River."],
  },
  {
    dham: "yamunotri",
    image: "/images/mana.jpg",
    alt: "Yamunotri",
    icon: "✿",
    title: "Mana Village",
    lines: ["A beautiful Himalayan village known for its traditional culture,", "mountain views and proximity to the Indo-Tibetan border."],
  },
  {
    dham: "kedarnath",
    image: "/images/bheem1.jpg",
    alt: "Kedarnath",
    icon: "🔱",
    title: "Bheem Paul",
    lines: ["A beautiful Himalayan village known for its traditional culture,", "mountain views and proximity to the Indo-Tibetan border."],
  },
  {
    dham: "badrinath",
    image: "/images/ganesh.jpg",
    alt: "Badrinath",
    icon: "♧",
    title: "Ganesh Gufa",
    lines: ["A religious cave associated with Lord Ganesha", "and the Mahabharata tradition."],
  },
];

/* Converted from <section class="sacred-dhams"> — used by: badrinath.html */
export default function SacredDhams() {
  return (
    <section className="sacred-dhams">
      <div className="dhams-container">
        <div className="dhams-heading">
          <div className="heading-top"><span></span> <b>ॐ</b> <span></span></div>
          <p>THE BADRINATH DHAMS</p>
          <h2>Badrinath <span>Yatra</span> {"6 Days & 5 Nights"}</h2>
          <div className="heading-line"></div>
        </div>
        <div className="dhams-grid">
          {DHAMS.map((item) => <DhamBox key={item.title} {...item} />)}
        </div>
      </div>
    </section>
  );
}
