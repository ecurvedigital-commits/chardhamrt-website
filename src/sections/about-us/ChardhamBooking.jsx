// @manual — hand-converted (behaviour of the original booking popup <script>)
import { useRef, useState } from 'react';
import { useFocusOnOpen } from '../../hooks/useModal.js';
import { todayISO } from '../../utils/date.js';

export const PACKAGE_OPTIONS = [
  'Kedarnath Dham', 'Badrinath Dham', 'Do Dham Yatra', 'Char Dham Yatra', 'Yamunotri Dham',
  'Gangotri Dham', 'Family Yatra', 'Helicopter Yatra', 'Custom Tour',
].map((name) => ({ value: name, label: name }));

const TRAVELLER_OPTIONS = [
  { value: '1', label: '1 Traveller' },
  { value: '2', label: '2 Travellers' },
  { value: '3-5', label: '3–5 Travellers' },
  { value: '6-10', label: '6–10 Travellers' },
  { value: '11+', label: '11+ Travellers' },
];

// Replace with the real WhatsApp Business number (country code + number, digits only).
const WHATSAPP_NUMBER = '91XXXXXXXXXX';

/*
 * "Book Your Chardham Yatra" popup. The form opens a pre-filled WhatsApp message.
 * Controlled by the page: isOpen, onClose, selectedPackage / onPackageChange.
 */
export default function ChardhamBooking({ isOpen, onClose, selectedPackage, onPackageChange }) {
  const nameRef = useRef(null);
  const [mobile, setMobile] = useState('');
  useFocusOnOpen(nameRef, isOpen, 100);

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const message = [
      'New ChardhamRT Booking Enquiry',
      '',
      'Name: ' + data.get('name'),
      'Mobile: ' + data.get('mobile'),
      'Package: ' + data.get('package'),
      'Travel Date: ' + data.get('date'),
      'Travellers: ' + data.get('travellers'),
      'Starting Location: ' + data.get('location'),
      'Additional Requirements: ' + (data.get('requirements') || 'Not specified'),
    ].join('\n');
    if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
      alert('Please replace 91XXXXXXXXXX in the JavaScript with your actual WhatsApp Business number.');
      return;
    }
    window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message), '_blank', 'noopener');
  }

  return (
    <div id="chardhamBooking">
      <div
        className={isOpen ? 'cb-overlay cb-active' : 'cb-overlay'}
        id="cbOverlay"
        aria-hidden={isOpen ? 'false' : 'true'}
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <section className="cb-modal" role="dialog" aria-modal="true" aria-labelledby="cbTitle">
          <button type="button" className="cb-close" id="cbClose" aria-label="Close popup" onClick={onClose}> × </button>{' '}
          <span className="cb-eyebrow">Start Your Journey</span>
          <h2 className="cb-title" id="cbTitle">Book Your Chardham Yatra</h2>
          <p className="cb-subtitle">Share your details and preferred travel plan.</p>
          <form className="cb-form" id="cbForm" onSubmit={handleSubmit}>
            <div className="cb-field">
              <label htmlFor="cbName">Full Name *</label>{' '}
              <input id="cbName" ref={nameRef} name="name" type="text" placeholder="Enter your full name" autoComplete="name" required />
            </div>
            <div className="cb-field">
              <label htmlFor="cbMobile">Mobile Number *</label>{' '}
              <input
                id="cbMobile"
                name="mobile"
                type="tel"
                placeholder="10-digit mobile number"
                inputMode="numeric"
                autoComplete="tel"
                pattern="[6-9][0-9]{9}"
                maxLength="10"
                required
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
              />
            </div>
            <div className="cb-field">
              <label htmlFor="cbPackage">Select Package *</label>
              <select id="cbPackage" name="package" required value={selectedPackage} onChange={(e) => onPackageChange(e.target.value)}>
                <option value="">Select a package</option>
                {PACKAGE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
            <div className="cb-field">
              <label htmlFor="cbDate">Travel Date *</label>{' '}
              <input id="cbDate" name="date" type="date" required min={todayISO()} />
            </div>
            <div className="cb-field">
              <label htmlFor="cbTravellers">Number of Travellers *</label>
              <select id="cbTravellers" name="travellers" required>
                <option value="">Select travellers</option>
                {TRAVELLER_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
            <div className="cb-field">
              <label htmlFor="cbLocation">Starting Location *</label>{' '}
              <input id="cbLocation" name="location" type="text" placeholder="e.g. Haridwar, Delhi" required />
            </div>
            <div className="cb-field cb-full">
              <label htmlFor="cbRequirements">Additional Requirements</label>{' '}
              <textarea id="cbRequirements" name="requirements" placeholder="Hotel, transport or helicopter requirements"></textarea>
            </div>
            <button type="submit" className="cb-submit"> Submit Enquiry </button>
            <p className="cb-note">Your details will be used to prepare your travel enquiry.</p>
          </form>
        </section>
      </div>
    </div>
  );
}
