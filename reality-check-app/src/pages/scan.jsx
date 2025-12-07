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