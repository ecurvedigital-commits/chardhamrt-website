// @manual — hand-converted (behaviour of the original booking popup <script>)
import { useRef } from 'react';
import { useFocusOnOpen } from '../../hooks/useModal.js';

// (the original pages offered these Kedarnath options on both the Gangotri and Yamunotri pages)
export const PACKAGE_OPTIONS = ['Kedarnath Dham', 'Kedarnath Trek Package', 'Kedarnath Comfort Package', 'Kedarnath Helicopter Yatra']
  .map((name) => ({ value: name, label: name }));
export const DEFAULT_PACKAGE = 'Kedarnath Dham';

/*
 * Booking popup of the Gangotri and Yamunotri pages (demo form: it only validates).
 * Controlled by the page: isOpen, onClose, selectedPackage / onPackageChange, status / onStatus.
 */
export default function BookingModal({ isOpen, onClose, selectedPackage, onPackageChange, status, onStatus }) {
  const nameRef = useRef(null);
  useFocusOnOpen(nameRef, isOpen, 80);

  function handleSubmit(event) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    onStatus({ text: 'Your details are valid. Connect this form to your email, CRM or backend to receive the enquiry.', show: true });
  }

  return (
    <div
      className={isOpen ? 'booking-modal is-open' : 'booking-modal'}
      id="bookingModal"
      aria-hidden={isOpen ? 'false' : 'true'}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="booking-dialog" role="dialog" aria-modal="true" aria-labelledby="bookingTitle">
        <button type="button" className="modal-close" id="closeBooking" aria-label="Close form" onClick={onClose}>×</button>
        <p className="modal-kicker">START YOUR JOURNEY</p>
        <h2 id="bookingTitle">Book Your Kedarnath Yatra</h2>
        <p className="modal-intro">Share your details and preferred travel plan.</p>
        <form className="booking-form" id="bookingForm" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="fullName">Full Name *</label>
            <input id="fullName" ref={nameRef} name="fullName" type="text" placeholder="Enter your full name" required />
          </div>
          <div className="form-field">
            <label htmlFor="mobile">Mobile Number *</label>
            <input id="mobile" name="mobile" type="tel" inputMode="numeric" pattern={"[0-9]{10}"} maxLength="10" placeholder="10-digit mobile number" required />
          </div>
          <div className="form-field">
            <label htmlFor="package">Select Package *</label>
            <select id="package" name="package" required value={selectedPackage} onChange={(e) => onPackageChange(e.target.value)}>
              <option value="">Choose package</option>
              {PACKAGE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
          <div className="form-field">
            <label htmlFor="travelDate">Travel Date *</label>
            <input id="travelDate" name="travelDate" type="date" required />
          </div>
          <div className="form-field">
            <label htmlFor="travellers">Number of Travellers *</label>
            <select id="travellers" name="travellers" required>
              <option value="">Select travellers</option>
              <option>1 Traveller</option>
              <option>2 Travellers</option>
              <option>3 Travellers</option>
              <option>4 Travellers</option>
              <option>5 Travellers</option>
              <option>6+ Travellers</option>
            </select>
          </div>
          <div className="form-field">
            <label htmlFor="startingLocation">Starting Location *</label>
            <input id="startingLocation" name="startingLocation" type="text" placeholder="e.g. Haridwar, Delhi" required />
          </div>
          <div className="form-field full">
            <label htmlFor="requirements">Additional Requirements</label>
            <textarea id="requirements" name="requirements" placeholder="Hotel, transport or helicopter requirements"></textarea>
          </div>
          <div className={status.show ? 'form-status show' : 'form-status'} id="formStatus" role="status">{status.text}</div>
          <button className="submit-btn" type="submit">Submit Enquiry</button>
        </form>
      </div>
    </div>
  );
}
