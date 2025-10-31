import React from 'react';
import FAQ from './components/FAQ/FAQ';

function FAQPage() {
    return (
        <main style={{ paddingTop: '70px' }}>
            <div className="container">
                <div className="section">
                    <div className="section-header" style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <h1 style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--text)', marginBottom: '1rem' }}>
                            Frequently Asked Questions
                        </h1>
                        <p style={{ fontSize: '1.25rem', color: '#d1d5db', maxWidth: '800px', margin: '0 auto' }}>
                            Find answers to common questions about VTA5 trading platform and tournaments.
                        </p>
                    </div>
                </div>
            </div>
            <FAQ />
        </main>
    );
}

export default FAQPage;