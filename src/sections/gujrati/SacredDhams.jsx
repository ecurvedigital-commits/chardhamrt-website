import DhamBox from '../../components/package/DhamBox.jsx';

const DHAMS = [
  {
    dham: "yamunotri",
    image: "/images/yamnotri1.png",
    alt: "યમુનોત્રી",
    icon: "✿",
    title: "યમુનોત્રી",
    lines: ["પવિત્ર યમુના નદીનું", "ઉદ્ગમસ્થાન"],
  },
  {
    dham: "gangotri",
    image: "/images/gangotri1.png",
    alt: "ગંગોત્રી",
    icon: "✿",
    title: "ગંગોત્રી",
    lines: ["માતા ગંગાનું", "પવિત્ર ધામ"],
  },
  {
    dham: "kedarnath",
    image: "/images/kedernath.png",
    alt: "કેદારનાથ",
    icon: "🔱",
    title: "કેદારનાથ",
    lines: ["બાર પવિત્ર", "જ્યોતિર્લિંગોમાંનું એક"],
  },
  {
    dham: "badrinath",
    image: "/images/badrinath1.png",
    alt: "બદ્રીનાથ",
    icon: "♧",
    title: "બદ્રીનાથ",
    lines: ["ભગવાન વિષ્ણુનું", "પવિત્ર ધામ"],
  },
];

/* Converted from <section class="sacred-dhams"> — used by: gujrati.html */
export default function SacredDhams() {
  return (
    <section className="sacred-dhams">
      <div className="dhams-container">
        <div className="dhams-heading">
          <div className="heading-top"><span></span> <b>ॐ</b> <span></span></div>
          <p>ચાર પવિત્ર ધામ</p>
          <h2>ચારધામ <span>યાત્રા</span> ૧૨ દિવસ અને ૧૧ રાત્રિ</h2>
          <div className="heading-line"></div>
        </div>
        <div className="dhams-grid">
          {DHAMS.map((item) => <DhamBox key={item.title} {...item} />)}
        </div>
      </div>
    </section>
  );
}
