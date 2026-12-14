import DhamBox from '../../components/package/DhamBox.jsx';

const DHAMS = [
  {
    dham: "gangotri",
    image: "/images/burj.jpg",
    alt: "Burj Khalifa Dubai",
    icon: "✦",
    title: "Burj Khalifa",
    lines: ["Experience the world's tallest building and enjoy breathtaking panoramic views of Dubai."],
  },
  {
    dham: "yamunotri",
    image: "/images/palm.jpg",
    alt: "Palm Jumeirah Dubai",
    icon: "✦",
    title: "Palm Jumeirah",
    lines: ["Discover Dubai's iconic palm-shaped island, luxury resorts and beautiful waterfront views."],
  },
  {
    dham: "kedarnath",
    image: "/images/arab.jpg",
    alt: "Burj Al Arab Dubai",
    icon: "✦",
    title: "Burj Al Arab",
    lines: ["Admire the world-famous sail-shaped luxury hotel overlooking the beautiful Arabian Gulf."],
  },
  {
    dham: "badrinath",
    image: "/images/frame.jpg",
    alt: "Dubai Frame",
    icon: "✦",
    title: "Dubai Frame",
    lines: ["Witness the stunning contrast between Old Dubai and the modern skyline from this iconic landmark."],
  },
];

/* Converted from <section class="sacred-dhams"> — used by: dubai.html */
export default function SacredDhams() {
  return (
    <section className="sacred-dhams">
      <div className="dhams-container">
        <div className="dhams-heading">
          <div className="heading-top"><span></span> <b>✦</b> <span></span></div>
          <p>EXPLORE DUBAI</p>
          <h2>Discover <span>Dubai</span> – City of Dreams</h2>
          <div className="heading-line"></div>
        </div>
        <div className="dhams-grid">
          {DHAMS.map((item) => <DhamBox key={item.title} {...item} />)}
        </div>
      </div>
    </section>
  );
}
