import DhamBox from '../../components/package/DhamBox.jsx';

const DHAMS = [
  {
    dham: "gangotri",
    image: "/images/kashi.jpg",
    alt: "Shri Ram",
    icon: "✿",
    title: "Shri Kashi Vishwanath Temple",
    lines: ["One of the twelve Jyotirlingas, offering a", "deeply spiritual experience."],
  },
  {
    dham: "yamunotri",
    image: "/images/dash.jpg",
    alt: "Kanak Bhawan",
    icon: "✿",
    title: "Dashashwamedh Ghat",
    lines: ["Witness the spectacular evening Ganga Aarti", "on the banks of the holy Ganges."],
  },
  {
    dham: "kedarnath",
    image: "/images/assi.jpg",
    alt: "Hanuman Garhi",
    icon: "🔱",
    title: "Assi Ghat",
    lines: ["Enjoy peaceful sunrise views, morning rituals", "and the beauty of the Ganges."],
  },
  {
    dham: "badrinath",
    image: "/images/sarnath.jpg",
    alt: "Hanuman Garhi",
    icon: "♧",
    title: "Sarnath",
    lines: ["Explore the place where Gautama Buddha", "delivered his first sermon."],
  },
];

/* Converted from <section class="sacred-dhams"> — used by: varanshi.html */
export default function SacredDhams() {
  return (
    <section className="sacred-dhams">
      <div className="dhams-container">
        <div className="dhams-heading">
          <div className="heading-top"><span></span> <b>ॐ</b> <span></span></div>
          <p>VARANASI YATRA</p>
          <h2>Kashi(Varanasi) <span>Yatra</span> {"7 Days & 6 Nights"}</h2>
          <div className="heading-line"></div>
        </div>
        <div className="dhams-grid">
          {DHAMS.map((item) => <DhamBox key={item.title} {...item} />)}
        </div>
      </div>
    </section>
  );
}
