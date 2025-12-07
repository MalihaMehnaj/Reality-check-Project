import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('landing')
  const [analysisResults, setAnalysisResults] = useState(null)
  const [user, setUser] = useState(null)
  const [expertApplication, setExpertApplication] = useState({
    name: '',
    email: '',
    specialization: '',
    experience: '',
    portfolio: ''
  })

  // Navigation Component
  const Navigation = () => (
    <nav className="navbar">
      <div className="nav-brand">
        <span className="brand-text">RealityCheck</span>
      </div>
      <div className="nav-links">
        <button
          onClick={() => setCurrentPage('landing')}
          className={`nav-link ${currentPage === 'landing' ? 'active' : ''}`}
        >
          Landing
        </button>
        <button
          onClick={() => setCurrentPage('demo')}
          className={`nav-link ${currentPage === 'demo' ? 'active' : ''}`}
        >
          Demo
        </button>
        <button
          onClick={() => setCurrentPage('dashboard')}
          className={`nav-link ${currentPage === 'dashboard' ? 'active' : ''}`}
        >
          Dashboard
        </button>
        <button
          onClick={() => setCurrentPage('scan')}
          className={`nav-link ${currentPage === 'scan' ? 'active' : ''}`}
        >
          Scan
        </button>
        <button
          onClick={() => setCurrentPage('results')}
          className={`nav-link ${currentPage === 'results' ? 'active' : ''}`}
        >
          Results
        </button>
        <button
          onClick={() => setCurrentPage('expert')}
          className={`nav-link ${currentPage === 'expert' ? 'active' : ''}`}
        >
          Expert
        </button>
        <button
          onClick={() => setCurrentPage('flow')}
          className={`nav-link ${currentPage === 'flow' ? 'active' : ''}`}
        >
          Flow
        </button>
        <div className="nav-actions">
          <button
            onClick={() => setCurrentPage('user-signup')}
            className="btn-outline"
          >
            User Sign Up
          </button>
          <button
            onClick={() => setCurrentPage('expert-apply')}
            className="btn-outline"
          >
            Expert Apply
          </button>
          <button
            onClick={() => setCurrentPage('expert-dashboard')}
            className="btn-outline"
          >
            Expert Dashboard
          </button>
        </div>
      </div>
    </nav>
  )

  // 1. LANDING PAGE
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

  // 2. DEMO PAGE
  const DemoPage = () => (
    <div className="demo-container">
      <div className="demo-header">
        <h1>Detection Output Demo</h1>
        <p>This is an example of how our AI analyzes media for deepfake detection</p>
      </div>

      <div className="demo-grid">
        <div className="demo-card">
          <h2>Sample Deepfake Detection</h2>
          <div className="result-badge">
            <span className="status-real">REAL - 94%</span>
          </div>

          <div className="authenticity-score">
            <h3>AI Authenticity Score</h3>
            <div className="score-display">90%</div>
            <div className="score-label">LIKELY AUTHENTIC</div>
          </div>

          <div className="detection-breakdown">
            <h3>Detection Breakdown</h3>
            <div className="breakdown-list">
              <div className="breakdown-item">Lighting Analysis</div>
              <div className="breakdown-item">Shadow Consistency</div>
              <div className="breakdown-item">Facial Micro-expressions</div>
              <div className="breakdown-item">Audio-Lip Sync</div>
            </div>
          </div>
        </div>

        <div className="demo-card">
          <h2>Detection Metrics</h2>

          <div className="region-guide">
            <div className="region">
              <div className="color authentic"></div>
              <span>Authentic Regions</span>
            </div>
            <div className="region">
              <div className="color suspicious"></div>
              <span>Suspicious Regions</span>
            </div>
          </div>

          <div className="metrics">
            <h3>Detailed Analysis</h3>
            <div className="metric">
              <span>Lighting Consistency</span>
              <div className="metric-bar"><div className="metric-fill" style={{width: '92%'}}></div></div>
              <span>92%</span>
            </div>
            <div className="metric">
              <span>Shadow Accuracy</span>
              <div className="metric-bar"><div className="metric-fill" style={{width: '88%'}}></div></div>
              <span>88%</span>
            </div>
            <div className="metric">
              <span>Expression Realness</span>
              <div className="metric-bar"><div className="metric-fill" style={{width: '95%'}}></div></div>
              <span>95%</span>
            </div>
            <div className="metric">
              <span>Motion Continuity</span>
              <div className="metric-bar"><div className="metric-fill" style={{width: '83%'}}></div></div>
              <span>83%</span>
            </div>
          </div>

          <div className="upload-section">
            <button onClick={() => setCurrentPage('scan')} className="btn-primary large">
              Start New Analysis
            </button>
            <p className="upload-note">Supports videos and audio files</p>
          </div>
        </div>
      </div>
    </div>
  )

  // 3. DASHBOARD PAGE
  const DashboardPage = () => (
    <div className="dashboard-simple">
      <div className="dashboard-header">
        <h1>Detection Dashboard</h1>
        <p>Upload media files for AI-powered deepfake analysis</p>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h2>How It Works</h2>
          <div className="process-steps-simple">
            <div className="process-step-simple">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Upload Media</h3>
                <p>Submit your video or image file for analysis</p>
              </div>
            </div>
            <div className="process-step-simple">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>AI Processing</h3>
                <p>Our neural network analyzes lighting, motion, and audio patterns</p>
              </div>
            </div>
            <div className="process-step-simple">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Get Results</h3>
                <p>Receive an authenticity score with detailed breakdown</p>
              </div>
            </div>
            <div className="process-step-simple">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Expert Review</h3>
                <p>Low confidence cases are verified by human experts</p>
              </div>
            </div>
          </div>

          <div className="recent-section">
            <h3>Recent Analyses</h3>
            <div className="analyses-list-simple">
              <div className="analysis-item-simple">
                <span className="analysis-name">Interview_video.mp4</span>
                <span className="analysis-time">2 hours ago • Complete</span>
                <span className="analysis-score high">94%</span>
              </div>
              <div className="analysis-item-simple">
                <span className="analysis-name">news_segment.mp4</span>
                <span className="analysis-time">5 hours ago • Expert Review</span>
                <span className="analysis-score low">45%</span>
              </div>
              <div className="analysis-item-simple">
                <span className="analysis-name">social_post.jpg</span>
                <span className="analysis-time">1 day ago • Complete</span>
                <span className="analysis-score high">88%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="dashboard-card">
          <h2>Upload & Statistics</h2>

          <div className="upload-area-simple">
            <div className="upload-box-simple">
              <h3>Drag & drop your media file here</h3>
              <p>or click to browse • Supports video & image files</p>
              <button onClick={() => setCurrentPage('scan')} className="btn-primary">
                Start Analysis
              </button>
            </div>
          </div>

          <div className="stats-section">
            <h3>Your Statistics</h3>
            <div className="stats-cards">
              <div className="stat-card-simple">
                <span className="stat-value">127</span>
                <span className="stat-label">Total Analyses</span>
              </div>
              <div className="stat-card-simple authentic">
                <span className="stat-value">89</span>
                <span className="stat-label">Authentic</span>
              </div>
              <div className="stat-card-simple suspicious">
                <span className="stat-value">38</span>
                <span className="stat-label">Suspicious</span>
              </div>
            </div>
          </div>

          <div className="help-section-simple">
            <h3>Need Help?</h3>
            <p>View our documentation for detailed information about detection methods.</p>
            <button className="btn-outline">View Documentation</button>
          </div>
        </div>
      </div>
    </div>
  )

  // 4. SCAN PAGE
  const ScanPage = () => {
    const [analysisProgress, setAnalysisProgress] = useState([
      { id: 1, text: 'Evaluating lighting conditions', completed: false },
      { id: 2, text: 'Extracting motion flow patterns', completed: false },
      { id: 3, text: 'Checking lip synchronization', completed: false },
      { id: 4, text: 'Analyzing shadow consistency', completed: false },
      { id: 5, text: 'Detecting facial artifacts', completed: false },
      { id: 6, text: 'Processing audio waveforms', completed: false }
    ])

    const [currentStep, setCurrentStep] = useState(0)
    const [isComplete, setIsComplete] = useState(false)

    useEffect(() => {
      if (currentStep < analysisProgress.length) {
        const timer = setTimeout(() => {
          const updatedProgress = [...analysisProgress]
          updatedProgress[currentStep].completed = true
          setAnalysisProgress(updatedProgress)
          setCurrentStep(currentStep + 1)
        }, 1500)

        return () => clearTimeout(timer)
      } else {
        const results = {
          authenticity: Math.floor(Math.random() * 30) + 70,
          status: Math.random() > 0.3 ? 'REAL' : 'FAKE',
          metrics: [
            { name: 'Lighting Consistency', value: Math.floor(Math.random() * 20) + 80 },
            { name: 'Shadow Direction Accuracy', value: Math.floor(Math.random() * 25) + 75 },
            { name: 'Facial Expression Realness', value: Math.floor(Math.random() * 15) + 85 },
            { name: 'Motion Continuity', value: Math.floor(Math.random() * 30) + 70 },
            { name: 'Audio-Lip Sync Alignment', value: Math.floor(Math.random() * 25) + 75 }
          ],
          fileName: 'uploaded_media.mp4',
          analysisTime: new Date().toLocaleString()
        }
        setAnalysisResults(results)
        setIsComplete(true)
      }
    }, [currentStep, analysisProgress])

    return (
      <div className="analysis-container">
        <div className="analysis-content">
          <div className="analysis-header">
            <h1>Analyzing Video & Audio...</h1>
            <div className="progress-indicator">
              <div
                className="progress-bar"
                style={{ width: `${(currentStep / analysisProgress.length) * 100}%` }}
              ></div>
            </div>
            <p className="progress-text">
              {isComplete ? 'Analysis Complete!' : `Step ${currentStep} of ${analysisProgress.length}`}
            </p>
          </div>

          <div className="analysis-steps">
            {analysisProgress.map((step) => (
              <div key={step.id} className={`analysis-step ${step.completed ? 'completed' : ''}`}>
                <div className="step-checkbox">
                  {step.completed ? '✓' : '○'}
                </div>
                <span className="step-text">{step.text}</span>
                {step.completed && <div className="step-complete">Complete</div>}
              </div>
            ))}
          </div>

          {isComplete && (
            <div className="analysis-complete">
              <div className="complete-icon">🎉</div>
              <h2>Analysis Complete!</h2>
              <p>Your media has been successfully analyzed.</p>
              <button
                onClick={() => setCurrentPage('results')}
                className="btn-primary large"
              >
                View Detailed Results
              </button>
            </div>
          )}
        </div>
      </div>
    )
  }

  // 5. RESULTS PAGE
  const ResultsPage = () => {
    if (!analysisResults) {
      return (
        <div className="results-container">
          <div className="no-results">
            <h1>No Analysis Results Available</h1>
            <p>Please run an analysis first to see results.</p>
            <button onClick={() => setCurrentPage('scan')} className="btn-primary">
              Start Analysis
            </button>
          </div>
        </div>
      )
    }

    const getStatusColor = (status) => {
      return status === 'REAL' ? '#27ae60' : '#e74c3c'
    }

    const getStatusLabel = (status) => {
      return status === 'REAL' ? 'LIKELY AUTHENTIC' : 'LIKELY SYNTHETIC'
    }

    return (
      <div className="results-container">
        <div className="results-header">
          <h1>Analysis Results</h1>
          <p>Detailed breakdown of your media analysis</p>
        </div>

        <div className="results-grid">
          <div className="results-card">
            <h2>Analysis Summary</h2>

            <div className="file-info">
              <div className="file-name">
                <strong>File:</strong> {analysisResults.fileName}
              </div>
              <div className="analysis-time">
                <strong>Analyzed:</strong> {analysisResults.analysisTime}
              </div>
            </div>

            <div className="result-badge">
              <span
                className="status-result"
                style={{ backgroundColor: getStatusColor(analysisResults.status) }}
              >
                {analysisResults.status} - {analysisResults.authenticity}%
              </span>
            </div>

            <div className="authenticity-score">
              <h3>AI Authenticity Score</h3>
              <div
                className="score-display"
                style={{ color: getStatusColor(analysisResults.status) }}
              >
                {analysisResults.authenticity}%
              </div>
              <div
                className="score-label"
                style={{ color: getStatusColor(analysisResults.status) }}
              >
                {getStatusLabel(analysisResults.status)}
              </div>
            </div>

            <div className="confidence-level">
              <h3>Confidence Level</h3>
              <div className="confidence-bar">
                <div
                  className="confidence-fill"
                  style={{
                    width: `${analysisResults.authenticity}%`,
                    backgroundColor: getStatusColor(analysisResults.status)
                  }}
                ></div>
              </div>
              <div className="confidence-text">
                {analysisResults.authenticity >= 90 && 'Very High Confidence'}
                {analysisResults.authenticity >= 70 && analysisResults.authenticity < 90 && 'High Confidence'}
                {analysisResults.authenticity >= 50 && analysisResults.authenticity < 70 && 'Medium Confidence'}
                {analysisResults.authenticity < 50 && 'Low Confidence'}
              </div>
            </div>

            <div className="recommendation">
              <h3>Recommendation</h3>
              <p>
                {analysisResults.authenticity >= 80
                  ? 'This media appears to be authentic. No expert review required.'
                  : analysisResults.authenticity >= 60
                  ? 'This media shows some inconsistencies. Consider expert verification.'
                  : 'This media shows significant signs of manipulation. Expert review recommended.'
                }
              </p>
              {analysisResults.authenticity < 70 && (
                <button
                  onClick={() => setCurrentPage('expert')}
                  className="btn-primary"
                  style={{marginTop: '1rem'}}
                >
                  Request Expert Review
                </button>
              )}
            </div>
          </div>

          <div className="results-card">
            <h2>Detailed Analysis</h2>

            <div className="detailed-metrics">
              <h3>Technical Analysis</h3>
              {analysisResults.metrics.map((metric, index) => (
                <div key={index} className="metric-detailed">
                  <div className="metric-header">
                    <span className="metric-name">{metric.name}</span>
                    <span className="metric-value">{metric.value}%</span>
                  </div>
                  <div className="metric-bar-detailed">
                    <div
                      className="metric-fill-detailed"
                      style={{
                        width: `${metric.value}%`,
                        backgroundColor: metric.value >= 80 ? '#27ae60' : metric.value >= 60 ? '#f39c12' : '#e74c3c'
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="analysis-actions">
              <button className="btn-primary">Download Full Report</button>
              <button
                onClick={() => setCurrentPage('scan')}
                className="btn-outline"
              >
                Analyze Another File
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // 6. EXPERT PAGE (Human Expert Verification)
  const ExpertPage = () => (
    <div className="expert-verification">
      <div className="verification-header">
        <h1>Human Expert Verification</h1>
        <p>Your submission is being reviewed by certified deepfake detection experts.</p>
      </div>

      <div className="verification-content">
        <div className="media-under-review">
          <h2>Media Under Review</h2>
          <div className="media-status">
            <div className="status-badge">
              <span className="status-real">REAL - 94%</span>
            </div>
          </div>
        </div>

        <div className="review-status">
          <h2>Review Status</h2>

          <div className="status-grid">
            <div className="status-item">
              <div className="status-label">Queue Position</div>
              <div className="status-value">#3</div>
            </div>
            <div className="status-item">
              <div className="status-label">Estimated Wait</div>
              <div className="status-value">15-20 min</div>
            </div>
            <div className="status-item">
              <div className="status-label">Submitted</div>
              <div className="status-value">2.34 PM</div>
            </div>
          </div>

          <div className="progress-section">
            <div className="progress-header">
              <span>Overall Progress</span>
              <span>35%</span>
            </div>
            <div className="progress-bar-verification">
              <div className="progress-fill" style={{width: '35%'}}></div>
            </div>
          </div>
        </div>

        <div className="expert-assigned">
          <h3>Assigned Expert</h3>
          <div className="expert-card">
            <div className="expert-avatar">SC</div>
            <div className="expert-info">
              <div className="expert-name">Dr. Sarah Chen</div>
              <div className="expert-role">Computer Vision Specialist</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  // 7. FLOW PAGE (AI Preliminary Assessment)
  const FlowPage = () => (
    <div className="ai-preliminary">
      <div className="assessment-header">
        <h1>AI Preliminary Assessment</h1>
        <div className="confidence-score">
          <div className="score-display-low">6.2%</div>
          <div className="score-label-low">SLSPECOUS</div>
        </div>
      </div>

      <div className="assessment-content">
        <div className="detection-status">
          <h3>Low Confidence Detection</h3>
          <p>
            The AI detected patterns that suggest possible manipulation,
            but confidence is below the threshold for automatic classification.
          </p>
        </div>

        <div className="assigned-experts">
          <h3>Assigned Experts</h3>
          <div className="experts-list">
            <div className="expert-card">
              <div className="expert-info">
                <div className="expert-name">Dr. Sarah Chen</div>
                <div className="expert-role">Computer Vision Specialist</div>
                <div className="expert-tag">[Reviewer]</div>
              </div>
            </div>
            <div className="expert-card">
              <div className="expert-info">
                <div className="expert-name">Prof. Michael Torres</div>
                <div className="expert-role">Forensics Expert</div>
                <div className="expert-tag">[Daverse]</div>
              </div>
            </div>
          </div>
        </div>

        <div className="expert-review-info">
          <h3>Why Expert Review?</h3>
          <p>
            AI detection is highly accurate, but human experts provide essential
            verification for edge cases and continuously improve our models.
          </p>
          <ul className="benefits-list">
            <li>Validate AI predictions</li>
            <li>Carbon status manipulations</li>
            <li>Improve future detection</li>
          </ul>
        </div>

        <div className="notification-section">
          <button className="btn-primary">Get Email Notification</button>
        </div>
      </div>
    </div>
  )

  // 8. USER SIGN UP PAGE
  const UserSignUpPage = () => {
    const [formData, setFormData] = useState({
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
    })

    const handleSubmit = (e) => {
      e.preventDefault()
      // Handle sign up logic here
      setUser(formData)
      setCurrentPage('dashboard')
    }

    return (
      <div className="auth-container">
        <div className="auth-card">
          <h1>Create Your Account</h1>
          <p className="auth-subtitle">Join thousands of users protecting themselves from synthetic media</p>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                placeholder="Create a password"
                required
              />
            </div>

            <div className="form-group">
              <label>Confirm Password</label>
              <input
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                placeholder="Confirm your password"
                required
              />
            </div>

            <button type="submit" className="btn-primary large full-width">
              Create Account
            </button>
          </form>

          <div className="auth-footer">
            <p>Already have an account? <button onClick={() => setCurrentPage('dashboard')} className="text-link">Sign In</button></p>
          </div>
        </div>
      </div>
    )
  }

  // 9. EXPERT APPLY PAGE
  const ExpertApplyPage = () => {
    const handleSubmit = (e) => {
      e.preventDefault()
      // Handle expert application logic here
      alert('Application submitted successfully! We will review your application.')
      setCurrentPage('expert-dashboard')
    }

    return (
      <div className="auth-container">
        <div className="auth-card">
          <h1>Apply as Expert</h1>
          <p className="auth-subtitle">Join our team of certified deepfake detection specialists</p>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                value={expertApplication.name}
                onChange={(e) => setExpertApplication({...expertApplication, name: e.target.value})}
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                value={expertApplication.email}
                onChange={(e) => setExpertApplication({...expertApplication, email: e.target.value})}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label>Specialization</label>
              <select
                value={expertApplication.specialization}
                onChange={(e) => setExpertApplication({...expertApplication, specialization: e.target.value})}
                required
              >
                <option value="">Select your specialization</option>
                <option value="computer-vision">Computer Vision</option>
                <option value="forensics">Digital Forensics</option>
                <option value="audio-analysis">Audio Analysis</option>
                <option value="facial-analysis">Facial Analysis</option>
              </select>
            </div>

            <div className="form-group">
              <label>Years of Experience</label>
              <input
                type="number"
                value={expertApplication.experience}
                onChange={(e) => setExpertApplication({...expertApplication, experience: e.target.value})}
                placeholder="Years of relevant experience"
                min="1"
                required
              />
            </div>

            <div className="form-group">
              <label>Portfolio/LinkedIn</label>
              <input
                type="url"
                value={expertApplication.portfolio}
                onChange={(e) => setExpertApplication({...expertApplication, portfolio: e.target.value})}
                placeholder="Link to your portfolio or LinkedIn"
                required
              />
            </div>

            <button type="submit" className="btn-primary large full-width">
              Submit Application
            </button>
          </form>
        </div>
      </div>
    )
  }

  // 10. EXPERT DASHBOARD PAGE
  const ExpertDashboardPage = () => (
    <div className="expert-dashboard">
      <div className="dashboard-header">
        <h1>Expert Dashboard</h1>
        <p>Manage your expert reviews and cases</p>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h2>Pending Reviews</h2>
          <div className="reviews-list">
            <div className="review-item">
              <div className="review-info">
                <h3>Case #12345</h3>
                <p>Political speech video • 2.3MB</p>
                <span className="priority high">High Priority</span>
              </div>
              <button className="btn-primary">Start Review</button>
            </div>
            <div className="review-item">
              <div className="review-info">
                <h3>Case #12346</h3>
                <p>Celebrity interview • 5.7MB</p>
                <span className="priority medium">Medium Priority</span>
              </div>
              <button className="btn-primary">Start Review</button>
            </div>
          </div>
        </div>

        <div className="dashboard-card">
          <h2>Expert Statistics</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">47</div>
              <div className="stat-label">Total Reviews</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">12</div>
              <div className="stat-label">Pending</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">92%</div>
              <div className="stat-label">Accuracy</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">4.8</div>
              <div className="stat-label">Avg Rating</div>
            </div>
          </div>

          <div className="recent-activity">
            <h3>Recent Activity</h3>
            <div className="activity-list">
              <div className="activity-item">
                <span className="activity-text">Completed review for Case #12344</span>
                <span className="activity-time">2 hours ago</span>
              </div>
              <div className="activity-item">
                <span className="activity-text">New case assigned: #12346</span>
                <span className="activity-time">5 hours ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  // Main Render Function
  return (
    <div className="app">
      <Navigation />
      {currentPage === 'landing' && <LandingPage />}
      {currentPage === 'demo' && <DemoPage />}
      {currentPage === 'dashboard' && <DashboardPage />}
      {currentPage === 'scan' && <ScanPage />}
      {currentPage === 'results' && <ResultsPage />}
      {currentPage === 'expert' && <ExpertPage />}
      {currentPage === 'flow' && <FlowPage />}
      {currentPage === 'user-signup' && <UserSignUpPage />}
      {currentPage === 'expert-apply' && <ExpertApplyPage />}
      {currentPage === 'expert-dashboard' && <ExpertDashboardPage />}
    </div>
  )
}

export default App