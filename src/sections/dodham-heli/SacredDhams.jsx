import DhamBox from '../../components/package/DhamBox.jsx';

const DHAMS = [
  {
    dham: "kedarnath",
    image: "/images/kedernath.png",
    alt: "Kedarnath",
    icon: "🔱",
    title: "Kedarnath",
    lines: ["One of the twelve", "sacred Jyotirlingas"],
  },
  {
    dham: "yamunotri",
    image: "/images/bhairavnath.jpg",
    alt: "Yamunotri",
    icon: "✿",
    title: "Bhairavnath Temple",
    lines: ["A sacred temple situated above Kedarnath Temple,", "offering beautiful valley views."],
  },
  {
    dham: "badrinath",
    image: "/images/badrinath1.png",
    alt: "Badrinath",
    icon: "♧",
    title: "Badrinath",
    lines: ["The sacred home of", "Lord Vishnu"],
  },
  {
    dham: "gangotri",
    image: "/images/mana.jpg",
    alt: "Gangotri",
    icon: "✿",
    title: "Mana Village",
    lines: ["A beautiful Himalayan village known for its traditional,", "culture and mountain scenery."],
  },
];

/* Converted from <section class="sacred-dhams"> — used by: dodham_heli.html */
export default function SacredDhams() {
  return (
    <section className="sacred-dhams">
      <div className="dhams-container">
        <div className="dhams-heading">
          <div className="heading-top"><span></span> <b>ॐ</b> <span></span></div>
          <p>DO SACRED DHAMS</p>
          <h2>
            Dodham
            {" "}
            <span>Yatra</span>
            <small>{"(Kedernath & Badrinath By Helocopter)"}</small>
            {" "}
            {"4 Days & 3 Nights"}
          </h2>
          <div className="heading-line"></div>
        </div>
        <div className="dhams-grid">
          {DHAMS.map((item) => <DhamBox key={item.title} {...item} />)}
        </div>
      </div>
    </section>
  );
}
