import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Gift, Zap, Award } from 'lucide-react';
import './Countdown.css';

const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    // Set target date (30 days from now)
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 30);

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const benefits = [
    {
      icon: <Gift className="benefit-icon" />,
      text: "Bonus Credits",
      description: "Extra trading credits to start your journey"
    },
    {
      icon: <Zap className="benefit-icon" />,
      text: "Priority Tournament Access",
      description: "Get early access to premium tournaments"
    },
    {
      icon: <Award className="benefit-icon" />,
      text: "Founding Trader Badge",
      description: "Exclusive badge and lifetime perks"
    }
  ];

  return (
    <section className="countdown section" id="countdown">
      <div className="container">
        <div className="countdown-content">
          <motion.div 
            className="countdown-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="countdown-badge">
              <Clock className="badge-icon" />
              <span>⏱️ Countdown Section</span>
            </div>

            <h2 className="countdown-title">
              🔥 The Arena Opens Soon!
            </h2>
            
            <p className="countdown-subtitle">
              Be among the first to experience the most thrilling way to trade.
            </p>
          </motion.div>

          <motion.div 
            className="countdown-timer"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="timer-grid">
              <div className="timer-item">
                <div className="timer-value">{timeLeft.days}</div>
                <div className="timer-label">Days</div>
              </div>
              <div className="timer-item">
                <div className="timer-value">{timeLeft.hours}</div>
                <div className="timer-label">Hours</div>
              </div>
              <div className="timer-item">
                <div className="timer-value">{timeLeft.minutes}</div>
                <div className="timer-label">Minutes</div>
              </div>
              <div className="timer-item">
                <div className="timer-value">{timeLeft.seconds}</div>
                <div className="timer-label">Seconds</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="early-benefits"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="benefits-title">Early Traders Get:</h3>
            
            <div className="benefits-grid">
              {benefits.map((benefit, index) => (
                <motion.div 
                  key={index}
                  className="benefit-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 * index }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="benefit-header">
                    {benefit.icon}
                    <span className="benefit-title">🎁 {benefit.text}</span>
                  </div>
                  <p className="benefit-description">{benefit.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            className="countdown-cta"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            {/* <motion.a 
              href="#register" 
              className="btn-primary cta-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              👉 Pre-Register Now
            </motion.a> */}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Countdown;
