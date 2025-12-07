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
