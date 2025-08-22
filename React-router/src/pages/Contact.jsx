// Contact.js
import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for contacting us! We will get back to you shortly.');
    // Form submission logic (like sending the data to a server) goes here.
  };

  return (
    <div className="contact">
      <header className="contact-header">
        <h1>Contact Us</h1>
        <p>Have questions or comments? We'd love to hear from you!</p>
      </header>

      <section className="contact-content">
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>If you have any inquiries or just want to talk about movies, feel free to reach out!</p>
          <ul>
            <li><strong>Email: </strong>  contact@moviezone.com</li>
            <li><strong>Phone: </strong>  +123 456 7890</li>
            <li><strong>Address:</strong>  xyz</li>
          </ul>
        </div>

        <div className="contact-form">
          <h2>Send Us a Message</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Your Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </div>
      </section>

      <footer className="contact-footer">
        <p>© 2025 MovieZone. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default Contact;
