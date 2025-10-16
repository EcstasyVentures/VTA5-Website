import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, BarChart3, Trophy, Wallet, ArrowRight } from 'lucide-react';
import './TradingEcosystem.css';

const TradingEcosystem = () => {
  const ecosystemFeatures = [
    {
      number: 1,
      icon: <Monitor className="feature-icon" />,
      title: "Dashboard Overview",
      description: "Track stats, tournaments, and results.",
      details: "Get a comprehensive view of your trading performance, tournament history, and earnings all in one place.",
      image: "dashboard-preview"
    },
    {
      number: 2,
      icon: <BarChart3 className="feature-icon" />,
      title: "Web Trader",
      description: "Execute trades with real-time market data.",
      details: "Professional-grade trading interface with live market feeds, advanced charting, and instant order execution.",
      image: "trader-preview"
    },
    {
      number: 3,
      icon: <Trophy className="feature-icon" />,
      title: "Live Leaderboard",
      description: "View live ranks and competition progress.",
      details: "Watch your ranking change in real-time as you trade. Compare your performance against other traders.",
      image: "leaderboard-preview"
    },
    {
      number: 4,
      icon: <Wallet className="feature-icon" />,
      title: "Rewards Page",
      description: "Claim winnings, bonuses, and trophies instantly.",
      details: "Access your earnings immediately after tournaments end. Withdraw funds or use them for future contests.",
      image: "rewards-preview"
    }
  ];

  return (
    <section className="trading-ecosystem section" id="ecosystem">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="section-badge">
            <Monitor className="badge-icon" />
            <span>🖥️ Your Complete Trading Ecosystem</span>
          </div>

          <h2 className="section-title">
            From Dashboard → Web Trader → Live Leaderboard
          </h2>

          <p className="section-description">
            Everything you need to trade, compete, and win — all inside VTA5.
            <br />
            <span className="highlight">💎 All-in-one platform — built for traders, designed for champions.</span>
          </p>
        </motion.div>

        <div className="ecosystem-grid">
          {ecosystemFeatures.map((feature, index) => (
            <motion.div 
              key={index}
              className="ecosystem-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="card-number">{feature.number}️⃣</div>
              
              <div className="card-content">
                <div className="feature-header">
                  <div className="feature-icon-wrapper">
                    {feature.icon}
                  </div>
                  <h3 className="feature-title">{feature.title}</h3>
                </div>
                
                <p className="feature-description">{feature.description}</p>
                <p className="feature-details">{feature.details}</p>
              </div>

              <div className="card-preview">
                <div className={`preview-placeholder ${feature.image}`}>
                  <div className="preview-content">
                    {feature.icon}
                    <span>Preview Coming Soon</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="ecosystem-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="cta-content">
            <h3 className="cta-title">Ready to Experience the Complete Trading Ecosystem?</h3>
            <p className="cta-description">
              Join VTA5 and access all these features in one unified platform.
            </p>
            <div className="cta-buttons">
              <motion.a 
                href="#register" 
                className="btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Free Trial
                <ArrowRight className="btn-icon" />
              </motion.a>
              <motion.a 
                href="#tournaments" 
                className="btn-secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Demo
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TradingEcosystem;
