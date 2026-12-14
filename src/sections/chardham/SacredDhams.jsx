import DhamBox from '../../components/package/DhamBox.jsx';

const DHAMS = [
  {
    dham: "yamunotri",
    image: "/images/yamnotri1.png",
    alt: "यमुनोत्री",
    icon: "✿",
    title: "यमुनोत्री",
    lines: ["पवित्र यमुना नदी का", "उद्गम स्थल"],
  },
  {
    dham: "gangotri",
    image: "/images/gangotri1.png",
    alt: "गंगोत्री",
    icon: "✿",
    title: "गंगोत्री",
    lines: ["माँ गंगा का", "पवित्र धाम"],
  },
  {
    dham: "kedarnath",
    image: "/images/kedernath.png",
    alt: "केदारनाथ",
    icon: "🔱",
    title: "केदारनाथ",
    lines: ["बारह पवित्र", "ज्योतिर्लिंगों में से एक"],
  },
  {
    dham: "badrinath",
    image: "/images/badrinath1.png",
    alt: "बद्रीनाथ",
    icon: "♧",
    title: "बद्रीनाथ",
    lines: ["भगवान विष्णु का", "पवित्र धाम"],
  },
];

/* Converted from <section class="sacred-dhams"> — used by: chardham.html */
export default function SacredDhams() {
  return (
    <section className="sacred-dhams">
      <div className="dhams-container">
        <div className="dhams-heading">
          <div className="heading-top"><span></span> <b>ॐ</b> <span></span></div>
          <p>चार पवित्र धाम</p>
          <h2>चारधाम <span>यात्रा</span> 12 दिन और 11 रातें</h2>
          <div className="heading-line"></div>
        </div>
        <div className="dhams-grid">
          {DHAMS.map((item) => <DhamBox key={item.title} {...item} />)}
        </div>
      </div>
    </section>
  );
}
