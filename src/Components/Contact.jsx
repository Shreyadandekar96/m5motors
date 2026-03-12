import React from "react";
import "./Contact.css";
import { FaWhatsapp, FaInstagram, FaYoutube } from "react-icons/fa";

export const Contact = () => {
  return (
    <section className="contact-info">
      <h2 className="con-info">Contact Information</h2>

      <div className="info-container">

        <div className="info-card">
          <h3>📞 Phone / WhatsApp</h3>
          <p>
            <a 
              href="https://wa.me/919876543210" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              +91 98765 43210
            </a>
          </p>
        </div>

        <div className="info-card">
          <h3>📍 Address</h3>
          <p>123 M5 Motors Street, Mumbai, India</p>
        </div>

        <div className="info-card">
          <h3>✉ Email</h3>
          <p>
            <a href="mailto:info@m5motors.com">info@m5motors.com</a>
          </p>
        </div>

        <div className="info-card">
          <h3>Follow Us</h3>
          <div className="social-icons">
  <a id="whatsapp-link" href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
    <FaWhatsapp size={30} />
  </a>

  <a id="instagram-link" href="https://www.instagram.com/yourpage" target="_blank" rel="noopener noreferrer">
    <FaInstagram size={30} />
  </a>

  <a id="youtube-link" href="https://www.youtube.com/yourchannel" target="_blank" rel="noopener noreferrer">
    <FaYoutube size={30} />
  </a>
</div>
        </div>

      </div>
    </section>
  );
};