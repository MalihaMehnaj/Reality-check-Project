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