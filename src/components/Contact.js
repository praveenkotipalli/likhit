import React, { useState } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      await addDoc(collection(db, 'contacts'), {
        ...formData,
        timestamp: new Date()
      });
      setSuccess(true);
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error sending message:', error);
    }
    setLoading(false);
  }

  return (
    <div className="contact">
      <div className="page">
        <h2>Contact Us</h2>

        {/* Contact Information */}
        <div className="section-card">
          <h3>1. 📞 Get in Touch</h3>
          <p>
            Have questions about our project or want to know more?  
            Reach out to us using the form below or through our team contact details.
          </p>
          <ul>
            <li><strong>Email:</strong> geethika123@gmail.com</li>
            <li><strong>Phone:</strong> +91 86398 45658</li>
            <li><strong>Address:</strong> KL UNIVERSITY,VADDESWARAM</li>
          </ul>
        </div>

        {/* Contact Form */}
        <div className="section-card">
          <h3>2. 📝 Send Us a Message</h3>
          {success && (
            <div className="success-message">
              Thank you for your message! We'll get back to you soon.
            </div>
          )}
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Full Name:</label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address:</label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message:</label>
              <textarea
                id="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                required
              />
            </div>

            <button type="submit" disabled={loading} className="submit-button">
              {loading ? 'Sending...' : 'Submit'}
            </button>
          </form>
        </div>

        {/* Team Section */}
        <div className="section-card">
          <h3>3. 👩‍💻 Project Team</h3>
          <ul>
            <li><strong>Team Member 1</strong> – Pentakota Geethika –– <strong>Team Lead</strong></li>
            <li><strong>Team Member 2</strong> – Bhavya</li>
            <li><strong>Team Member 3</strong> – MD Sumaira Iman</li>
            <li><strong>Team Member 4</strong> – Venu Gopal</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
