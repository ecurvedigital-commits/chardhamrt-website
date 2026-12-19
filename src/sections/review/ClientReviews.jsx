// @manual — hand-converted (review filter of the original page <script>)
import { useState } from 'react';

const FILTERS = [
  { filter: 'all', label: 'All Reviews' },
  { filter: 'kedarnath', label: 'Kedarnath' },
  { filter: 'badrinath', label: 'Badrinath' },
  { filter: 'yamunotri', label: 'Yamunotri' },
  { filter: 'gangotri', label: 'Gangotri' },
  { filter: 'chardham', label: 'Char Dham' },
];

/* destination of each review card, in page order */
const CARD_DESTINATIONS = ['kedarnath', 'badrinath', 'chardham', 'yamunotri', 'gangotri', 'kedarnath', 'badrinath', 'chardham', 'yamunotri', 'gangotri', 'kedarnath', 'badrinath', 'chardham', 'yamunotri', 'gangotri', 'kedarnath', 'badrinath', 'chardham', 'yamunotri', 'gangotri', 'kedarnath', 'badrinath', 'chardham', 'yamunotri'];

/* Converted from <section class="client-reviews"> — used by: review.html */
export default function ClientReviews() {
  const [selected, setSelected] = useState('all');
  const matches = (index) => selected === 'all' || CARD_DESTINATIONS[index] === selected;
  // visible cards are numbered 01, 02, ... in order
  const numberOf = (index) =>
    String(CARD_DESTINATIONS.slice(0, index + 1).filter((_, i) => matches(i)).length).padStart(2, '0');

  return (
    <section className="client-reviews" id="client-reviews">
      <div className="reviews-container">
        <div className="reviews-heading">
          <span className="reviews-eyebrow">TRAVELLER EXPERIENCES</span>
          <h2>Stories From Our <em>Travellers</em></h2>
          <p>Explore memorable moments and experiences from the sacred Char Dham Yatra.</p>
          <div className="heading-line"></div>
        </div>
        <div className="reviews-intro">
          <div className="intro-icon">✦</div>
          <div className="intro-copy">
            <h3>Every Journey Has a Story</h3>
            <p>Discover experiences from the sacred Himalayan pilgrimage.</p>
          </div>
          <a
            href="https://www.google.com/search?kgmid=/g/11c5blj6bx&hl=en-IN&q=Raghuvanshi+Tours+%26+Travels#lrd=0x390947001236908b:0x5e40fa37ffed5f6e,1,,,,"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 18px',
              borderRadius: '999px',
              background: '#1a73e8',
              color: '#ffffff',
              fontSize: '13px',
              fontWeight: 700,
              textDecoration: 'none',
              whiteSpace: 'nowrap',
            }}
          >
            G Live Google Reviews ↗
          </a>
        </div>
        <div className="reviews-filters" role="group" aria-label="Filter traveller reviews">
          {FILTERS.map(({ filter, label }) => (
            <button
              key={filter}
              type="button"
              className={filter === selected ? 'review-filter active' : 'review-filter'}
              data-filter={filter}
              aria-pressed={filter === selected ? 'true' : 'false'}
              onClick={() => setSelected(filter)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="reviews-grid">
          <article className={matches(0) ? 'review-card' : 'review-card is-hidden'} data-destination="kedarnath">
            <div className="review-card-top">
              <span className="review-destination">Kedarnath</span>
              {" "}
              <span className="review-quote-icon">“</span>
            </div>
            <div className="review-stars" aria-label="Rating placeholder">★★★★★</div>
            <h3>A Memorable Spiritual Journey</h3>
            <p className="review-text">
              The beautiful mountain scenery and peaceful surroundings made this journey special. Visiting Kedarnath was a meaningful experience for our family.
            </p>
            <div className="review-person">
              <div className="review-avatar">RK</div>
              <div className="review-person-info">
                <strong>Rahul Kumar</strong>
                {" "}
                <span>Family Pilgrimage</span>
              </div>
              <span className="review-number">{numberOf(0)}</span>
            </div>
          </article>
          <article className={matches(1) ? 'review-card' : 'review-card is-hidden'} data-destination="badrinath">
            <div className="review-card-top">
              <span className="review-destination">Badrinath</span>
              {" "}
              <span className="review-quote-icon">“</span>
            </div>
            <div className="review-stars">★★★★★</div>
            <h3>Peace Amid the Himalayas</h3>
            <p className="review-text">
              Badrinath offered a beautiful combination of devotion and natural scenery. The peaceful atmosphere made our visit truly memorable.
            </p>
            <div className="review-person">
              <div className="review-avatar">AS</div>
              <div className="review-person-info"><strong>Amit Sharma</strong> <span>Temple Visit</span></div>
              <span className="review-number">{numberOf(1)}</span>
            </div>
          </article>
          <article className={matches(2) ? 'review-card' : 'review-card is-hidden'} data-destination="chardham">
            <div className="review-card-top">
              <span className="review-destination">Complete Char Dham</span>
              {" "}
              <span className="review-quote-icon">“</span>
            </div>
            <div className="review-stars">★★★★★</div>
            <h3>Four Dhams, One Beautiful Journey</h3>
            <p className="review-text">
              Visiting all four sacred destinations was an experience filled with faith, mountain views and meaningful moments with our loved ones.
            </p>
            <div className="review-person">
              <div className="review-avatar">VG</div>
              <div className="review-person-info">
                <strong>Vikas Gupta</strong>
                {" "}
                <span>Char Dham Pilgrimage</span>
              </div>
              <span className="review-number">{numberOf(2)}</span>
            </div>
          </article>
          <article className={matches(3) ? 'review-card' : 'review-card is-hidden'} data-destination="yamunotri">
            <div className="review-card-top">
              <span className="review-destination">Yamunotri</span>
              {" "}
              <span className="review-quote-icon">“</span>
            </div>
            <div className="review-stars">★★★★★</div>
            <h3>A Beautiful Start to the Yatra</h3>
            <p className="review-text">
              The natural surroundings and spiritual atmosphere made Yamunotri a wonderful destination to begin our pilgrimage.
            </p>
            <div className="review-person">
              <div className="review-avatar">PS</div>
              <div className="review-person-info">
                <strong>Priya Singh</strong>
                {" "}
                <span>Family Traveller</span>
              </div>
              <span className="review-number">{numberOf(3)}</span>
            </div>
          </article>
          <article className={matches(4) ? 'review-card' : 'review-card is-hidden'} data-destination="gangotri">
            <div className="review-card-top">
              <span className="review-destination">Gangotri</span>
              {" "}
              <span className="review-quote-icon">“</span>
            </div>
            <div className="review-stars">★★★★★</div>
            <h3>Nature at Its Most Serene</h3>
            <p className="review-text">
              Gangotri's Himalayan landscape and peaceful atmosphere made the visit a special opportunity to reflect and enjoy nature.
            </p>
            <div className="review-person">
              <div className="review-avatar">AM</div>
              <div className="review-person-info">
                <strong>Ankit Mishra</strong>
                {" "}
                <span>Himalayan Traveller</span>
              </div>
              <span className="review-number">{numberOf(4)}</span>
            </div>
          </article>
          <article className={matches(5) ? 'review-card' : 'review-card is-hidden'} data-destination="kedarnath">
            <div className="review-card-top">
              <span className="review-destination">Kedarnath</span>
              {" "}
              <span className="review-quote-icon">“</span>
            </div>
            <div className="review-stars">★★★★★</div>
            <h3>Worth Every Step</h3>
            <p className="review-text">
              The mountain journey was challenging yet rewarding. Reaching the sacred temple was a moment our family will always remember.
            </p>
            <div className="review-person">
              <div className="review-avatar">NK</div>
              <div className="review-person-info">
                <strong>Neha Kapoor</strong>
                {" "}
                <span>Spiritual Traveller</span>
              </div>
              <span className="review-number">{numberOf(5)}</span>
            </div>
          </article>
          <article className={matches(6) ? 'review-card' : 'review-card is-hidden'} data-destination="badrinath">
            <div className="review-card-top">
              <span className="review-destination">Badrinath</span>
              {" "}
              <span className="review-quote-icon">“</span>
            </div>
            <div className="review-stars">★★★★★</div>
            <h3>A Moment of Gratitude</h3>
            <p className="review-text">
              The temple surroundings and mountain views created a peaceful atmosphere. It was a meaningful visit for everyone in our group.
            </p>
            <div className="review-person">
              <div className="review-avatar">RS</div>
              <div className="review-person-info">
                <strong>Rohit Saxena</strong>
                {" "}
                <span>Temple Pilgrimage</span>
              </div>
              <span className="review-number">{numberOf(6)}</span>
            </div>
          </article>
          <article className={matches(7) ? 'review-card' : 'review-card is-hidden'} data-destination="chardham">
            <div className="review-card-top">
              <span className="review-destination">Complete Char Dham</span>
              {" "}
              <span className="review-quote-icon">“</span>
            </div>
            <div className="review-stars">★★★★★</div>
            <h3>Memories Beyond Photographs</h3>
            <p className="review-text">
              The sacred temples and Himalayan landscapes made this pilgrimage special. Every destination offered something different to remember.
            </p>
            <div className="review-person">
              <div className="review-avatar">SG</div>
              <div className="review-person-info">
                <strong>Sakshi Gupta</strong>
                {" "}
                <span>Group Pilgrimage</span>
              </div>
              <span className="review-number">{numberOf(7)}</span>
            </div>
          </article>
          <article className={matches(8) ? 'review-card' : 'review-card is-hidden'} data-destination="yamunotri">
            <div className="review-card-top">
              <span className="review-destination">Yamunotri</span>
              {" "}
              <span className="review-quote-icon">“</span>
            </div>
            <div className="review-stars">★★★★★</div>
            <h3>Beautiful Mountain Surroundings</h3>
            <p className="review-text">
              Fresh mountain air, scenic paths and the spiritual atmosphere made our visit to Yamunotri a memorable part of the trip.
            </p>
            <div className="review-person">
              <div className="review-avatar">MK</div>
              <div className="review-person-info">
                <strong>Manish Kumar</strong>
                {" "}
                <span>Nature Enthusiast</span>
              </div>
              <span className="review-number">{numberOf(8)}</span>
            </div>
          </article>
          <article className={matches(9) ? 'review-card' : 'review-card is-hidden'} data-destination="gangotri">
            <div className="review-card-top">
              <span className="review-destination">Gangotri</span>
              {" "}
              <span className="review-quote-icon">“</span>
            </div>
            <div className="review-stars">★★★★★</div>
            <h3>A Peaceful Pilgrimage</h3>
            <p className="review-text">
              Gangotri gave us the opportunity to appreciate the beauty of the Himalayas and the spiritual significance of this sacred place.
            </p>
            <div className="review-person">
              <div className="review-avatar">DT</div>
              <div className="review-person-info">
                <strong>Deepak Tiwari</strong>
                {" "}
                <span>Temple Visitor</span>
              </div>
              <span className="review-number">{numberOf(9)}</span>
            </div>
          </article>
          <article className={matches(10) ? 'review-card' : 'review-card is-hidden'} data-destination="kedarnath">
            <div className="review-card-top">
              <span className="review-destination">Kedarnath</span>
              {" "}
              <span className="review-quote-icon">“</span>
            </div>
            <div className="review-stars">★★★★★</div>
            <h3>An Unforgettable Darshan</h3>
            <p className="review-text">
              The atmosphere around Kedarnath temple felt peaceful and powerful. It was a special experience for everyone travelling with us.
            </p>
            <div className="review-person">
              <div className="review-avatar">AP</div>
              <div className="review-person-info">
                <strong>Arjun Patel</strong>
                {" "}
                <span>Temple Darshan</span>
              </div>
              <span className="review-number">{numberOf(10)}</span>
            </div>
          </article>
          <article className={matches(11) ? 'review-card' : 'review-card is-hidden'} data-destination="badrinath">
            <div className="review-card-top">
              <span className="review-destination">Badrinath</span>
              {" "}
              <span className="review-quote-icon">“</span>
            </div>
            <div className="review-stars">★★★★★</div>
            <h3>A Special Family Memory</h3>
            <p className="review-text">
              Travelling together to Badrinath gave us time to connect, pray and enjoy the mountain scenery. It was a memorable family trip.
            </p>
            <div className="review-person">
              <div className="review-avatar">SG</div>
              <div className="review-person-info">
                <strong>Shweta Goyal</strong>
                {" "}
                <span>Family Pilgrimage</span>
              </div>
              <span className="review-number">{numberOf(11)}</span>
            </div>
          </article>
          <article className={matches(12) ? 'review-card' : 'review-card is-hidden'} data-destination="chardham">
            <div className="review-card-top">
              <span className="review-destination">Complete Char Dham</span>
              {" "}
              <span className="review-quote-icon">“</span>
            </div>
            <div className="review-stars">★★★★★</div>
            <h3>A Journey of Faith</h3>
            <p className="review-text">
              Each sacred destination had its own character. Together, they made the pilgrimage an opportunity for reflection and discovery.
            </p>
            <div className="review-person">
              <div className="review-avatar">RK</div>
              <div className="review-person-info">
                <strong>Rakesh Khanna</strong>
                {" "}
                <span>Four Dham Journey</span>
              </div>
              <span className="review-number">{numberOf(12)}</span>
            </div>
          </article>
          <article className={matches(13) ? 'review-card' : 'review-card is-hidden'} data-destination="yamunotri">
            <div className="review-card-top">
              <span className="review-destination">Yamunotri</span>
              {" "}
              <span className="review-quote-icon">“</span>
            </div>
            <div className="review-stars">★★★★★</div>
            <h3>Quiet Moments in Nature</h3>
            <p className="review-text">
              Yamunotri gave us a chance to slow down, appreciate the natural surroundings and experience the spiritual importance of the destination.
            </p>
            <div className="review-person">
              <div className="review-avatar">PD</div>
              <div className="review-person-info"><strong>Pooja Desai</strong> <span>Nature Lover</span></div>
              <span className="review-number">{numberOf(13)}</span>
            </div>
          </article>
          <article className={matches(14) ? 'review-card' : 'review-card is-hidden'} data-destination="gangotri">
            <div className="review-card-top">
              <span className="review-destination">Gangotri</span>
              {" "}
              <span className="review-quote-icon">“</span>
            </div>
            <div className="review-stars">★★★★★</div>
            <h3>Scenery That Stays With You</h3>
            <p className="review-text">
              The dramatic Himalayan scenery around Gangotri was a highlight of the trip. It is a destination worth experiencing at your own pace.
            </p>
            <div className="review-person">
              <div className="review-avatar">VK</div>
              <div className="review-person-info">
                <strong>Varun Khurana</strong>
                {" "}
                <span>Himalayan Explorer</span>
              </div>
              <span className="review-number">{numberOf(14)}</span>
            </div>
          </article>
          <article className={matches(15) ? 'review-card' : 'review-card is-hidden'} data-destination="kedarnath">
            <div className="review-card-top">
              <span className="review-destination">Kedarnath</span>
              {" "}
              <span className="review-quote-icon">“</span>
            </div>
            <div className="review-stars">★★★★★</div>
            <h3>A Meaningful Spiritual Experience</h3>
            <p className="review-text">
              The temple and its mountain setting made Kedarnath a memorable destination. It was a pilgrimage we would love to remember for years.
            </p>
            <div className="review-person">
              <div className="review-avatar">NS</div>
              <div className="review-person-info">
                <strong>Nitin Sharma</strong>
                {" "}
                <span>Spiritual Traveller</span>
              </div>
              <span className="review-number">{numberOf(15)}</span>
            </div>
          </article>
          <article className={matches(16) ? 'review-card' : 'review-card is-hidden'} data-destination="badrinath">
            <div className="review-card-top">
              <span className="review-destination">Badrinath</span>
              {" "}
              <span className="review-quote-icon">“</span>
            </div>
            <div className="review-stars">★★★★★</div>
            <h3>Devotion Amid the Mountains</h3>
            <p className="review-text">
              Badrinath combines spiritual importance with beautiful mountain scenery. The visit gave us time to appreciate the destination together.
            </p>
            <div className="review-person">
              <div className="review-avatar">AJ</div>
              <div className="review-person-info">
                <strong>Akash Joshi</strong>
                {" "}
                <span>Temple Visitor</span>
              </div>
              <span className="review-number">{numberOf(16)}</span>
            </div>
          </article>
          <article className={matches(17) ? 'review-card' : 'review-card is-hidden'} data-destination="chardham">
            <div className="review-card-top">
              <span className="review-destination">Complete Char Dham</span>
              {" "}
              <span className="review-quote-icon">“</span>
            </div>
            <div className="review-stars">★★★★★</div>
            <h3>Four Destinations, Countless Feelings</h3>
            <p className="review-text">
              The different landscapes and the importance of each temple made the full circuit a rich and memorable pilgrimage experience.
            </p>
            <div className="review-person">
              <div className="review-avatar">RM</div>
              <div className="review-person-info">
                <strong>Ritu Malhotra</strong>
                {" "}
                <span>Group Traveller</span>
              </div>
              <span className="review-number">{numberOf(17)}</span>
            </div>
          </article>
          <article className={matches(18) ? 'review-card' : 'review-card is-hidden'} data-destination="yamunotri">
            <div className="review-card-top">
              <span className="review-destination">Yamunotri</span>
              {" "}
              <span className="review-quote-icon">“</span>
            </div>
            <div className="review-stars">★★★★★</div>
            <h3>Simple, Sacred and Beautiful</h3>
            <p className="review-text">
              The spiritual atmosphere and mountain scenery made this visit a welcome break from daily routines. It was a meaningful experience.
            </p>
            <div className="review-person">
              <div className="review-avatar">SG</div>
              <div className="review-person-info">
                <strong>Saurabh Garg</strong>
                {" "}
                <span>Pilgrimage Traveller</span>
              </div>
              <span className="review-number">{numberOf(18)}</span>
            </div>
          </article>
          <article className={matches(19) ? 'review-card' : 'review-card is-hidden'} data-destination="gangotri">
            <div className="review-card-top">
              <span className="review-destination">Gangotri</span>
              {" "}
              <span className="review-quote-icon">“</span>
            </div>
            <div className="review-stars">★★★★★</div>
            <h3>A Place to Pause and Reflect</h3>
            <p className="review-text">
              Gangotri offered a chance to enjoy the quiet beauty of the mountains and appreciate the spiritual significance of this sacred destination.
            </p>
            <div className="review-person">
              <div className="review-avatar">KS</div>
              <div className="review-person-info">
                <strong>Kavita Saini</strong>
                {" "}
                <span>Himalayan Visitor</span>
              </div>
              <span className="review-number">{numberOf(19)}</span>
            </div>
          </article>
          <article className={matches(20) ? 'review-card' : 'review-card is-hidden'} data-destination="kedarnath">
            <div className="review-card-top">
              <span className="review-destination">Kedarnath</span>
              {" "}
              <span className="review-quote-icon">“</span>
            </div>
            <div className="review-stars">★★★★★</div>
            <h3>Faith Makes the Journey Special</h3>
            <p className="review-text">
              The journey reminded us that a pilgrimage is about more than reaching a destination. The experiences along the way matter too.
            </p>
            <div className="review-person">
              <div className="review-avatar">VG</div>
              <div className="review-person-info">
                <strong>Vivek Goyal</strong>
                {" "}
                <span>Temple Pilgrim</span>
              </div>
              <span className="review-number">{numberOf(20)}</span>
            </div>
          </article>
          <article className={matches(21) ? 'review-card' : 'review-card is-hidden'} data-destination="badrinath">
            <div className="review-card-top">
              <span className="review-destination">Badrinath</span>
              {" "}
              <span className="review-quote-icon">“</span>
            </div>
            <div className="review-stars">★★★★★</div>
            <h3>A Beautiful Place to Visit</h3>
            <p className="review-text">
              Badrinath's spiritual importance and impressive mountain setting made the visit special. It was a lovely opportunity to travel together.
            </p>
            <div className="review-person">
              <div className="review-avatar">PD</div>
              <div className="review-person-info">
                <strong>Pranav Dixit</strong>
                {" "}
                <span>Family Traveller</span>
              </div>
              <span className="review-number">{numberOf(21)}</span>
            </div>
          </article>
          <article className={matches(22) ? 'review-card' : 'review-card is-hidden'} data-destination="chardham">
            <div className="review-card-top">
              <span className="review-destination">Complete Char Dham</span>
              {" "}
              <span className="review-quote-icon">“</span>
            </div>
            <div className="review-stars">★★★★★</div>
            <h3>A Pilgrimage to Remember</h3>
            <p className="review-text">
              Experiencing all four sacred destinations brought together nature, culture and devotion. Each stop gave us something meaningful to reflect on.
            </p>
            <div className="review-person">
              <div className="review-avatar">AT</div>
              <div className="review-person-info">
                <strong>Anjali Thakur</strong>
                {" "}
                <span>Char Dham Traveller</span>
              </div>
              <span className="review-number">{numberOf(22)}</span>
            </div>
          </article>
          <article className={matches(23) ? 'review-card' : 'review-card is-hidden'} data-destination="yamunotri">
            <div className="review-card-top">
              <span className="review-destination">Yamunotri</span>
              {" "}
              <span className="review-quote-icon">“</span>
            </div>
            <div className="review-stars">★★★★★</div>
            <h3>Memories from the Mountains</h3>
            <p className="review-text">
              The natural beauty and spiritual character of Yamunotri made it a memorable part of our trip. The destination left a lasting impression.
            </p>
            <div className="review-person">
              <div className="review-avatar">HG</div>
              <div className="review-person-info">
                <strong>Harish Goel</strong>
                {" "}
                <span>Nature Enthusiast</span>
              </div>
              <span className="review-number">{numberOf(23)}</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
