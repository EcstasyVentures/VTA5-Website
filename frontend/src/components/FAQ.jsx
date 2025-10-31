import { useState } from 'react';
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
      </div>
    </section>
  );
};

export default FAQ;