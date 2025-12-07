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