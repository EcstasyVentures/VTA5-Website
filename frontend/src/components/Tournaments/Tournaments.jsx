import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Trophy, Users, Clock, CheckCircle, XCircle, ArrowRight } from 'lucide-react';
import './Tournaments.css';

const Tournaments = () => {
  const [activeTab, setActiveTab] = useState('all');

  const tournaments = [
    {
      id: 1,
      type: 'free',
      name: 'Free Practice Arena',
      entryFee: 0,
      reward: 'Learn & Build Confidence',
      status: 'open',
      participants: 1250,
      maxParticipants: 2000,
      duration: '24h',
      description: 'Perfect for beginners to practice trading strategies without any financial risk.',
      features: ['Real market data', 'Live leaderboard', 'Trading tutorials', 'Community support']
    },
    {
      id: 2,
      type: 'starter',
      name: 'Starter Arena',
      entryFee: 5,
      reward: 'Up to 4000% Return',
      status: 'open',
      participants: 890,
      maxParticipants: 1000,
      duration: '24h',
      description: 'Entry-level paid tournaments with great reward potential for confident traders.',
      features: ['Up to $200 rewards', 'Real market data', 'Live results', 'Skill-based competition']
    },
    {
      id: 3,
      type: 'pro',
      name: 'Pro Arena',
      entryFee: 10,
      reward: 'Bigger Pools, More Rewards',
      status: 'coming-soon',
      participants: 0,
      maxParticipants: 500,
      duration: '48h',
      description: 'Advanced tournaments with larger prize pools and longer duration.',
      features: ['Premium rewards', 'Extended duration', 'Advanced analytics', 'Priority support']
    },
    {
      id: 4,
      type: 'master',
      name: 'Master Arena',
      entryFee: 25,
      reward: 'Premium Contests & Exclusive Gifts',
      status: 'coming-soon',
      participants: 0,
      maxParticipants: 100,
      duration: '72h',
      description: 'Elite tournaments for experienced traders with exclusive rewards.',
      features: ['Exclusive rewards', 'VIP support', 'Special badges', 'Invitation-only events']
    }
  ];

  const filteredTournaments = tournaments.filter(tournament => {
    if (activeTab === 'all') return true;
    return tournament.type === activeTab;
  });

  const getStatusIcon = (status) => {
    switch (status) {
      case 'open':
        return <CheckCircle className="status-icon open" />;
      case 'coming-soon':
        return <Clock className="status-icon coming-soon" />;
      default:
        return <XCircle className="status-icon closed" />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'open':
        return '🟢 Open Daily';
      case 'coming-soon':
        return '🔜 Coming Soon';
      default:
        return '🔴 Closed';
    }
  };

  return (
    <section className="tournaments section" id="tournaments">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="section-badge">
            <Trophy className="badge-icon" />
            <span>🏁 Available Tournaments</span>
          </div>

          <h2 className="section-title">
            Choose Your Arena
          </h2>

          <p className="section-description">
            Every tournament runs on real market data with fair play and live results.
            <br />
            No fake trades. No hidden scores. Only pure competition.
          </p>
        </motion.div>

        <motion.div 
          className="tournament-tabs"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <button 
            className={`tab-button ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All Tournaments
          </button>
          <button 
            className={`tab-button ${activeTab === 'free' ? 'active' : ''}`}
            onClick={() => setActiveTab('free')}
          >
            Free Practice
          </button>
          <button 
            className={`tab-button ${activeTab === 'starter' ? 'active' : ''}`}
            onClick={() => setActiveTab('starter')}
          >
            Paid Contests
          </button>
        </motion.div>

        <div className="tournaments-grid">
          {filteredTournaments.map((tournament, index) => (
            <motion.div 
              key={tournament.id}
              className="tournament-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="card-header">
                <div className="tournament-type">
                  <span className={`type-badge ${tournament.type}`}>
                    {tournament.type.charAt(0).toUpperCase() + tournament.type.slice(1)}
                  </span>
                </div>
                <div className="tournament-status">
                  {getStatusIcon(tournament.status)}
                  <span>{getStatusText(tournament.status)}</span>
                </div>
              </div>

              <div className="card-content">
                <h3 className="tournament-name">{tournament.name}</h3>
                <p className="tournament-description">{tournament.description}</p>

                <div className="tournament-details">
                  <div className="detail-item">
                    <DollarSign className="detail-icon" />
                    <div className="detail-content">
                      <span className="detail-label">Entry Fee</span>
                      <span className="detail-value">
                        {tournament.entryFee === 0 ? 'FREE' : `$${tournament.entryFee}`}
                      </span>
                    </div>
                  </div>

                  <div className="detail-item">
                    <Trophy className="detail-icon" />
                    <div className="detail-content">
                      <span className="detail-label">Reward Potential</span>
                      <span className="detail-value reward">{tournament.reward}</span>
                    </div>
                  </div>

                  <div className="detail-item">
                    <Users className="detail-icon" />
                    <div className="detail-content">
                      <span className="detail-label">Participants</span>
                      <span className="detail-value">
                        {tournament.participants.toLocaleString()}/{tournament.maxParticipants.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="detail-item">
                    <Clock className="detail-icon" />
                    <div className="detail-content">
                      <span className="detail-label">Duration</span>
                      <span className="detail-value">{tournament.duration}</span>
                    </div>
                  </div>
                </div>

                <div className="tournament-features">
                  <h4>Features:</h4>
                  <ul>
                    {tournament.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="card-footer">
                {tournament.status === 'open' ? (
                  <motion.button 
                    className="join-button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Join Tournament
                    <ArrowRight className="button-icon" />
                  </motion.button>
                ) : (
                  <button className="join-button disabled" disabled>
                    Coming Soon
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="tournament-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="cta-content">
            <h3 className="cta-title">🧩 Every tournament runs on real market data</h3>
            <p className="cta-description">
              Experience fair play and live results with complete transparency.
            </p>
            <motion.a 
              href="#register" 
              className="btn-primary cta-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🔥 Join the Next Tournament
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Tournaments;
