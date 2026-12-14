// @manual — hand-converted (FAQ accordion of the original page <script>)
import { useState } from 'react';

/* Converted from <section class="faq-section"> — used by: contact_us.html */
export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);
  const toggle = (index) => setOpenIndex((current) => (current === index ? null : index));

  return (
    <section className="faq-section">
      <div className="container faq-grid">
        <div className="faq-intro">
          <span className="section-tag">Frequently Asked Questions</span>
          <h2>Have a <span>Question?</span></h2>
          <p>
            Here are answers to some common questions about contacting our team and planning your Chardham Yatra. For specific package details, please send us an enquiry.
          </p>
        </div>
        <div className="faq-list">
          <div className={openIndex === 0 ? 'faq-item open' : 'faq-item'}>
            <button className="faq-question" type="button" aria-expanded={openIndex === 0 ? 'true' : 'false'} onClick={() => toggle(0)}>
              {" "}
              How can I enquire about a Chardham Yatra package?
              {" "}
              <i className="fa-solid fa-plus"></i>
              {" "}
            </button>
            <div className="faq-answer">
              Fill in the enquiry form with your contact details, preferred travel dates and package requirements. Our team can then respond using the contact information provided.
            </div>
          </div>
          <div className={openIndex === 1 ? 'faq-item open' : 'faq-item'}>
            <button className="faq-question" type="button" aria-expanded={openIndex === 1 ? 'true' : 'false'} onClick={() => toggle(1)}>
              {" "}
              Can I visit your office in Haridwar?
              {" "}
              <i className="fa-solid fa-plus"></i>
              {" "}
            </button>
            <div className="faq-answer">
              You can contact our team to confirm the current office address, working hours and whether an appointment is required.
            </div>
          </div>
          <div className={openIndex === 2 ? 'faq-item open' : 'faq-item'}>
            <button className="faq-question" type="button" aria-expanded={openIndex === 2 ? 'true' : 'false'} onClick={() => toggle(2)}>
              {" "}
              Do you provide customised travel packages?
              {" "}
              <i className="fa-solid fa-plus"></i>
              {" "}
            </button>
            <div className="faq-answer">
              Share your preferred destinations, travel dates, group size and budget in the enquiry form to discuss suitable travel options.
            </div>
          </div>
          <div className={openIndex === 3 ? 'faq-item open' : 'faq-item'}>
            <button className="faq-question" type="button" aria-expanded={openIndex === 3 ? 'true' : 'false'} onClick={() => toggle(3)}>
              {" "}
              How can I enquire about helicopter packages?
              {" "}
              <i className="fa-solid fa-plus"></i>
              {" "}
            </button>
            <div className="faq-answer">
              Select a helicopter package in the enquiry form and include your travel dates and passenger details. Confirm current schedules, availability and package terms directly with the team.
            </div>
          </div>
          <div className={openIndex === 4 ? 'faq-item open' : 'faq-item'}>
            <button className="faq-question" type="button" aria-expanded={openIndex === 4 ? 'true' : 'false'} onClick={() => toggle(4)}>
              {" "}
              What details should I include in my enquiry?
              {" "}
              <i className="fa-solid fa-plus"></i>
              {" "}
            </button>
            <div className="faq-answer">
              Include your name, mobile number, preferred destination, approximate travel date, number of travellers and any specific questions or requirements.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
