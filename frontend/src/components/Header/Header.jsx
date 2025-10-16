import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, TrendingUp } from 'lucide-react';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <TrendingUp className="logo-icon" />
            <span className="logo-text gradient-text">VTA5</span>
          </Link>

          <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
            <NavLink to="/" className="nav-link">Home</NavLink>
            <NavLink to="/tournaments" className="nav-link">Tournaments</NavLink>
            <NavLink to="/how-it-works" className="nav-link">How It Works</NavLink>
            <NavLink to="/platform" className="nav-link">Platform</NavLink>
            <NavLink to="/faq" className="nav-link">FAQ</NavLink>
            <NavLink to="/contact" className="nav-link">Contact</NavLink>
          </nav>

          <div className="header-actions">
            {/* <a href="#register" className="btn-secondary">Pre-Register</a> */}
            <Link to="/join" className="btn-primary">Start Trading</Link>
          </div>

          <button className="menu-toggle" onClick={toggleMenu}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
