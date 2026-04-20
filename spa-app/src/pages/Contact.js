import "../styles/Contact.css";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

function Contact() {
  return (
    <div className="contact-container container my-5">

      <h2 className="text-center mb-5 contact-title">Contact Us</h2>

      <div className="row text-center">

        {/* 📍 Location */}
        <div className="col-md-4 mb-4">
          <div className="contact-card p-4">
            <FaMapMarkerAlt className="contact-icon" />
            <h5>Our Location</h5>
            <p>123 Spa Street, Relax City</p>
          </div>
        </div>

        {/* 📞 Phone */}
        <div className="col-md-4 mb-4">
          <div className="contact-card p-4">
            <FaPhoneAlt className="contact-icon" />
            <h5>Call Us</h5>
            <p>+91 98765 43210</p>
          </div>
        </div>

        {/* ✉️ Email */}
        <div className="col-md-4 mb-4">
          <div className="contact-card p-4">
            <FaEnvelope className="contact-icon" />
            <h5>Email</h5>
            <p>info@spatime.com</p>
          </div>
        </div>

      </div>

      {/* 💌 FORM */}
      <div className="row mt-5">
        <div className="col-md-7 mx-auto">
          <div className="contact-form p-4">

            <h4 className="mb-4 text-center">Send Us a Message</h4>

            <form>
              <input type="text" placeholder="Your Name" />
              <input type="email" placeholder="Your Email" />
              <textarea rows="4" placeholder="Your Message"></textarea>

              <button type="submit" className="btn-rose">
                Send Message
              </button>
            </form>

          </div>
        </div>
      </div>

    </div>
  );
}

export default Contact;