import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import HomePage from './HomePage';
import TournamentsPage from './TournamentsPage';
import HowItWorksPage from './HowItWorksPage';
import PlatformPage from './PlatformPage';
import FAQPage from './FAQPage';
import ContactPage from './ContactPage';
import JoinPage from './JoinPage';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/tournaments" element={<TournamentsPage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/platform" element={<PlatformPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/join" element={<JoinPage />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;