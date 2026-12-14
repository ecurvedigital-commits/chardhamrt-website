/* Converted from <section class="yatra-rules"> — used by: ayodhya.html, kedernath.html, test.html, varanshi.html */
export default function YatraRules() {
  return (
    <section className="yatra-rules">
      <div className="rules-container">
        <div className="rules-heading">
          <span>IMPORTANT INFORMATION</span>
          <h2>{"Package Includes & Excludes"}</h2>
          <p>
            Please carefully read the Kedarnath package inclusions, exclusions and important notes before booking.
          </p>
        </div>
        {/* PACKAGE INCLUDES */}
        <div className="rules-card">
          <div className="rules-card-title included-title">
            <span className="rules-icon">✓</span>
            <div><h3>Package Includes</h3><small>PACKAGE INCLUSIONS</small></div>
          </div>
          <ul className="rules-list">
            <li>Rooms on 2 / 3 / 4 sharing basis.</li>
            <li>Transportation for 4 days.</li>
            <li>Breakfast and dinner.</li>
            <li>Transport, hotel room, driver, fuel and driver TA/DA are included in this package.</li>
            <li>Non-AC hotel accommodation.</li>
            <li>Deluxe category hotels.</li>
          </ul>
        </div>
        {/* PACKAGE EXCLUDES */}
        <div className="rules-card">
          <div className="rules-card-title excluded-title">
            <span className="rules-icon">!</span>
            <div><h3>Package Excludes</h3><small>PACKAGE EXCLUSIONS</small></div>
          </div>
          <ul className="rules-list">
            <li>
              5% GST applicable. Any meal, entry fee, camera fee or any other fee not mentioned in the inclusions.
            </li>
            <li>
              Any airfare, train fare or items not specified under package inclusions. Mineral water is also excluded.
            </li>
            <li>For heater requirements, please contact the hoteliers directly.</li>
            <li>Personal expenses such as laundry, shopping, etc.</li>
            <li>Horse / Pony / Palki charges.</li>
            <li>Vehicles are non-AC for all station, hill and plain areas.</li>
          </ul>
        </div>
        {/* IMPORTANT NOTES */}
        <div className="rules-card safety-card">
          <div className="rules-card-title safety-title">
            <span className="rules-icon">!</span>
            <div><h3>Important Notes</h3><small>{"PACKAGE TERMS & CONDITIONS"}</small></div>
          </div>
          <ul className="rules-list">
            <li>Our company reserves the right to cancel or modify the tour package at any time.</li>
            <li>
              Insurance: The travel agency recommends that you insure yourself against sickness, including emergency rescue and accident-related hospitalisation. The company is not liable or responsible for any damage.
            </li>
          </ul>
        </div>
        {/* FOOTER */}
        <div className="rules-footer">
          <span className="footer-symbol">ॐ</span>
          <h3>Have a Blessed Kedarnath Yatra!</h3>
          <p>Please review all package inclusions and exclusions before confirming your booking.</p>
        </div>
      </div>
    </section>
  );
}
