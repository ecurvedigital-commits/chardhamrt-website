import { useCmsHome } from '../../cms/useCmsHome.js';

/* Converted from <div class="floating-contact"> — synced with CMS Site Settings */
export default function FloatingContact() {
  const cms = useCmsHome();
  const settings = cms?.siteSettings;
  const phone = settings?.phone || '+917500311774';
  const waNumber = (settings?.whatsappNumber || phone).replace(/[^\d]/g, '');
  const waMsg = encodeURIComponent(
    settings?.whatsappDefaultMessage || 'Hello, I want to know about your tour packages.'
  );

  return (
    <div className="floating-contact">
      {/* Call Button */}
      <a href={`tel:${phone}`} className="float-btn call-float" aria-label="Call Us">
        {' '}
        <i className="fa-solid fa-phone"></i> <span>Call Now</span>{' '}
      </a>{' '}
      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${waNumber}?text=${waMsg}`}
        className="float-btn whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        {' '}
        <i className="fa-brands fa-whatsapp"></i> <span>WhatsApp</span>{' '}
      </a>
    </div>
  );
}
