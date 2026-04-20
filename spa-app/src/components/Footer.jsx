import "../styles/footer.css";
import { FaSpa, FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      {/* TOP LOGO */}
      <div className="footer-top">
        <h2 className="footer-logo">
          <FaSpa className="spa-icon" /> Spa Time
        </h2>
      </div>

      {/* LINKS */}
      <div className="footer-grid">

        {/* COLUMN 1 */}
        <div className="footer-col">
          <h4>Tattva</h4>
          <ul>
            <li>About Us</li>
            <li>Our Brands</li>
            <li>Careers</li>
            <li>Reservation</li>
            <li>Franchise Enquiry</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* COLUMN 2 */}
        <div className="footer-col">
          <h4>Spa Specials</h4>
          <ul>
            <li>Spa Gift Cards</li>
            <li>Wellness Blog</li>
            <li>Spa Party</li>
            <li>Wellness Products</li>
            <li>Our Services</li>
            <li>Gifting Categories</li>
          </ul>
        </div>

        {/* COLUMN 3 */}
        <div className="footer-col">
          <h4>Locations</h4>
          <ul>
            <li>Spa in Mumbai</li>
            <li>Spa in Bangalore</li>
            <li>Spa in Gurgaon</li>
            <li>Spa in Pune</li>
            <li>Spa in Hyderabad</li>
            <li>All Spa Locations</li>
          </ul>
        </div>

        {/* COLUMN 4 */}
        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li>Beauty Elixirs</li>
            <li>Beauty Essentials</li>
            <li>Massages</li>
          </ul>

          {/* SOCIAL */}
          <div className="social">
            <p>Follow Us:</p>
            <div className="icons">
              <FaFacebook />
              <FaInstagram />
              <FaTwitter />
            </div>
          </div>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        <p>© 2026 Spa Time. All rights reserved.</p>
      </div>

    </footer>
  );
}

export default Footer;