/* Converted from <div class="floating-contact"> — used by: index.html */
export default function FloatingContact() {
  return (
    <div className="floating-contact">
      {/* Call Button */}
      <a href="tel:+917500311774" className="float-btn call-float" aria-label="Call Us">
        {" "}
        <i className="fa-solid fa-phone"></i>
        {" "}
        <span>Call Now</span>
        {" "}
      </a>
      {" "}
      {/* WhatsApp Button */}
      <a href="https://wa.me/917500311774?text=Hello%2C%20I%20want%20to%20know%20about%20your%20tour%20packages." className="float-btn whatsapp-float" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        {" "}
        <i className="fa-brands fa-whatsapp"></i>
        {" "}
        <span>WhatsApp</span>
        {" "}
      </a>
    </div>
  );
}
