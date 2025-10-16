import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import './FAQ.css';

const FAQ = () => {
  const [activeCategory, setActiveCategory] = useState('getting-started');
  const [openItems, setOpenItems] = useState({});

  const faqData = {
    'getting-started': {
      title: '🧭 Getting Started',
      questions: [
        {
          id: 'q1',
          question: 'What is VTA5 – Virtual Trading Arena?',
          answer: 'VTA5 is an all-in-one trading tournament platform where traders compete in daily contests using live market data. Instead of investing through brokers, you simply pay a small entry fee (starting from $5) to join a tournament and compete for up to 4000% rewards.'
        },
        {
          id: 'q2',
          question: 'How is VTA5 different from a brokerage platform?',
          answer: 'Unlike brokers, you don\'t need to deposit trading capital. Your entry fee gives you full tournament access with virtual trading funds. It\'s skill-based — no real balance risk, just real rewards based on your performance.'
        },
        {
          id: 'q3',
          question: 'Do I need trading experience to join?',
          answer: 'Not at all! VTA5 is designed for everyone — from beginners practicing in free tournaments to pros competing in paid arenas. You can start small, learn, and move up as you improve.'
        },
        {
          id: 'q4',
          question: 'Is registration free?',
          answer: 'Yes! Registration and practice tournaments are 100% free. You only pay an entry fee when you join a paid competition to win rewards.'
        }
      ]
    },
    'how-it-works': {
      title: '🕹️ How It Works',
      questions: [
        {
          id: 'q5',
          question: 'How do I join a tournament?',
          answer: '1. Sign up on www.vta5.com\n2. Choose your tournament type (Free or Paid)\n3. Click Join Arena, and you\'ll get your virtual trading account balance\n4. Start trading live using our built-in Web Trader\n5. Watch your rank update instantly on the leaderboard.'
        },
        {
          id: 'q6',
          question: 'What is the entry fee used for?',
          answer: 'Your entry fee is your ticket to the arena — it unlocks your access to trade and compete in that specific tournament. There\'s no extra deposit required. VTA5 uses the entry pool to fund the reward prizes.'
        },
        {
          id: 'q7',
          question: 'Can I join multiple tournaments?',
          answer: 'Yes! You can join as many daily tournaments as you like — both free and paid. Many traders compete across multiple arenas to boost their chances and climb the global leaderboard.'
        },
        {
          id: 'q8',
          question: 'How are winners determined?',
          answer: 'Winners are based on the highest profit percentage achieved during the tournament. The live leaderboard updates in real-time — no hidden results, no manipulation.'
        },
        {
          id: 'q9',
          question: 'What happens if I lose a tournament?',
          answer: 'If your trades don\'t rank high enough, you simply lose that tournament\'s entry fee. You can always rejoin another contest — with zero risk to your personal funds since there are no broker deposits involved.'
        }
      ]
    },
    'rewards-withdrawals': {
      title: '💰 Rewards & Withdrawals',
      questions: [
        {
          id: 'q10',
          question: 'How much can I win?',
          answer: 'Depending on the tournament, you can win up to 4000% of your entry fee! For example, a $5 entry could earn you up to $200 in rewards for top performance.'
        },
        {
          id: 'q11',
          question: 'How are prizes distributed?',
          answer: 'Each tournament displays its prize structure before it begins. Rewards are distributed instantly after the tournament ends — directly to your VTA5 wallet.'
        },
        {
          id: 'q12',
          question: 'How do I withdraw my winnings?',
          answer: 'You can withdraw your rewards from your VTA5 wallet using supported payout methods such as:\n• 💳 Bank Transfer\n• 💰 Crypto (USDT/ETH/BTC)\n• 📱 PayPal or local e-wallets (depending on region)'
        },
        {
          id: 'q13',
          question: 'Are withdrawals instant?',
          answer: 'Withdrawals are typically processed within 24–48 hours, depending on your selected method and verification status.'
        },
        {
          id: 'q14',
          question: 'Are there fees on withdrawals?',
          answer: 'VTA5 charges zero internal fees. However, your chosen payment provider may have a small network or service fee.'
        }
      ]
    },
    'platform-features': {
      title: '🧩 Platform Features',
      questions: [
        {
          id: 'q15',
          question: 'What tools are available on the platform?',
          answer: 'VTA5 includes everything you need inside one ecosystem:\n• Dashboard – Manage your tournaments, results, and rewards\n• Web Trader – Execute trades with live market data\n• Leaderboard – See real-time rankings and compare performance\n• Rewards Center – Claim your prizes, track bonuses, and withdrawals'
        },
        {
          id: 'q16',
          question: 'Can I trade on any device?',
          answer: 'Yes! VTA5 works seamlessly on desktop, tablet, and mobile browsers. No downloads required — just log in and trade from anywhere.'
        },
        {
          id: 'q17',
          question: 'What assets can I trade?',
          answer: 'You can trade popular Forex, Indices, Commodities, and Cryptos — all using real market data feeds. Tournament asset availability may vary based on the event type.'
        },
        {
          id: 'q18',
          question: 'Is there a leaderboard for all tournaments?',
          answer: 'Yes — each tournament has its own leaderboard, and there\'s also a global leaderboard that tracks the Top Traders of the Month who win additional prizes and badges.'
        }
      ]
    },
    'safety-transparency': {
      title: '⚖️ Fairness, Safety & Transparency',
      questions: [
        {
          id: 'q19',
          question: 'How does VTA5 ensure fair play?',
          answer: 'Every trader uses the same live market feed under identical conditions. No price manipulation, no unfair advantages — pure skill-based competition.'
        },
        {
          id: 'q20',
          question: 'Are results really live?',
          answer: 'Absolutely! The leaderboard updates instantly with every trade. You can see your own and others\' rankings in real-time — full transparency.'
        },
        {
          id: 'q21',
          question: 'Is my data safe?',
          answer: '100%. VTA5 follows secure encryption protocols and strict privacy measures to keep your personal and financial data protected.'
        }
      ]
    }
  };

  const categories = Object.keys(faqData);

  const toggleItem = (itemId) => {
    setOpenItems(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  const currentCategoryData = faqData[activeCategory];

  return (
    <section className="faq section" id="faq">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="section-badge">
            <HelpCircle className="badge-icon" />
            <span>❓ Got Questions? We've Got Answers.</span>
          </div>

          <h2 className="section-title">
            Everything You Need to Know About the Virtual Trading Arena
          </h2>

          <p className="section-description">
            Find answers to common questions about VTA5 tournaments, rewards, and platform features.
          </p>
        </motion.div>

        <div className="faq-content">
          <motion.div 
            className="faq-categories"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {categories.map((category) => (
              <button
                key={category}
                className={`category-button ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {faqData[category].title}
              </button>
            ))}
          </motion.div>

          <motion.div 
            className="faq-questions"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            key={activeCategory}
          >
            <h3 className="category-title">{currentCategoryData.title}</h3>
            
            <div className="questions-list">
              {currentCategoryData.questions.map((item) => (
                <motion.div
                  key={item.id}
                  className="faq-item"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <button
                    className="question-button"
                    onClick={() => toggleItem(item.id)}
                  >
                    <span className="question-text">{item.question}</span>
                    <ChevronDown 
                      className={`chevron ${openItems[item.id] ? 'open' : ''}`}
                    />
                  </button>
                  
                  <AnimatePresence>
                    {openItems[item.id] && (
                      <motion.div
                        className="answer-content"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="answer-text">
                          {item.answer.split('\n').map((line, index) => (
                            <p key={index}>{line}</p>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div 
          className="faq-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="cta-content">
            <h3 className="cta-title">Still have questions?</h3>
            <p className="cta-description">
              Our support team is available 24/7 to help you get started.
            </p>
            <div className="cta-buttons">
              <a href="#contact" className="btn-primary">Contact Support</a>
              <a href="#register" className="btn-secondary">Start Trading Now</a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
