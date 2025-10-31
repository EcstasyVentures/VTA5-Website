import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TrendingUp, Globe, Mail, MessageCircle, ArrowUp } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <motion.div 
            className="footer-main"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="footer-brand">
              <div className="footer-logo">
                <TrendingUp className="logo-icon" />
                <span className="logo-text gradient-text">VTA5</span>
              </div>
              <p className="footer-tagline">
                🦾 VTA5 – The Future of Competitive Trading
                <br />
                Join. Trade. Compete. Win.
              </p>
            </div>

            <div className="footer-links">
              <div className="link-section">
                <h4 className="link-title">Platform</h4>
                <ul className="link-list">
                  <li><Link to="/tournaments">Tournaments</Link></li>
                  <li><Link to="/how-it-works">How It Works</Link></li>
                  <li><Link to="/platform">Trading Platform</Link></li>
                  <li><Link to="/faq">FAQ</Link></li>
                </ul>
              </div>

              <div className="link-section">
                <h4 className="link-title">Support</h4>
                <ul className="link-list">
                  <li><Link to="/contact">Contact Us</Link></li>
                  <li><a href="mailto:info@vta5.com">Email Support</a></li>
                  <li><a href="https://wa.me/971567092041" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
                  <li><Link to="/faq">Help Center</Link></li>
                </ul>
              </div>

              <div className="link-section">
                <h4 className="link-title">Legal</h4>
                <ul className="link-list">
                  <li><a href="#terms">Terms of Service</a></li>
                  <li><a href="#privacy">Privacy Policy</a></li>
                  <li><a href="#cookies">Cookie Policy</a></li>
                  <li><a href="#disclaimer">Risk Disclaimer</a></li>
                </ul>
              </div>
            </div>

            <div className="footer-social">
              <h4 className="link-title">Connect With Us</h4>
              <div className="social-links">
                <a href="https://www.vta5.com" className="social-link" target="_blank" rel="noopener noreferrer">
                  <Globe className="social-icon" />
                  <span>Website</span>
                </a>
                <a href="mailto:info@vta5.com" className="social-link">
                  <Mail className="social-icon" />
                  <span>Email</span>
                </a>
                <a href="https://wa.me/971567092041" className="social-link" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="social-icon" />
                  <span>WhatsApp</span>
                </a>
              </div>
              
              <div className="footer-contact">
                <p className="contact-info">
                  🌐 <a href="https://www.vta5.com">www.vta5.com</a>
                </p>
                <p className="contact-info">
                  📱 Follow: @virtualtradingarena
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="footer-bottom"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="footer-copyright">
              <p>&copy; 2025 VTA5 - Virtual Trading Arena. All rights reserved.</p>
              <p className="copyright-note">
                VTA5 is not a licensed broker or financial advisor. Trading involves risk.
                Please read our Risk Disclaimer before participating in tournaments.
              </p>
            </div>

            <motion.button 
              className="scroll-to-top"
              onClick={scrollToTop}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ArrowUp className="scroll-icon" />
            </motion.button>
          </motion.div>
        </div>
      </div>

      <div className="footer-bg">
        <div className="footer-gradient"></div>
        <div className="footer-particles"></div>
      </div>
    </footer>
  );
};

export default Footer;