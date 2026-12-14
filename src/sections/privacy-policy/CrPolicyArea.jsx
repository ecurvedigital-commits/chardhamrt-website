import { Link } from 'react-router-dom';

// @manual — hand-converted (table of contents behaviour of the original page <script>)

/* Smoothly scrolls to a policy section and updates the URL hash without jumping. */
function goToSection(event, id) {
  const target = document.getElementById(id);
  if (!target) return;
  event.preventDefault();
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  window.history.replaceState(window.history.state, '', '#' + id);
}

/* Converted from <section class="cr-policy-area"> — used by: privacy_policy.html */
export default function CrPolicyArea({ currentId }) {
  // props for a table-of-contents link: highlighted while its section is on screen
  const tocLink = (id) => ({
    className: id === currentId ? 'cr-current' : undefined,
    'aria-current': id === currentId ? 'location' : undefined,
    onClick: (e) => goToSection(e, id),
  });

  return (
    <section className="cr-policy-area">
      <div className="cr-container">
        <div className="cr-layout">
          {/* Sticky contents */}
          <aside className="cr-sidebar">
            <div className="cr-sidebar-top"><h2>Policy Contents</h2><span>12 SECTIONS</span></div>
            <nav className="cr-toc" id="crPrivacyToc" aria-label="Privacy policy sections">
              <a href="#crp-1" {...tocLink('crp-1')}><span>01</span> Introduction</a>
              {" "}
              <a href="#crp-2" {...tocLink('crp-2')}><span>02</span> Information We Collect</a>
              {" "}
              <a href="#crp-3" {...tocLink('crp-3')}><span>03</span> How We Use Information</a>
              {" "}
              <a href="#crp-4" {...tocLink('crp-4')}><span>04</span> Sharing Information</a>
              {" "}
              <a href="#crp-5" {...tocLink('crp-5')}><span>05</span> {"Cookies & Analytics"}</a>
              {" "}
              <a href="#crp-6" {...tocLink('crp-6')}><span>06</span> Data Security</a>
              {" "}
              <a href="#crp-7" {...tocLink('crp-7')}><span>07</span> Data Retention</a>
              {" "}
              <a href="#crp-8" {...tocLink('crp-8')}><span>08</span> {"Your Choices & Rights"}</a>
              {" "}
              <a href="#crp-9" {...tocLink('crp-9')}><span>09</span> Third-Party Services</a>
              {" "}
              <a href="#crp-10" {...tocLink('crp-10')}><span>10</span> Children's Privacy</a>
              {" "}
              <a href="#crp-11" {...tocLink('crp-11')}><span>11</span> Policy Updates</a>
              {" "}
              <a href="#crp-12" {...tocLink('crp-12')}><span>12</span> Contact Us</a>
            </nav>
            <div className="cr-sidebar-bottom">
              Use this guide to navigate the main sections of our Privacy Policy.
            </div>
          </aside>
          {/* Main text */}
          <div className="cr-content">
            <div className="cr-updated">
              <span>Privacy Policy · ChardhamRT</span>
              {" "}
              <span>Last updated: 12 October 2026</span>
            </div>
            <div className="cr-callout">
              <strong>Before you continue</strong>
              <p>
                This policy is a general explanation of how information may be handled through the website. Actual practices depend on the forms, services and technology enabled on the live website.
              </p>
            </div>
            {/* SECTION 1 */}
            <section className="cr-section" id="crp-1">
              <div className="cr-section-head">
                <div className="cr-section-icon">⌂</div>
                <div><span className="cr-section-number">SECTION 01</span><h2>Introduction</h2></div>
              </div>
              <div className="cr-section-body">
                <p>
                  Welcome to ChardhamRT. This Privacy Policy explains how information may be collected, used, stored and shared when you visit our website or enquire about Char Dham Yatra, Do Dham Yatra and related travel services.
                </p>
                <p>
                  By using our website, you acknowledge that you have had an opportunity to read this policy. Where consent is legally required for a specific activity, that consent will be handled as required by applicable law.
                </p>
              </div>
            </section>
            {/* SECTION 2 */}
            <section className="cr-section" id="crp-2">
              <div className="cr-section-head">
                <div className="cr-section-icon">▤</div>
                <div>
                  <span className="cr-section-number">SECTION 02</span>
                  <h2>Information We Collect</h2>
                </div>
              </div>
              <div className="cr-section-body">
                <p>
                  The information involved depends on how you use the website and which services you request. It may include:
                </p>
                <ul>
                  <li>
                    <strong>Contact details:</strong>
                    {" "}
                    Your name, mobile number, email address and other details you choose to submit.
                  </li>
                  <li>
                    <strong>Travel preferences:</strong>
                    {" "}
                    Destination, package, travel dates, starting location, traveller count and requirements entered into an enquiry form.
                  </li>
                  <li>
                    <strong>Communications:</strong>
                    {" "}
                    Messages or details shared through email, telephone, WhatsApp or other communication channels.
                  </li>
                  <li>
                    <strong>Technical information:</strong>
                    {" "}
                    Depending on website configuration, browser type, device information, pages visited and diagnostic data.
                  </li>
                </ul>
                <p>
                  Please only submit information relevant to your enquiry. Avoid sending sensitive personal information unless it is necessary and there is an appropriate reason.
                </p>
              </div>
            </section>
            {/* SECTION 3 */}
            <section className="cr-section" id="crp-3">
              <div className="cr-section-head">
                <div className="cr-section-icon">◎</div>
                <div>
                  <span className="cr-section-number">SECTION 03</span>
                  <h2>How We Use Information</h2>
                </div>
              </div>
              <div className="cr-section-body">
                <p>Information provided through the website may be used for purposes such as:</p>
                <ul>
                  <li>Responding to travel enquiries and questions.</li>
                  <li>Preparing requested itineraries or quotations.</li>
                  <li>Discussing travel dates and package preferences.</li>
                  <li>Providing support for requested arrangements.</li>
                  <li>Maintaining and improving website functionality.</li>
                  <li>Protecting the website from misuse and security threats.</li>
                  <li>Complying with applicable legal requirements.</li>
                </ul>
                <p>
                  We should only describe activities as current practices when they accurately reflect the services and tools in use.
                </p>
              </div>
            </section>
            {/* SECTION 4 */}
            <section className="cr-section" id="crp-4">
              <div className="cr-section-head">
                <div className="cr-section-icon">⇄</div>
                <div><span className="cr-section-number">SECTION 04</span><h2>Sharing Information</h2></div>
              </div>
              <div className="cr-section-body">
                <p>
                  We do not intend to sell your personal information. Information may be shared when necessary for a requested service, website operation or legal obligation.
                </p>
                <ul>
                  <li>
                    <strong>Technical providers:</strong>
                    {" "}
                    Hosting, website maintenance and communication providers, where used.
                  </li>
                  <li>
                    <strong>Travel providers:</strong>
                    {" "}
                    Relevant partners where sharing is necessary for an arrangement you request.
                  </li>
                  <li>
                    <strong>Legal requirements:</strong>
                    {" "}
                    Disclosure where required by applicable law or a valid legal process.
                  </li>
                </ul>
                <p>Information shared should be limited to what is relevant for the purpose.</p>
              </div>
            </section>
            {/* SECTION 5 */}
            <section className="cr-section" id="crp-5">
              <div className="cr-section-head">
                <div className="cr-section-icon">◉</div>
                <div>
                  <span className="cr-section-number">SECTION 05</span>
                  <h2>{"Cookies & Analytics"}</h2>
                </div>
              </div>
              <div className="cr-section-body">
                <p>
                  Cookies and similar technologies may help websites remember preferences, maintain functionality and understand website usage.
                </p>
                <p>
                  Whether ChardhamRT uses analytics tools, advertising pixels or non-essential cookies depends on the technologies installed on the live website. These tools should be disclosed accurately, with consent obtained where required.
                </p>
                <p>
                  Browser settings can restrict some cookies. Blocking cookies may affect certain website features, and browser settings may not disable every form of tracking.
                </p>
              </div>
            </section>
            {/* SECTION 6 */}
            <section className="cr-section" id="crp-6">
              <div className="cr-section-head">
                <div className="cr-section-icon">◇</div>
                <div><span className="cr-section-number">SECTION 06</span><h2>Data Security</h2></div>
              </div>
              <div className="cr-section-body">
                <p>
                  Reasonable technical and organisational measures should be used to protect personal information from unauthorised access, disclosure, alteration or loss.
                </p>
                <p>
                  No online transmission or storage system can be guaranteed completely secure. Access to personal information should be limited to authorised individuals who need it for legitimate purposes.
                </p>
              </div>
            </section>
            {/* SECTION 7 */}
            <section className="cr-section" id="crp-7">
              <div className="cr-section-head">
                <div className="cr-section-icon">◷</div>
                <div><span className="cr-section-number">SECTION 07</span><h2>Data Retention</h2></div>
              </div>
              <div className="cr-section-body">
                <p>
                  Information should be retained only for as long as reasonably necessary for the purpose for which it was collected, including responding to enquiries, managing requested arrangements, resolving disputes and meeting legal obligations.
                </p>
                <p>Retention periods depend on the type of information and applicable legal requirements.</p>
              </div>
            </section>
            {/* SECTION 8 */}
            <section className="cr-section" id="crp-8">
              <div className="cr-section-head">
                <div className="cr-section-icon">✓</div>
                <div>
                  <span className="cr-section-number">SECTION 08</span>
                  <h2>{"Your Choices & Rights"}</h2>
                </div>
              </div>
              <div className="cr-section-body">
                <p>
                  Depending on applicable law and the circumstances, you may be entitled to request access to, correction of or deletion of personal information, or raise an objection to certain processing.
                </p>
                <p>
                  You may contact us with questions about information you have submitted. We may need to verify your identity before responding to a request. Some records may need to be retained where legally required.
                </p>
              </div>
            </section>
            {/* SECTION 9 */}
            <section className="cr-section" id="crp-9">
              <div className="cr-section-head">
                <div className="cr-section-icon">↗</div>
                <div><span className="cr-section-number">SECTION 09</span><h2>Third-Party Services</h2></div>
              </div>
              <div className="cr-section-body">
                <p>
                  Our website may link to third-party websites or services, including external communication platforms. Those services operate under their own terms and privacy policies.
                </p>
                <p>
                  We do not control the privacy practices of independent third parties. Please review their policies before sharing information with them directly.
                </p>
              </div>
            </section>
            {/* SECTION 10 */}
            <section className="cr-section" id="crp-10">
              <div className="cr-section-head">
                <div className="cr-section-icon">♡</div>
                <div><span className="cr-section-number">SECTION 10</span><h2>Children's Privacy</h2></div>
              </div>
              <div className="cr-section-body">
                <p>
                  If a parent or legal guardian believes that a child has submitted personal information inappropriately, they may contact us to discuss the matter.
                </p>
                <p>
                  Information concerning children will be handled in accordance with applicable legal requirements.
                </p>
              </div>
            </section>
            {/* SECTION 11 */}
            <section className="cr-section" id="crp-11">
              <div className="cr-section-head">
                <div className="cr-section-icon">↻</div>
                <div>
                  <span className="cr-section-number">SECTION 11</span>
                  <h2>Changes to This Policy</h2>
                </div>
              </div>
              <div className="cr-section-body">
                <p>
                  This Privacy Policy may be revised when our website, services, information practices or legal requirements change. The latest version should be published on this page with the correct revision date.
                </p>
                <p>We encourage visitors to review the policy periodically.</p>
              </div>
            </section>
            {/* SECTION 12 */}
            <section className="cr-section" id="crp-12">
              <div className="cr-section-head">
                <div className="cr-section-icon">✉</div>
                <div><span className="cr-section-number">SECTION 12</span><h2>Contact Us</h2></div>
              </div>
              <div className="cr-section-body">
                <p>
                  If you have questions about this policy or wish to raise a privacy-related request, please contact ChardhamRT using the verified contact details published on the website.
                </p>
                <p>
                  Add your official business email and any other appropriate privacy contact details before publishing this page.
                </p>
              </div>
            </section>
            {/* CONTACT CTA */}
            <div className="cr-contact">
              <span className="cr-eyebrow">We're Here to Help</span>
              <h2>Questions About Your Privacy?</h2>
              <p>
                If you have a question about information you submitted through our website, please get in touch with our team.
              </p>
              <p>Website: <a href="/">ChardhamRT</a></p>
              <p>Email: <strong>Add your official business email</strong></p>
              <Link to="/contact_us.html" className="cr-btn"> Contact Our Team <span>→</span> </Link>
            </div>
            <div className="cr-legal-note">
              <strong>Important:</strong>
              {" "}
              This is a general website policy template, not legal advice. Before publishing, verify the actual business identity, contact details, data collection, storage, cookies, analytics, advertising tools and third-party services used by ChardhamRT. Update this policy to reflect your actual practices and applicable Indian privacy law.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
