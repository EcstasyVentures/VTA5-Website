import { motion } from 'framer-motion';
import { Brain, Target, TrendingUp, ArrowRight } from 'lucide-react';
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
        </div>
      </div>
    </section>
  );
};

export default TradingMastery;