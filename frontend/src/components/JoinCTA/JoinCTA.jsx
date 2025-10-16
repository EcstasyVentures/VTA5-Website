import React from 'react';
import { motion } from 'framer-motion';
import { Users, Trophy, Zap, ArrowRight } from 'lucide-react';
import './JoinCTA.css';

const JoinCTA = () => {
  const stats = [
    {
      icon: <Users className="stat-icon" />,
      number: "10,000+",
      label: "Active Traders"
    },
    {
      icon: <Trophy className="stat-icon" />,
      number: "500+",
      label: "Daily Winners"
    },
    {
      icon: <Zap className="stat-icon" />,
      number: "$50K+",
      label: "Daily Prizes"
    }
  ];

  return (
    <section className="join-cta section">
      <div className="container">
        <motion.div 
          className="cta-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="cta-header">
            <div className="section-badge">
              <Trophy className="badge-icon" />
              <span>🎮 Join VTA5 and Start Competing</span>
            </div>

            <h2 className="cta-title">
              The Arena Awaits You
            </h2>

            <p className="cta-description">
              Join thousands of traders battling daily for skill, pride, and massive rewards.
              Start with Free Practice Arenas or jump straight into the $5 Starter Tournaments.
            </p>
          </div>

          <motion.div 
            className="stats-grid"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                className="stat-card"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="stat-icon-wrapper">
                  {stat.icon}
                </div>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            className="cta-actions"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <motion.a 
              href="#register" 
              className="btn-primary main-cta"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🔥 Start Competing Now – Free to Join
              <ArrowRight className="btn-icon" />
            </motion.a>

            <div className="cta-taglines">
              <p className="tagline">"Trade Smarter. Compete Harder. Win Bigger."</p>
              <p className="tagline">"Daily Tournaments. Real Rewards. No Deposits."</p>
              <p className="tagline">"Where Traders Become Champions."</p>
            </div>
          </motion.div>

          <motion.div 
            className="cta-features"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="features-grid">
              <div className="feature-item">
                <div className="feature-icon">💡</div>
                <span>No Deposits Required</span>
              </div>
              <div className="feature-item">
                <div className="feature-icon">⚡</div>
                <span>Real Market Data</span>
              </div>
              <div className="feature-item">
                <div className="feature-icon">🏆</div>
                <span>Instant Rewards</span>
              </div>
              <div className="feature-item">
                <div className="feature-icon">🎯</div>
                <span>Fair Competition</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default JoinCTA;
