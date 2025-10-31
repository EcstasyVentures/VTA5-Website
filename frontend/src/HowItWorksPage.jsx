import HowItWorks from './components/HowItWorks/HowItWorks';

function HowItWorksPage() {
    return (
        <main style={{ paddingTop: '70px' }}>
            <div className="container">
                <div className="section">
                    <div className="section-header" style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <h1 style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--text)', marginBottom: '1rem' }}>
                            How It Works
                        </h1>
                        <p style={{ fontSize: '1.25rem', color: '#d1d5db', maxWidth: '800px', margin: '0 auto' }}>
                            Learn how to get started with VTA5 and begin your trading journey in just a few simple steps.
                        </p>
                    </div>
                </div>
            </div>
            <HowItWorks />
        </main>
    );
}

export default HowItWorksPage;