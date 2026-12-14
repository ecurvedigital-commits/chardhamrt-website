// @manual — hand-converted (behaviour of the original booking popup <script>)
import { useRef } from 'react';
import { useFocusOnOpen } from '../../hooks/useModal.js';
import { todayISO } from '../../utils/date.js';

export const PACKAGE_OPTIONS = [
  'Kedarnath Trek Package', 'Kedarnath Comfort Package', 'Kedarnath Helicopter Yatra', 'Gangotri Darshan Package',
  'Gangotri Comfort Package', 'Gangotri Sightseeing Tour', 'Combined Kedarnath and Gangotri Yatra',
].map((name) => ({ value: name, label: name }));

/* Popup heading for the chosen package (as the original script set it). */
export function popupTitleFor(packageName) {
  const name = packageName.toLowerCase();
  if (name.includes('gangotri') && !name.includes('combined')) return 'Book Your Gangotri Yatra';
  if (name.includes('kedarnath') && !name.includes('combined')) return 'Book Your Kedarnath Yatra';
  return 'Book Your Kedarnath Gangotri Yatra';
}

// Replace with the real business WhatsApp number (e.g. 919876543210: country code + number).
const WHATSAPP_NUMBER = '91XXXXXXXXXX';

/* Booking popup; the form opens a pre-filled WhatsApp message. */
export default function BookingPopup({ isOpen, onClose, title, selectedPackage, onPackageChange }) {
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
      'Kedarnath and Gangotri Yatra Enquiry',
      '',
      'Name: ' + data.get('name'),
      'Mobile: ' + data.get('phone'),
      'Package: ' + data.get('package'),
      'Travel Date: ' + data.get('date'),
      'Travellers: ' + data.get('travellers'),
      'Starting Location: ' + data.get('location'),
      'Additional Requirements: ' + (data.get('requirements') || 'Not specified'),
    ].join('\n');
    window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
  }

  return (
    <div className={isOpen ? 'booking-popup is-open' : 'booking-popup'} id="bookingPopup" aria-hidden={isOpen ? 'false' : 'true'}>
      <div className="booking-popup-overlay" data-popup-close="" onClick={onClose}></div>
      <div className="booking-popup-box" role="dialog" aria-modal="true" aria-labelledby="bookingPopupTitle">
        <button type="button" className="booking-popup-close" aria-label="Close booking form" data-popup-close="" onClick={onClose}>
          ×
        </button>
        <div className="booking-popup-content">
          <span className="booking-popup-kicker">START YOUR JOURNEY</span>
          <h2 className="booking-popup-title" id="bookingPopupTitle">{title}</h2>
          <p className="booking-popup-subtitle">Share your details and preferred travel plan.</p>
          <form id="bookingPopupForm" onSubmit={handleSubmit}>
            <div className="booking-form-grid">
              <div className="booking-field">
                <label htmlFor="bpName">Full Name *</label>
                {" "}
                <input type="text" id="bpName" ref={nameRef} name="name" placeholder="Enter your full name" autoComplete="name" required />
              </div>
              <div className="booking-field">
                <label htmlFor="bpPhone">Mobile Number *</label>
                {" "}
                <input type="tel" id="bpPhone" name="phone" placeholder="10-digit mobile number" inputMode="numeric" pattern={"[0-9]{10}"} maxLength="10" autoComplete="tel" required />
              </div>
              <div className="booking-field">
                <label htmlFor="bpPackage">Select Package *</label>
                <select id="bpPackage" name="package" required value={selectedPackage} onChange={(e) => onPackageChange(e.target.value)}>
                  <option value="">Choose your package</option>
                  {PACKAGE_OPTIONS.map((o) => <option key={o.value}>{o.label}</option>)}
                </select>
              </div>
              <div className="booking-field">
                <label htmlFor="bpDate">Travel Date *</label>
                {" "}
                <input type="date" id="bpDate" name="date" required min={todayISO()} />
              </div>
              <div className="booking-field">
                <label htmlFor="bpTravellers">Number of Travellers *</label>
                <select id="bpTravellers" name="travellers" required>
                  <option value="">Select travellers</option>
                  <option>1 Traveller</option>
                  <option>2 Travellers</option>
                  <option>3 Travellers</option>
                  <option>4 Travellers</option>
                  <option>5 Travellers</option>
                  <option>6–10 Travellers</option>
                  <option>More than 10 Travellers</option>
                </select>
              </div>
              <div className="booking-field">
                <label htmlFor="bpLocation">Starting Location *</label>
                {" "}
                <input type="text" id="bpLocation" name="location" placeholder="e.g. Haridwar, Delhi" required />
              </div>
              <div className="booking-field booking-field-full">
                <label htmlFor="bpRequirements">Additional Requirements</label>
                {" "}
                <textarea id="bpRequirements" name="requirements" rows="3" placeholder="Hotel, transport or helicopter requirements"></textarea>
              </div>
            </div>
            <button type="submit" className="booking-submit-btn">Submit Enquiry on WhatsApp</button>
            <p className="booking-privacy-note">
              Your details will be included in your WhatsApp enquiry message.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
