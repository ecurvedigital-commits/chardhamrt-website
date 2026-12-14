/* Converted from <section class="contact-options"> — used by: contact_us.html */
export default function ContactOptions() {
  return (
    <section className="contact-options" id="contact-options">
      <div className="container contact-options-grid">
        <div className="options-intro">
          <span className="section-tag">Contact Information</span>
          <h2>We're Always <span>Here for You</span></h2>
          <p>
            Choose the most convenient way to connect with our team. We're happy to assist with your travel plans and questions.
          </p>
        </div>
        <div className="contact-cards">
          <article className="contact-card">
            <div className="contact-card-icon"><i className="fa-solid fa-phone"></i></div>
            <h3>Call Us</h3>
            <p>Speak directly with our travel team.</p>
            <strong>+91 7500311774</strong>
            {" "}
            <a href="tel:+917500311774" className="card-link">
              {" "}
              Call Now
              {" "}
              <i className="fa-solid fa-arrow-right"></i>
              {" "}
            </a>
          </article>
          <article className="contact-card whatsapp">
            <div className="contact-card-icon"><i className="fa-brands fa-whatsapp"></i></div>
            <h3>WhatsApp Us</h3>
            <p>Send your travel questions on WhatsApp.</p>
            <strong>+91 7500311774</strong>
            {" "}
            <a href="https://wa.me/97500311774" className="card-link" target="_blank" rel="noopener noreferrer">
              {" "}
              Chat Now
              {" "}
              <i className="fa-solid fa-arrow-right"></i>
              {" "}
            </a>
          </article>
          <article className="contact-card">
            <div className="contact-card-icon"><i className="fa-regular fa-envelope"></i></div>
            <h3>Email Us</h3>
            <p>Send your enquiry whenever convenient.</p>
            <strong>raghuvanshitravels27@gmail.com</strong>
            {" "}
            <a href="mailto:raghuvanshitravels27@gmail.com" className="card-link">
              {" "}
              Send Email
              {" "}
              <i className="fa-solid fa-arrow-right"></i>
              {" "}
            </a>
          </article>
          <article className="contact-card">
            <div className="contact-card-icon" style={{ background: "#fff0df", color: "#e68120" }}>
              <i className="fa-solid fa-location-dot"></i>
            </div>
            <h3>Visit Our Office</h3>
            <p>Meet our team in Haridwar, Uttarakhand.</p>
            <strong>Haridwar, Uttarakhand</strong>
            {" "}
            <a href={"https://www.google.com/maps/search/?api=1&query=Haridwar%2C+Uttarakhand"} className="card-link" target="_blank" rel="noopener noreferrer">
              {" "}
              Get Directions
              {" "}
              <i className="fa-solid fa-arrow-right"></i>
              {" "}
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
