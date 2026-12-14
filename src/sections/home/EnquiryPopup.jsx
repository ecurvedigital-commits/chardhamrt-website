// @manual — hand-converted (behaviour of the original enquiry popup <script>)
import { useEffect, useState } from 'react';
import { useEscapeKey } from '../../hooks/useEscapeKey.js';
import { todayISO } from '../../utils/date.js';

/*
 * Enquiry popup shown one second after the home page opens.
 * The form posts to the CRM endpoint /api/save-lead.php (as in the original site).
 */
export default function EnquiryPopup() {
  // 'initial' = not shown yet (no inline style, as in the original)
  const [state, setState] = useState('initial');
  const [submitting, setSubmitting] = useState(false);
  const minDate = todayISO();

  useEffect(() => {
    const timer = setTimeout(() => setState('open'), 1000);
    return () => clearTimeout(timer);
  }, []);

  const close = () => setState('closed');
  useEscapeKey(close);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setSubmitting(true);
    try {
      const response = await fetch('/api/save-lead.php', { method: 'POST', body: new FormData(form) });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Enquiry could not be submitted.');
      }
      alert(result.message);
      form.reset();
      close();
    } catch (error) {
      alert(error.message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  const style = state === 'initial' ? undefined : { display: state === 'open' ? 'flex' : 'none' };

  return (
    <div id="cdPopup" style={style} onClick={(e) => e.target === e.currentTarget && close()}>
      <div className="cd-modal">
        <button type="button" className="cd-close" id="cdClose" onClick={close}>×</button>
        <div className="cd-top">
          <span className="cd-tag">CHARDHAM YATRA 2026</span>
          <h2>Plan Your <span>Sacred Journey</span></h2>
          <p>Share your travel details and our team will contact you with the best package options.</p>
        </div>
        <form className="cd-form" id="cdEnquiryForm" onSubmit={handleSubmit}>
          <div className="cd-grid">
            <div className="cd-field cd-full">
              <label>Full Name *</label>
              {" "}
              <input type="text" name="name" placeholder="Enter your full name" required />
            </div>
            <div className="cd-field">
              <label>Mobile Number *</label>
              {" "}
              <input type="tel" name="mobile" placeholder="10-digit mobile number" pattern={"[6-9][0-9]{9}"} maxLength="10" required />
            </div>
            <div className="cd-field">
              <label>Select Package *</label>
              <select name="package" required>
                <option value="">Choose Package</option>
                <option>Kedarnath Yatra</option>
                <option>Badrinath Yatra</option>
                <option>Gangotri Yatra</option>
                <option>Yamunotri Yatra</option>
                <option>{"Kedarnath & Badrinath"}</option>
                <option>{"Gangotri & Yamunotri"}</option>
                <option>Complete Char Dham Yatra</option>
                <option>Chardham Helicopter Yatra</option>
              </select>
            </div>
            <div className="cd-field">
              <label>Travel Date *</label>
              {" "}
              <input type="date" name="travel_date" id="cdTravelDate" required min={minDate} />
            </div>
            <div className="cd-field">
              <label>Total Travellers *</label>
              <select name="travellers" required>
                <option value="">Select Travellers</option>
                <option>1 Person</option>
                <option>2 Persons</option>
                <option>3 Persons</option>
                <option>4 Persons</option>
                <option>5 Persons</option>
                <option>6+ Persons</option>
              </select>
            </div>
            <div className="cd-field cd-full">
              <label>Pickup Location *</label>
              <select name="pickup" required>
                <option value="">Select Pickup Location</option>
                <option>Haridwar</option>
                <option>Rishikesh</option>
                <option>Dehradun</option>
                <option>Delhi</option>
                <option>Other</option>
              </select>
            </div>
            <div className="cd-field cd-full">
              <label>Additional Requirements</label>
              {" "}
              <textarea name="message" placeholder="Tell us about your travel requirements..."></textarea>
            </div>
            <div className="cd-field cd-full">
              <button type="submit" className="cd-submit" disabled={submitting}>
                {submitting ? 'SUBMITTING...' : ' SUBMIT ENQUIRY '}
              </button>
              <p className="cd-note">Our travel expert will contact you shortly.</p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
