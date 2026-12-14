import DhamBox from '../../components/package/DhamBox.jsx';

const DHAMS = [
  {
    dham: "yamunotri",
    image: "/images/nani.jpg",
    alt: "Yamunotri",
    icon: "✿",
    title: "Naini Lake",
    lines: ["Famous for boating, beautiful mountain views", "and peaceful surroundings."],
  },
  {
    dham: "gangotri",
    image: "/images/naina_devi.jpg",
    alt: "Gangotri",
    icon: "✿",
    title: "Naina Devi Temple",
    lines: ["A popular Hindu temple situated", "near Naini Lake."],
  },
  {
    dham: "kedarnath",
    image: "/images/tiffen.jpg",
    alt: "Kedarnath",
    icon: "🔱",
    title: "Tiffin Top",
    lines: ["A beautiful viewpoint and picnic destination", "overlooking Nainital."],
  },
  {
    dham: "badrinath",
    image: "/images/bhim.jpg",
    alt: "Badrinath",
    icon: "♧",
    title: "Bhimtal Lake",
    lines: ["A scenic lake popular for boating", "and family outings."],
  },
];

/* Converted from <section class="sacred-dhams"> — used by: nanital_corbet.html */
export default function SacredDhams() {
  return (
    <section className="sacred-dhams">
      <div className="dhams-container">
        <div className="dhams-heading">
          <div className="heading-top"><span></span> <b>ॐ</b> <span></span></div>
          <p>FAMOUS PLACE IN UTTARAKHAND</p>
          <h2>Nainital <span>Corbet</span> {"4 Days & 3 Nights"}</h2>
          <div className="heading-line"></div>
        </div>
        <div className="dhams-grid">
          {DHAMS.map((item) => <DhamBox key={item.title} {...item} />)}
        </div>
      </div>
    </section>
  );
}
