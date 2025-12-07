import { useState } from 'react';
import './Dashboard.css';

function Dashboard() {
  const [recentAnalyses] = useState([
    { name: 'Interview_video.mp4', time: '2 hours ago', status: 'Complete', score: 94 },
    { name: 'news_segment.mp4', time: '5 hours ago', status: 'Expert Review', score: 45 },
    { name: 'social_post.jpg', time: '1 day ago', status: 'Complete', score: 88 }
  ]);

  return (
    <div className="dashboard-container">
      {/* Navigation */}
      <nav className="dashboard-nav">
        <div className="nav-brand">
          <span className="brand-text">RealityCheck</span>
        </div>
        <div className="nav-links">
          <a href="#landing" className="nav-link">Landing</a>
          <a href="#demo" className="nav-link">Demo</a>
          <a href="#dashboard" className="nav-link active">Dashboard</a>
          <a href="#scan" className="nav-link">Scan</a>
          <a href="#results" className="nav-link">Results</a>
          <a href="#expert" className="nav-link">Expert</a>
          <a href="#flow" className="nav-link">Flow</a>
          <div className="nav-actions">
            <button className="btn-outline">User Sign Up</button>
            <button className="btn-outline">Expert Apply</button>
            <button className="btn-outline">Expert Dashboard</button>
          </div>
        </div>
      </nav>

      <div className="dashboard-content">
        {/* Left Panel - How It Works */}
        <div className="left-panel">
          <section className="how-it-works-panel">
            <h1>How It Works</h1>

            <div className="process-steps">
              <div className="process-step">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h3>Upload Media</h3>
                  <p>Submit your video or image file for analysis</p>
                </div>
              </div>

              <div className="process-step">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h3>AI Processing</h3>
                  <p>Our neural network analyzes lighting, motion, and audio patterns</p>
                </div>
              </div>

              <div className="process-step">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h3>Get Results</h3>
                  <p>Receive an authenticity score with detailed breakdown</p>
                </div>
              </div>

              <div className="process-step">
                <div className="step-number">4</div>
                <div className="step-content">
                  <h3>Expert Review</h3>
                  <p>Low confidence cases are verified by human experts</p>
                </div>
              </div>
            </div>

            <div className="recent-analyses">
              <h2>Recent Analyses</h2>
              <div className="analyses-list">
                {recentAnalyses.map((analysis, index) => (
                  <div key={index} className="analysis-item">
                    <div className="analysis-info">
                      <span className="analysis-name">{analysis.name}</span>
                      <span className="analysis-time">{analysis.time}</span>
                    </div>
                    <div className="analysis-status">
                      <span className={`status ${analysis.status.toLowerCase().replace(' ', '-')}`}>
                        {analysis.status}
                      </span>
                      <span className={`score ${analysis.score > 70 ? 'high' : analysis.score > 40 ? 'medium' : 'low'}`}>
                        {analysis.score}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="help-section">
              <h3>Need Help?</h3>
              <p>View our documentation for detailed information about detection methods.</p>
              <button className="btn-primary">View Documentation</button>
            </div>
          </section>
        </div>

        {/* Right Panel - Upload & Stats */}
        <div className="right-panel">
          <section className="upload-panel">
            <h1>Detection Dashboard</h1>
            <p>Upload media files for AI-powered deepfake analysis</p>

            <div className="version-info">
              <span className="version">1.0.1</span>
              <span className="dataflow">Dataflow</span>
            </div>

            <div className="upload-area">
              <div className="upload-box">
                <div className="upload-icon">📁</div>
                <h3>Drag & drop your media file here</h3>
                <p>or click to browse • Supports video & image files</p>
                <button className="btn-primary large">Browse Files</button>
              </div>
            </div>

            <div className="statistics">
              <h2>Your Statistics</h2>
              <div className="stats-grid">
                <div className="stat-card">
                  <span className="stat-value">127</span>
                  <span className="stat-label">Total Analyses</span>
                </div>
                <div className="stat-card authentic">
                  <span className="stat-value">89</span>
                  <span className="stat-label">Authentic</span>
                </div>
                <div className="stat-card suspicious">
                  <span className="stat-value">38</span>
                  <span className="stat-label">Suspicious</span>
                </div>
              </div>
            </div>

            <div className="quick-actions">
              <h3>Quick Actions</h3>
              <div className="action-buttons">
                <button className="btn-outline">New Analysis</button>
                <button className="btn-outline">View History</button>
                <button className="btn-outline">Export Reports</button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;