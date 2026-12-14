import DhamBox from '../../components/package/DhamBox.jsx';

const DHAMS = [
  {
    dham: "yamunotri",
    image: "/images/kartik.jpg",
    alt: "Yamunotri",
    icon: "✿",
    title: "Kartik Swami Temple",
    lines: ["Kartik Swami Temple is a Hindu pilgrimage site dedicated to Lord Kartikeya,", "the son of Lord Shiva and Goddess Parvati."],
  },
  {
    dham: "yamunotri",
    image: "/images/kar.jpg",
    alt: "Yamunotri",
    icon: "✿",
    title: "Kanakchauri Village",
    lines: ["The village's main significance for travelers is", "the Kartik Swami pilgrimage and trek."],
  },
  {
    dham: "yamunotri",
    image: "/images/himal.jpg",
    alt: "Yamunotri",
    icon: "✿",
    title: "Himalayan Sunrise Point",
    lines: ["Spectacular sunrise and mountain views", "and beautiful forest landscapes."],
  },
  {
    dham: "yamunotri",
    image: "/images/photo.jpg",
    alt: "Yamunotri",
    icon: "✿",
    title: "Himalayan Photography Point",
    lines: ["Snow-covered peaks and", "scenic landscapes."],
  },
];

/* Converted from <section class="sacred-dhams"> — used by: tungnath.html */
export default function SacredDhams() {
  return (
    <section className="sacred-dhams">
      <div className="dhams-container">
        <div className="dhams-heading">
          <div className="heading-top"><span></span> <b>ॐ</b> <span></span></div>
          <p>FAMOUS PLACE IN UTTARAKHAND</p>
          <h2>Tungnath Kartik Swami <span>Packages</span> {"7 Days & 6 Nights"}</h2>
          <div className="heading-line"></div>
        </div>
        <div className="dhams-grid">
          {DHAMS.map((item) => <DhamBox key={item.title} {...item} />)}
        </div>
      </div>
    </section>
  );
}
