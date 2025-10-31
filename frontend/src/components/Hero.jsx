import { motion } from 'framer-motion';
import { Trophy, Zap, Target } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-background">
                <div className="hero-gradient"></div>
                <div className="hero-particles"></div>
            </div>

            <div className="container">
                <div className="hero-content">
                    <motion.div
                        className="hero-text"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="hero-badge">
                            <Trophy className="badge-icon" />
                            <span>THE HOUSE OF TRADING TOURNAMENTS</span>
                        </div>

                        <h1 className="hero-title">
                            Welcome to <span className="gradient-text">VTA5</span>
                            <br />
                            <span className="hero-subtitle">Virtual Trading Arena</span>
                        </h1>

                        <p className="hero-description">
                            Where Trading Becomes a Sport.
                            <br />
                            The world's first all-in-one Trading Tournament Platform where skill beats luck.
                            Join daily contests starting from just $5, trade live with real data, and compete for up to <span className="highlight">4000% rewards</span> + monthly prizes.
                        </p>

                        <div className="hero-features">
                            <div className="feature-item">
                                <Zap className="feature-icon" />
                                <span>💡 No Deposits. Just Skill.</span>
                            </div>
                            <div className="feature-item">
                                <Target className="feature-icon" />
                                <span>Your entry fee is your access — trade, compete, and win.</span>
                            </div>
                        </div>

                        <div className="hero-actions">
                            <motion.a
                                href="#tournaments"
                                className="btn-secondary"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                View Tournaments
                            </motion.a>
                        </div>
                    </motion.div>

                    <motion.div
                        className="hero-visual"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="trading-card">
                            <div className="card-header">
                                <div className="card-title">VTA5 Web Trader</div>
                                <div className="card-status">
                                    <div className="status-dot"></div>
                                    <span>Live</span>
                                </div>
                            </div>

                            <div className="card-content">
                                <div className="price-display">
                                    <div className="asset">EUR/USD</div>
                                    <div className="price">1.0845</div>
                                    <div className="change positive">+0.0012 (+0.11%)</div>
                                </div>

                                <div className="chart-placeholder">
                                    <div className="chart-line"></div>
                                </div>

                                <div className="action-buttons">
                                    <button className="trade-btn buy">Buy</button>
                                    <button className="trade-btn sell">Sell</button>
                                </div>
                            </div>
                        </div>

                        <div className="floating-elements">
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;