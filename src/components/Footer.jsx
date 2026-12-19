import { Fragment } from 'react';
import NavAnchor from './NavAnchor.jsx';
import { isRealCmsMedia, resolveCmsMedia, useCmsHome } from '../cms/useCmsHome.js';

/* The devotional line in the red footer banner differed from page to page. */
export const MANTRAS = {
  badrinath: 'ॐ नमो भगवते वासुदेवाय॥ जय बद्री विशाल, जय लक्ष्मी नारायण॥',
  chardham:
    'जय माँ गंगा, जय माँ यमुना। चारधाम की पावन धरती, हर ले जीवन के सब दुःख। मन में श्रद्धा, हृदय में विश्वास, प्रभु के चरणों में हो हमारा निवास॥',
  ganga: 'ॐ श्री गंगायै नमः॥ हर हर गंगे, जय माँ गंगा॥',
  yamuna: 'ॐ यमुनायै नमः॥ जय माँ यमुना, जय यमुना मैया॥',
};

const FOUR_DHAMS = [
  { number: '01', name: 'Kedarnath', note: "Lord Shiva's Abode", to: '/kedernath.html' },
  { number: '02', name: 'Badrinath', note: 'Temple of Lord Vishnu', to: '/badrinath.html' },
  { number: '03', name: 'Gangotri', note: 'Origin of River Ganga', to: '/gangotri.html' },
  { number: '04', name: 'Yamunotri', note: 'Source of River Yamuna', to: '/yamunotri.html' },
];

/* These had no link target in the original site. */
const SERVICES = [
  'Char Dham Yatra',
  'Do Dham Yatra',
  'Helicopter Yatra',
  'Kedarnath Helicopter',
  'Badrinath Yatra',
  'Family Yatra Packages',
  'Hotel & Accommodation',
  'Taxi & Transportation',
];

/*
 * Site footer.
 * mantra       — key of MANTRAS shown in the red banner
 * familyLabel  — label of the "Family Yatra" useful link (the home page used "Family")
 */
export default function Footer({ mantra = 'badrinath', familyLabel = 'Family Yatra' }) {
  const cms = useCmsHome();
  const settings = cms?.siteSettings;
  const footer = cms?.sacredFooter;

  const phone = settings?.phone || '+917500311774';
  const email = settings?.email || 'raghuvanshitravels27@gmail.com';
  const address = settings?.officeAddress || 'Haridwar, Uttarakhand';
  const aboutText =
    settings?.footerText ||
    'Your spiritual journey deserves careful planning. Explore Kedarnath, Badrinath, Gangotri and Yamunotri with comfortable travel and dedicated pilgrimage assistance.';
  const logoSrc = isRealCmsMedia(settings?.logo) ? resolveCmsMedia(settings.logo) : '/images/LOGO - 2.png';
  const mantraText = footer?.hindiShloka || MANTRAS[mantra];

  const dhams =
    Array.isArray(footer?.dhams) && footer.dhams.length > 0
      ? footer.dhams.map((d, idx) => ({
          number: String(idx + 1).padStart(2, '0'),
          name: d.name,
          note: d.tagline || '',
          to: d.link?.startsWith('/') ? d.link : `/${d.link || ''}`,
        }))
      : FOUR_DHAMS;

  const services =
    Array.isArray(footer?.services) && footer.services.length > 0
      ? footer.services.map((s) => s.label)
      : SERVICES;

  const usefulLinks =
    Array.isArray(footer?.usefulLinks) && footer.usefulLinks.length > 0
      ? footer.usefulLinks.map((u) => ({
          label: u.label,
          to: u.link?.startsWith('/') ? u.link : `/${u.link || ''}`,
        }))
      : [
          { label: 'Home', to: '/' },
          { label: 'About Us', to: '/about_us.html' },
          { label: 'Char Dham Packages', to: '/complete_chardham.html' },
          { label: 'Do Dham', to: '/keder_badri.html' },
          { label: familyLabel, href: 'family_yatra.html' },
          { label: 'Privacy Policy', to: '/privacy_policy.html' },
          { label: 'Contact Us', to: '/contact_us.html' },
        ];

  return (
    <footer className="cd-footer">
      {/* RED FOOTER HEADER */}
      <div className="cd-footer-hero">
        <div className="cd-footer-hero-inner">
          <div className="cd-footer-hero-brand">
            <span className="cd-footer-hero-om">ॐ</span>
            <div><span className="cd-footer-eyebrow"> THE SACRED JOURNEY </span><h2>Char Dham Yatra</h2></div>
          </div>
          <p className="cd-footer-hero-text">{mantraText}</p>
        </div>
      </div>

      {/* MAIN FOOTER */}
      <div className="cd-footer-main">
        <div className="cd-footer-container">
          <div className="cd-footer-grid">
            {/* BRAND + CONTACT
                (the original nested one link inside another; browsers split them
                 into the two sibling links below, which is what is rendered here) */}
            <div className="cd-footer-brand">
              <a href="#" className="cd-footer-logo"> </a>
              <a href="#" className="logo"> <img src={logoSrc} alt="Char Dham Yatra Logo" /> </a>
              <div><strong> CHAR DHAM </strong> <small> YATRA </small></div>
              <p className="cd-footer-about">{aboutText}</p>
              <div className="cd-footer-contact">
                <div className="cd-contact">
                  <div className="cd-contact-icon"><i className="fa-solid fa-phone"></i></div>
                  <div><small> Call For Assistance </small> <a href={`tel:${phone}`}> {phone} </a></div>
                </div>
                <div className="cd-contact">
                  <div className="cd-contact-icon"><i className="fa-solid fa-envelope"></i></div>
                  <div>
                    <small> Email Us </small>{' '}
                    <a href={`mailto:${email}`}> {email} </a>
                  </div>
                </div>
                <div className="cd-contact">
                  <div className="cd-contact-icon"><i className="fa-solid fa-location-dot"></i></div>
                  <div><small> Visit Our Office </small> <span> {address} </span></div>
                </div>
              </div>
            </div>

            {/* FOUR DHAMS */}
            <div className="cd-footer-column">
              <span className="cd-footer-label"> SACRED DESTINATIONS </span>
              <h3>The Four Dhams</h3>
              <div className="cd-footer-line"></div>
              {dhams.map((dham, i) => (
                <Fragment key={dham.name}>
                  {i > 0 && ' '}
                  <NavAnchor to={dham.to} className="cd-dham">
                    {' '}<span className="cd-dham-number"> {dham.number} </span>{' '}
                    <span> <strong> {dham.name} </strong> <small> {dham.note} </small> </span>{' '}
                    <span className="cd-dham-arrow"> → </span>{' '}
                  </NavAnchor>
                </Fragment>
              ))}
            </div>

            {/* PILGRIMAGE SERVICES */}
            <div className="cd-footer-column">
              <span className="cd-footer-label"> PILGRIMAGE SERVICES </span>
              <h3>Plan Your Journey</h3>
              <div className="cd-footer-line"></div>
              <ul>
                {services.map((service) => (
                  <li key={service}><a> {service} </a></li>
                ))}
              </ul>
            </div>

            {/* USEFUL LINKS */}
            <div className="cd-footer-column">
              <span className="cd-footer-label"> EXPLORE </span>
              <h3>Useful Links</h3>
              <div className="cd-footer-line"></div>
              <ul>
                {usefulLinks.map((link) => (
                  <li key={link.label}><NavAnchor to={link.to} href={link.href}> {link.label} </NavAnchor></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="cd-footer-bottom">
        <div className="cd-footer-bottom-inner">
          <p>© 2026 Raghuvanshi Travels. All Rights Reserved.</p>
          <div className="cd-footer-legal">
            <a> Privacy Policy </a> <span>•</span> <a> Terms &amp; Conditions </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
