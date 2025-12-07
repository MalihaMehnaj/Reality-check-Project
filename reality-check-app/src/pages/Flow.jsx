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