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