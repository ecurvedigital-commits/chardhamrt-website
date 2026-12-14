// @manual — hand-converted (behaviour of the original booking popup <script>)
import { useEffect, useRef, useState } from 'react';
import { todayISO } from '../../utils/date.js';

export const PACKAGE_OPTIONS = [
  'Kedarnath & Badrinath Do Dham', 'Complete Char Dham Yatra', 'Kedarnath Helicopter Yatra',
  'Customised Char Dham Yatra', 'Travel Dates Enquiry', 'Yamunotri Dham', 'Gangotri Dham',
  'Kedarnath Dham', 'Badrinath Dham',
].map((name) => ({ value: name, label: name }));
export const DEFAULT_PACKAGE = 'Customised Char Dham Yatra';

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // older browsers: copy through a hidden textarea
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.select();
    const copied = document.execCommand('copy');
    textArea.remove();
    return copied;
  }
}

/*
 * "Book Your Char Dham Yatra" popup. The form is not sent anywhere: after validation
 * it offers a "Copy Enquiry Details" button (as the original page did).
 */
export default function CdBookingModal({ isOpen, onClose, selectedPackage, onPackageChange }) {
  const closeRef = useRef(null);
  const [status, setStatus] = useState('');
  const [summary, setSummary] = useState(null); // enquiry text once the form validated
  const [copyLabel, setCopyLabel] = useState('Copy Enquiry Details');

  // each opening clears the status line and focuses the close button
  useEffect(() => {
    if (!isOpen) return;
    setStatus('');
    closeRef.current.focus();
  }, [isOpen]);

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    setSummary([
      'Char Dham Yatra Enquiry',
      'Name: ' + data.get('name'),
      'Phone: ' + data.get('phone'),
      'Package: ' + data.get('package'),
      'Travel date: ' + data.get('date'),
      'Travellers: ' + data.get('guests'),
      'Starting location: ' + data.get('start'),
      'Requirements: ' + (data.get('message') || 'None'),
    ].join('\n'));
    setCopyLabel('Copy Enquiry Details');
    setStatus('Form validated. Your details have not been sent yet. Use Copy Enquiry Details below.');
  }

  return (
    <div
      className={isOpen ? 'cd-booking-modal is-open' : 'cd-booking-modal'}
      id="cdBookingModal"
      aria-hidden={isOpen ? 'false' : 'true'}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="cd-booking-box" role="dialog" aria-modal="true" aria-labelledby="cdPopupTitle">
        <button type="button" className="cd-booking-close" aria-label="Close booking form" ref={closeRef} onClick={onClose}>×</button>
        <div className="cd-booking-header">
          <span className="cd-eyebrow">START YOUR JOURNEY</span>
          <h2 id="cdPopupTitle">Book Your Char Dham Yatra</h2>
          <p>Share your details and preferred travel plan.</p>
        </div>
        <form id="cdPopupForm" onSubmit={handleSubmit}>
          <div className="cd-popup-grid">
            <div className="cd-popup-field">
              <label htmlFor="cdPopupName">Full Name *</label>
              <input id="cdPopupName" name="name" type="text" placeholder="Enter your full name" autoComplete="name" required />
            </div>
            <div className="cd-popup-field">
              <label htmlFor="cdPopupPhone">Mobile Number *</label>
              <input id="cdPopupPhone" name="phone" type="tel" placeholder="10-digit mobile number" autoComplete="tel" pattern={"[0-9+() -]{10,18}"} required />
            </div>
            <div className="cd-popup-field">
              <label htmlFor="cdPopupPackage">Select Package *</label>
              <select id="cdPopupPackage" name="package" required value={selectedPackage} onChange={(e) => onPackageChange(e.target.value)}>
                <option value="">Choose a package</option>
                {PACKAGE_OPTIONS.map((o) => <option key={o.value}>{o.label}</option>)}
              </select>
            </div>
            <div className="cd-popup-field">
              <label htmlFor="cdPopupDate">Travel Date *</label>
              <input id="cdPopupDate" name="date" type="date" required min={todayISO()} />
            </div>
            <div className="cd-popup-field">
              <label htmlFor="cdPopupGuests">Number of Travellers *</label>
              <select id="cdPopupGuests" name="guests" required>
                <option value="">Select travellers</option>
                <option>1</option>
                <option>2</option>
                <option>3</option>
                <option>4</option>
                <option>5</option>
                <option>6</option>
                <option>7</option>
                <option>8+</option>
              </select>
            </div>
            <div className="cd-popup-field">
              <label htmlFor="cdPopupStart">Starting Location *</label>
              <input id="cdPopupStart" name="start" type="text" placeholder="e.g. Haridwar, Delhi" required />
            </div>
            <div className="cd-popup-field cd-popup-full">
              <label htmlFor="cdPopupMessage">Additional Requirements</label>
              <textarea id="cdPopupMessage" name="message" placeholder="Tell us about hotel, transport or helicopter requirements"></textarea>
            </div>
          </div>
          <button type="submit" className="cd-btn cd-btn-primary cd-popup-submit">Submit Enquiry</button>
          <p className="cd-popup-note">
            Your details are used to prepare your travel enquiry. Connect a backend or WhatsApp to deliver submissions.
          </p>
          <p className="cd-form-status" id="cdPopupStatus" role="status" aria-live="polite">{status}</p>
          {summary !== null && (
            <button
              type="button"
              className="cd-btn cd-btn-outline cd-copy-enquiry"
              style={{ width: '100%', marginTop: '10px' }}
              onClick={async () => setCopyLabel((await copyText(summary)) ? 'Copied Successfully' : 'Please copy details manually')}
            >
              {copyLabel}
            </button>
          )}
        </form>
      </div>
    </div>
  );
}
