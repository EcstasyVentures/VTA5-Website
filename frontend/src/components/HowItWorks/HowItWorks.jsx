import React from 'react';
import { motion } from 'framer-motion';
import { Target, TrendingUp, Trophy, DollarSign, ArrowRight } from 'lucide-react';
import './HowItWorks.css';

const HowItWorks = () => {
  const steps = [
    {
      number: 1,
      icon: <Target className="step-icon" />,
      title: "Choose Your Arena",
      description: "Pick from daily tournaments — Free Practice or Paid Contests starting from $5.",
      details: "Select the tournament type that matches your skill level and budget. Start with free practice to build confidence or jump into paid contests for real rewards."
    },
    {
      number: 2,
      icon: <TrendingUp className="step-icon" />,
      title: "Trade in Real Time",
      description: "Use our built-in VTA5 Web Trader powered by live market data.",
      details: "Experience real market conditions with our advanced trading interface. No fake data, no simulations - just pure market reality with live price feeds."
    },
    {
      number: 3,
      icon: <Trophy className="step-icon" />,
      title: "Track & Compete",
      description: "Watch your performance climb on the live leaderboard — instant results, full transparency.",
      details: "See your ranking update in real-time as you trade. Compare your performance against other traders and climb the leaderboard with every successful trade."
    },
    {
      number: 4,
      icon: <DollarSign className="step-icon" />,
      title: "Win Big",
      description: "Top traders earn up to 4000% returns, monthly prizes, and global recognition.",
      details: "Claim your rewards instantly after tournaments end. Top performers get massive returns, exclusive badges, and recognition in our global trading community."
    }
  ];

  return (
    <section className="how-it-works section" id="how-it-works">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="section-badge">
            <Target className="badge-icon" />
            <span>⚙️ How It Works – Simple & Rewarding</span>
          </div>

          <h2 className="section-title">
            We Made It Simple. We Made It Fair.
          </h2>

          <p className="section-description">
            Four simple steps to start your trading tournament journey. 
            No complex setup, no hidden fees, just pure competitive trading.
          </p>
        </motion.div>

        <div className="steps-container">
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              className="step-card"
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="step-number">{step.number}</div>
              
              <div className="step-content">
                <div className="step-header">
                  <div className="step-icon-wrapper">
                    {step.icon}
                  </div>
                  <h3 className="step-title">Step {step.number} – {step.title}</h3>
                </div>
                
                <p className="step-description">{step.description}</p>
                <p className="step-details">{step.details}</p>
              </div>

              {index < steps.length - 1 && (
                <div className="step-connector">
                  <ArrowRight className="connector-icon" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="cta-section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="cta-content">
            <h3 className="cta-title">Ready to Start Your Trading Journey?</h3>
            <p className="cta-description">
              Join thousands of traders who are already competing in our daily tournaments.
            </p>
            <motion.a 
              href="#tournaments" 
              className="btn-primary cta-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Available Tournaments
              <ArrowRight className="btn-icon" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
