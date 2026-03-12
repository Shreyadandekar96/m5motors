import React from "react";
import "./Contactform.css";

export const Contactform = () => {
  return (
    <section className="contact">
      <h2 className="contact-title">Contact Form</h2>

      <form className="contact-form">
        <input 
          type="text" 
          placeholder="Your Name" 
          className="contact-input"
          required 
        />

        <input 
          type="email" 
          placeholder="Your Email" 
          className="contact-input"
          required 
        />

        <textarea 
          placeholder="Your Message"
          rows="5"
          className="contact-textarea"
        ></textarea>

        <button type="submit" className="contact-btn">
          Send Message
        </button>
      </form>
    </section>
  );
};