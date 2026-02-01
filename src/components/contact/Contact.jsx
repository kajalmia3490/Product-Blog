// src/components/Contact.js
import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";
import contactImg from "../images/flat-design-illustration-customer-support_23-2148887720.avif";
import {
  FaFacebook,
  FaInstagram,
  FaPinterest,
  FaWhatsapp,
} from "react-icons/fa";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_f0vruyf", // ✅ Replace with your actual EmailJS service ID
        "template_l4i3kle", // ✅ Replace with your actual template ID
        form.current,
        "6bbwh6RLUs5j59K7D" // ✅ Replace with your public key (from EmailJS dashboard)
      )
      .then(
        (result) => {
          alert("Message sent successfully!");
          console.log(result);
          form.current.reset();
        },
        (error) => {
          alert("Failed to send message, please try again.");
          console.error(error);
        }
      );
  };

  return (
    <div className="contact-container">
      <div className="contact-left">
        <img
          src={contactImg}
          alt="Contact Illustration"
          className="contact-illustration"
        />
        <h1>
          Let's get in touch & talk about <br /> everything!
        </h1>
        <p>
          We are delighted to connect with you. Feel free to reach out with any
          questions, ideas, or inquiries.
        </p>
        <div className="social-media">
          <a
            href="https://www.facebook.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaFacebook className="fb" />
          </a>
          <a
            href="https://www.whatsapp.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaWhatsapp className="wa" />
          </a>
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram className="insta" />
          </a>
          <a
            href="https://www.pintarest.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaPinterest className="pinta" />
          </a>
        </div>
      </div>
      <div className="contact-right">
        <form ref={form} onSubmit={sendEmail}>
          <h1 className="contact-headding">Contact</h1>

          <h5>Name</h5>
          <input type="text" name="name" placeholder="Your name" required />

          <h5>Email</h5>
          <input type="email" name="email" placeholder="Email" required />

          <h5>Subject</h5>
          <input type="text" name="subject" placeholder="Subject" />

          <h5>Message</h5>
          <textarea
            name="message"
            placeholder="Write your message"
            rows="6"
            required
          ></textarea>

          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
