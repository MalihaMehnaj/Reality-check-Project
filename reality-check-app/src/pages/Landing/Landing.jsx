const LandingPage = () => (
    <div>
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">AI-Powered Deepfake Detection</h1>
          <p className="hero-subtitle">
            We analyze visual physics, facial expressions, shadow patterns, and audio-lip movement to uncover synthetic media.
          </p>
          <p className="hero-tagline">Truth matters. Verify reality.</p>
          <div className="hero-actions">
            <button onClick={() => setCurrentPage('demo')} className="btn-primary">
              View Live Demo →
            </button>
            <button onClick={() => setCurrentPage('dashboard')} className="btn-secondary">
              Try Dashboard 💬
            </button>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <div className="feature-grid">
            <div className="feature-card">
              <div className="feature-icon">🔍</div>
              <h3>Visual Physics Analysis</h3>
              <p>Deep learning models detect inconsistencies in lighting, shadows, and reflection patterns</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">😊</div>
              <h3>Facial Expression AI</h3>
              <p>Advanced neural networks analyze micro-expressions and natural movement patterns</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎤</div>
              <h3>Audio-Lip Synchronization</h3>
              <p>Precise temporal analysis ensures speech matches lip movements accurately</p>
            </div>
          </div>
        </div>
      </section>

      <section className="how-it-works">
        <div className="container">
          <h2>How Reality Check Works</h2>
          <p className="section-subtitle">A transparent, scientific approach to detecting synthetic media</p>
          <div className="process-steps">
            <div className="process-step"><div className="step-number">1</div><h3>Upload Media</h3><p>Upload any video or audio file</p></div>
            <div className="process-step"><div className="step-number">2</div><h3>AI Analysis</h3><p>Our AI analyzes at microscopic level</p></div>
            <div className="process-step"><div className="step-number">3</div><h3>Get Results</h3><p>Receive authenticity score and report</p></div>
            <div className="process-step"><div className="step-number">4</div><h3>Expert Review</h3><p>Uncertain cases go to human experts</p></div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2>Ready to Verify Reality?</h2>
          <p className="cta-subtitle">Join thousands of users protecting themselves from synthetic media</p>
          <div className="cta-actions">
            <button onClick={() => setCurrentPage('user-signup')} className="btn-primary large">Create Your Account</button>
            <button onClick={() => setCurrentPage('expert-apply')} className="btn-outline large">Join as Expert</button>
          </div>
        </div>
      </section>
    </div>
  )
