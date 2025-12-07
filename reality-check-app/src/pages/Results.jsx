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