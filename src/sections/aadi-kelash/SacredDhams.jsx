import DhamBox from '../../components/package/DhamBox.jsx';

const DHAMS = [
  {
    dham: "yamunotri",
    image: "/images/adi.jpg",
    alt: "Yamunotri",
    icon: "✿",
    title: "Adi Kailash Peak",
    lines: ["Sacred mountain dedicated to Lord Shiva,", "also known as Chhota Kailash."],
  },
  {
    dham: "gangotri",
    image: "/images/parvati.jpg",
    alt: "Gangotri",
    icon: "✿",
    title: "Parvati Sarover",
    lines: ["Beautiful sacred lake located at the", "foothills of Adi Kailash."],
  },
  {
    dham: "kedarnath",
    image: "/images/om.jpg",
    alt: "Kedarnath",
    icon: "🔱",
    title: "Om Parvat",
    lines: ["Famous mountain where snow", "naturally forms an Om symbol."],
  },
  {
    dham: "badrinath",
    image: "/images/gaurikhund.jpg",
    alt: "Badrinath",
    icon: "♧",
    title: "Gauri Khund",
    lines: ["Sacred water body associated", "with Goddess Parvati."],
  },
];

/* Converted from <section class="sacred-dhams"> — used by: aadi_kelash.html */
export default function SacredDhams() {
  return (
    <section className="sacred-dhams">
      <div className="dhams-container">
        <div className="dhams-heading">
          <div className="heading-top"><span></span> <b>ॐ</b> <span></span></div>
          <p>FAMOUS PLACE IN UTTARAKHAND</p>
          <h2>Adi Kailash <span>Packages</span> {"7 Days & 6 Nights"}</h2>
          <div className="heading-line"></div>
        </div>
        <div className="dhams-grid">
          {DHAMS.map((item) => <DhamBox key={item.title} {...item} />)}
        </div>
      </div>
    </section>
  );
}
