// @manual — hand-converted (behaviour of the original booking popup <script>)
import { useRef } from 'react';
import { useFocusOnOpen } from '../../hooks/useModal.js';
import { todayISO } from '../../utils/date.js';

export const PACKAGE_OPTIONS = ['Family Char Dham Yatra', 'Family Himalayan Tour', 'Custom Family Holiday', 'Family Yatra Custom Package']
  .map((name) => ({ value: name, label: name }));

// Replace with the real business WhatsApp number (country code + number, no + or spaces).
const WHATSAPP_NUMBER = '91XXXXXXXXXX';

/* "Plan Your Family Yatra" popup; the form opens a pre-filled WhatsApp message. */
export default function FyPopup({ isOpen, onClose, selectedPackage, onPackageChange }) {
  const nameRef = useRef(null);
  useFocusOnOpen(nameRef, isOpen, 50);

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    if (WHATSAPP_NUMBER.includes('X')) {
      alert('Please add your actual WhatsApp business number in the JavaScript code first.');
      return;
    }
    const data = new FormData(form);
    const message = [
      'Family Yatra Enquiry',
      '',
      'Name: ' + data.get('name'),
      'Mobile: ' + data.get('phone'),
      'Package: ' + data.get('package'),
      'Travel Date: ' + data.get('date'),
      'Family Members: ' + data.get('travellers'),
      'Starting Location: ' + data.get('location'),
      'Preferred Destination: ' + data.get('destination'),
      'Additional Requirements: ' + (data.get('requirements') || 'Not specified'),
    ].join('\n');
    window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
  }

  return (
    <div className={isOpen ? 'fy-popup is-open' : 'fy-popup'} id="fyBookingPopup" aria-hidden={isOpen ? 'false' : 'true'}>
      <div className="fy-popup-overlay" data-fy-close="" onClick={onClose}></div>
      <div className="fy-popup-box" role="dialog" aria-modal="true" aria-labelledby="fyPopupTitle">
        <button type="button" className="fy-popup-close" data-fy-close="" aria-label="Close booking form" onClick={onClose}>
          ×
        </button>
        <div className="fy-popup-content">
          <span className="fy-kicker">LET'S PLAN YOUR JOURNEY</span>
          <h2 className="fy-popup-title" id="fyPopupTitle">Plan Your Family Yatra</h2>
          <p className="fy-popup-subtitle">
            Share your details to enquire about your preferred family package.
          </p>
          <form id="fyBookingForm" onSubmit={handleSubmit}>
            <div className="fy-form-grid">
              <div className="fy-field">
                <label htmlFor="fyName">Full Name *</label>
                {" "}
                <input type="text" id="fyName" ref={nameRef} name="name" placeholder="Enter your full name" autoComplete="name" required />
              </div>
              <div className="fy-field">
                <label htmlFor="fyPhone">Mobile Number *</label>
                {" "}
                <input type="tel" id="fyPhone" name="phone" placeholder="10-digit mobile number" inputMode="numeric" pattern={"[0-9]{10}"} maxLength="10" autoComplete="tel" required />
              </div>
              <div className="fy-field">
                <label htmlFor="fyPackage">Select Package *</label>
                <select id="fyPackage" name="package" required value={selectedPackage} onChange={(e) => onPackageChange(e.target.value)}>
                  <option value="">Choose your package</option>
                  {PACKAGE_OPTIONS.map((o) => <option key={o.value}>{o.label}</option>)}
                </select>
              </div>
              <div className="fy-field">
                <label htmlFor="fyDate">Travel Date *</label>
                {" "}
                <input type="date" id="fyDate" name="date" required min={todayISO()} />
              </div>
              <div className="fy-field">
                <label htmlFor="fyTravellers">Family Members *</label>
                <select id="fyTravellers" name="travellers" required>
                  <option value="">Select group size</option>
                  <option>1–2 Travellers</option>
                  <option>3–4 Travellers</option>
                  <option>5–6 Travellers</option>
                  <option>7–10 Travellers</option>
                  <option>More than 10 Travellers</option>
                </select>
              </div>
              <div className="fy-field">
                <label htmlFor="fyLocation">Starting Location *</label>
                {" "}
                <input type="text" id="fyLocation" name="location" placeholder="e.g. Haridwar, Delhi" required />
              </div>
              <div className="fy-field fy-field-full">
                <label htmlFor="fyDestination">Preferred Destination *</label>
                {" "}
                <input type="text" id="fyDestination" name="destination" placeholder="e.g. Char Dham, Uttarakhand, Himachal" required />
              </div>
              <div className="fy-field fy-field-full">
                <label htmlFor="fyRequirements">Additional Requirements</label>
                {" "}
                <textarea id="fyRequirements" name="requirements" rows="3" placeholder="Hotel, vehicle, children, senior travellers or other preferences"></textarea>
              </div>
            </div>
            <button type="submit" className="fy-submit"> Submit Enquiry on WhatsApp ↗ </button>
            <p className="fy-note">Your details will be included in your WhatsApp enquiry message.</p>
          </form>
        </div>
      </div>
    </div>
  );
}
