import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Target, TrendingUp, ArrowRight, Play } from 'lucide-react';
import './TradingMastery.css';

const TradingMastery = () => {
  const masteryFeatures = [
    {
      icon: <Brain className="feature-icon" />,
      title: "Real Market Conditions",
      description: "Experience actual market volatility and price movements, not simulated data.",
      benefit: "Build real trading skills"
    },
    {
      icon: <Target className="feature-icon" />,
      title: "Competitive Environment",
      description: "Test your strategies against other traders in live competitions.",
      benefit: "Improve faster through competition"
    },
    {
      icon: <TrendingUp className="feature-icon" />,
      title: "Instant Feedback",
      description: "See immediate results and learn from every trade decision.",
      benefit: "Accelerated learning curve"
    }
  ];

  return (
    <section className="trading-mastery section">
      <div className="container">
        <div className="mastery-content">
          <motion.div 
            className="mastery-text"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="section-badge">
              <Brain className="badge-icon" />
              <span>🧠 Trading Mastery, Enhanced</span>
            </div>

            <h2 className="section-title">
              Master the Market Through Competition
            </h2>

            <p className="section-description">
              Forget endless demo accounts — learn by competing.
              Each tournament tests your strategy, focus, and speed.
              Improve through real market conditions, not theory.
            </p>

            <div className="mastery-features">
              {masteryFeatures.map((feature, index) => (
                <motion.div 
                  key={index}
                  className="feature-item"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <div className="feature-icon-wrapper">
                    {feature.icon}
                  </div>
                  <div className="feature-content">
                    <h4 className="feature-title">{feature.title}</h4>
                    <p className="feature-description">{feature.description}</p>
                    <span className="feature-benefit">{feature.benefit}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.a 
              href="#tournaments" 
              className="btn-primary mastery-cta"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start Learning Through Competition
              <ArrowRight className="btn-icon" />
            </motion.a>
          </motion.div>

          {/* <motion.div 
            className="mastery-visual"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="visual-container">
              <div className="quote-card card-1">
                <div className="quote-content">
                  <div className="quote-text">
                    "Live Trading + Leaderboards = Real Skill Growth"
                  </div>
                  <div className="quote-author">
                    <div className="author-avatar"></div>
                    <div className="author-info">
                      <div className="author-name">Sarah Chen</div>
                      <div className="author-title">Top Trader</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="quote-card card-2">
                <div className="quote-content">
                  <div className="quote-text">
                    "From Practice to Profit – Your Journey Starts Here"
                  </div>
                  <div className="quote-author">
                    <div className="author-avatar"></div>
                    <div className="author-info">
                      <div className="author-name">Marcus Rodriguez</div>
                      <div className="author-title">Tournament Winner</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="video-placeholder">
                <div className="play-button">
                  <Play className="play-icon" />
                </div>
                <div className="video-overlay">
                  <h4>Watch Success Stories</h4>
                  <p>See how traders improved their skills through VTA5 competitions</p>
                </div>
              </div>

              <div className="floating-stats">
                <div className="stat-item">
                  <div className="stat-number">95%</div>
                  <div className="stat-label">Skill Improvement</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">3x</div>
                  <div className="stat-label">Faster Learning</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">24/7</div>
                  <div className="stat-label">Market Access</div>
                </div>
              </div>
            </div>
          </motion.div> */}
        </div>
      </div>
    </section>
  );
};

export default TradingMastery;
