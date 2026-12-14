import DhamBox from '../../components/package/DhamBox.jsx';

const DHAMS = [
  {
    dham: "gangotri",
    image: "/images/munnar.jpg",
    alt: "Munnar Tea Gardens Kerala",
    icon: "✦",
    title: "Munnar",
    lines: ["Explore breathtaking tea plantations, misty mountains and lush green valleys of Kerala."],
  },
  {
    dham: "yamunotri",
    image: "/images/alle.jpg",
    alt: "Alleppey Backwaters Kerala",
    icon: "✦",
    title: "Alleppey",
    lines: ["Experience beautiful backwaters, traditional houseboats and peaceful Kerala waterways."],
  },
  {
    dham: "kedarnath",
    image: "/images/ooty.jpg",
    alt: "Ooty Nilgiri Hills",
    icon: "✦",
    title: "Ooty",
    lines: ["Discover scenic Nilgiri hills, beautiful tea gardens and the charming mountain railway."],
  },
  {
    dham: "badrinath",
    image: "/images/koda.jpg",
    alt: "Kodaikanal Lake Tamil Nadu",
    icon: "✦",
    title: "Kodaikanal",
    lines: ["Enjoy peaceful lakes, spectacular waterfalls, misty mountains and beautiful natural landscapes."],
  },
];

/* Converted from <section class="sacred-dhams"> — used by: south.html */
export default function SacredDhams() {
  return (
    <section className="sacred-dhams">
      <div className="dhams-container">
        <div className="dhams-heading">
          <div className="heading-top"><span></span> <b>✦</b> <span></span></div>
          <p>EXPLORE SOUTH INDIA</p>
          <h2>Discover <span>South India</span> – God's Own Paradise</h2>
          <div className="heading-line"></div>
        </div>
        <div className="dhams-grid">
          {DHAMS.map((item) => <DhamBox key={item.title} {...item} />)}
        </div>
      </div>
    </section>
  );
}
