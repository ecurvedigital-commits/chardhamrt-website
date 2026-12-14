import DhamBox from '../../components/package/DhamBox.jsx';

const DHAMS = [
  {
    dham: "gangotri",
    image: "/images/ayodhya1.jpg",
    alt: "Shri Ram",
    icon: "✿",
    title: "Shri Ram Janmabhoomi Temple",
    lines: ["Shri Ram Janmabhoomi Temple is one of Ayodhya's most", "significant religious destinations."],
  },
  {
    dham: "yamunotri",
    image: "/images/ayodhya3.jpg",
    alt: "Kanak Bhawan",
    icon: "✿",
    title: "Kanak Bhawan",
    lines: ["Kanak Bhawan is a beautiful palace-style temple dedicated", "to Lord Ram and Goddess Sita."],
  },
  {
    dham: "kedarnath",
    image: "/images/ayodhya4.jpg",
    alt: "Hanuman Garhi",
    icon: "🔱",
    title: "Ram Ki Paidi",
    lines: ["Ram Ki Paidi is a beautiful series of ghats", "along the sacred Sarayu River."],
  },
  {
    dham: "badrinath",
    image: "/images/ayodhya5.jpg",
    alt: "Hanuman Garhi",
    icon: "♧",
    title: "Hanuman Garhi",
    lines: ["Hanuman Garhi is a famous hilltop temple", "dedicated to Lord Hanuman."],
  },
];

/* Converted from <section class="sacred-dhams"> — used by: ayodhya.html */
export default function SacredDhams() {
  return (
    <section className="sacred-dhams">
      <div className="dhams-container">
        <div className="dhams-heading">
          <div className="heading-top"><span></span> <b>ॐ</b> <span></span></div>
          <p>AYODHYA DHAM</p>
          <h2>Ayodhya Dham <span>Yatra</span> {"8 Days & 7 Nights"}</h2>
          <div className="heading-line"></div>
        </div>
        <div className="dhams-grid">
          {DHAMS.map((item) => <DhamBox key={item.title} {...item} />)}
        </div>
      </div>
    </section>
  );
}
