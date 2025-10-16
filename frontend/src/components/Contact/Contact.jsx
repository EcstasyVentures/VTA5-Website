import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Mail, Phone, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section className="contact section" id="contact">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="section-badge">
            <MessageCircle className="badge-icon" />
            <span>💬 Need Help?</span>
          </div>

          <h2 className="section-title">
            Our support team is available 24/7
          </h2>

          <p className="section-description">
            Whether it's about tournaments, rewards, or registration, we've got you covered.
          </p>
        </motion.div>

        <div className="contact-content">
          <motion.div 
            className="contact-methods"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="contact-grid">
              <motion.div 
                className="contact-card"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="contact-icon-wrapper">
                  <Mail className="contact-icon" />
                </div>
                <h3 className="contact-title">Email Support</h3>
                <p className="contact-description">
                  Get detailed help via email. Our team responds within 2 hours.
                </p>
                <a href="mailto:info@vta5.com" className="contact-link">
                  📩 info@vta5.com
                </a>
              </motion.div>

              <motion.div 
                className="contact-card"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="contact-icon-wrapper">
                  <Phone className="contact-icon" />
                </div>
                <h3 className="contact-title">WhatsApp Support</h3>
                <p className="contact-description">
                  Chat with us instantly on WhatsApp for quick assistance.
                </p>
                <a href="https://wa.me/971567092041" className="contact-link" target="_blank" rel="noopener noreferrer">
                  💬 +971 5670 92041
                </a>
              </motion.div>

              <motion.div 
                className="contact-card"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="contact-icon-wrapper">
                  <MessageCircle className="contact-icon" />
                </div>
                <h3 className="contact-title">Live Chat</h3>
                <p className="contact-description">
                  Chat directly on the platform for instant support.
                </p>
                <button className="contact-button">
                  🕘 Start Live Chat
                </button>
              </motion.div>
            </div>
          </motion.div>

          <motion.div 
            className="contact-form-section"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="form-container">
              <h3 className="form-title">Send us a message</h3>
              <p className="form-description">
                Have a specific question? Fill out the form below and we'll get back to you.
              </p>

              <form className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      className="form-input" 
                      placeholder="Your full name"
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      className="form-input" 
                      placeholder="your.email@example.com"
                      required 
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject" className="form-label">Subject</label>
                  <input 
                    type="text" 
                    id="subject" 
                    name="subject" 
                    className="form-input" 
                    placeholder="What's this about?"
                    required 
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">Message</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    className="form-textarea" 
                    rows="5"
                    placeholder="Tell us more about your question or issue..."
                    required
                  ></textarea>
                </div>

                <motion.button 
                  type="submit" 
                  className="form-submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Send Message
                  <Send className="submit-icon" />
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>

        <motion.div 
          className="contact-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="cta-content">
            <h3 className="cta-title">Ready to start trading?</h3>
            <p className="cta-description">
              Don't wait - join thousands of traders competing in VTA5 tournaments right now.
            </p>
            <motion.a 
              href="#register" 
              className="btn-primary cta-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start Trading Now
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
