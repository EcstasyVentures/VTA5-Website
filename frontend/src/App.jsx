import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Tournaments from './components/Tournaments';
import HowItWorks from './components/HowItWorks';
import TradingEcosystem from './components/TradingEcosystem';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import JoinCTA from './components/JoinCTA';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/tournaments" element={<Tournaments />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/platform" element={<TradingEcosystem />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/join" element={<JoinCTA />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;