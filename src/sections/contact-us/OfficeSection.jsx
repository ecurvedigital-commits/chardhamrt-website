/* Converted from <section class="office-section"> — used by: contact_us.html */
export default function OfficeSection() {
  return (
    <section className="office-section">
      <div className="container office-grid">
        <div className="office-image">
          <img src="/images/R_office.png" alt="Spiritual travel and temple scenery in India" loading="lazy" />
          <div className="office-image-label">
            <strong>Visit Our Office</strong>
            {" "}
            <span>We look forward to connecting with you.</span>
          </div>
        </div>
        <div className="office-details">
          <span className="section-tag">Our Office Location</span>
          <h2>Visit Our Office <span>in Haridwar</span></h2>
          <p>
            You are welcome to connect with our team about your upcoming Chardham Yatra or Uttarakhand holiday. Please confirm your visit in advance so we can assist you better.
          </p>
          <div className="detail-item">
            <div className="detail-icon"><i className="fa-solid fa-location-dot"></i></div>
            <div><strong>Office Address</strong> <span>Railway Station Haridwar, Uttarakhand.</span></div>
          </div>
          <div className="detail-item">
            <div className="detail-icon"><i className="fa-solid fa-phone"></i></div>
            <div><strong>Contact Number</strong> <span>+91 7500311774</span></div>
          </div>
          <div className="detail-item">
            <div className="detail-icon"><i className="fa-regular fa-clock"></i></div>
            <div><strong>Working Hours</strong> <span>7AM - 9PM</span></div>
          </div>
          <div className="detail-item">
            <div className="detail-icon"><i className="fa-regular fa-envelope"></i></div>
            <div><strong>Email Address</strong> <span>raghuvanshitravels27@gmail.com</span></div>
          </div>
        </div>
        <div className="map-card">
          <iframe src={"https://www.google.com/maps?q=Haridwar%2C%20Uttarakhand%2C%20India&output=embed"} title="Map of Haridwar, Uttarakhand" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen></iframe>
        </div>
      </div>
    </section>
  );
}
