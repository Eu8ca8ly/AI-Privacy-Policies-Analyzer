import React, { useState, useEffect } from 'react';
import './AIAnalysis.css';

function AIAnalysis({ 
  appName, 
  onBack, 
  onPersonalize 
}) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [extractedInfo, setExtractedInfo] = useState({
    collects: [],
    uses: [],
    storage: [],
    sharesWith: []
  });
  const [generalRisks, setGeneralRisks] = useState([]);

  useEffect(() => {
    fetchAnalysisData();
  }, [appName]);

  const fetchAnalysisData = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await fetch('http://localhost:5004/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          app_name: appName
        })
      });

      const data = await response.json();
      
      if (data.success) {
        setExtractedInfo(data.extractedInfo);
        setGeneralRisks(data.generalRisks);
      } else {
        setError(data.error || 'AI analysis failed');
      }
    } catch (err) {
      console.error('API request error:', err);
      setError('Cannot connect to analysis service. Please check if backend is running.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="ai-analysis loading">
        <div className="analysis-header">
          <button className="back-button" onClick={onBack}>
            <svg className="back-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M15.8334 10H4.16675M4.16675 10L10.0001 4.16669M4.16675 10L10.0001 15.8334" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Back to Policy
          </button>
          <div className="header-content">
            <h2>AI Privacy Analysis</h2>
            <div className="app-badge">{appName}</div>
          </div>
        </div>
        <div className="loading-content">
          <div className="spinner">
            <div className="spinner-circle"></div>
            <div className="spinner-circle"></div>
            <div className="spinner-circle"></div>
          </div>
          <p className="loading-text">AI is analyzing {appName}'s privacy policy...</p>
          <p className="loading-subtext">This may take a few seconds</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="ai-analysis">
        <div className="analysis-header">
          <button className="back-button" onClick={onBack}>
            <svg className="back-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M15.8334 10H4.16675M4.16675 10L10.0001 4.16669M4.16675 10L10.0001 15.8334" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Back to Policy
          </button>
          <div className="header-content">
            <h2>AI Privacy Analysis</h2>
          </div>
        </div>
        <div className="error-content">
          <svg className="error-icon" width="48" height="48" viewBox="0 0 48 48" fill="none">
            <path d="M24 44C35.0457 44 44 35.0457 44 24C44 12.9543 35.0457 4 24 4C12.9543 4 4 12.9543 4 24C4 35.0457 12.9543 44 24 44Z" stroke="currentColor" strokeWidth="2"/>
            <path d="M24 16V28" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <path d="M24 32H24.02" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <h3 className="error-title">Analysis Failed</h3>
          <p className="error-message">{error}</p>
          <div className="error-actions">
            <button className="retry-btn" onClick={fetchAnalysisData}>
              <svg className="retry-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M3.3335 3.33331V7.49998H7.50016M16.6668 16.6666V12.5H12.5002M3.3335 7.49998C3.3335 12.5 7.50016 16.6666 12.5002 16.6666C14.2418 16.6666 15.843 16.0434 17.0949 15M7.50016 3.33331H3.3335M3.3335 3.33331L7.26909 7.2689" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Try Again
            </button>
            <button className="back-btn" onClick={onBack}>
              Return to Policy
            </button>
          </div>
          <div className="error-tips">
            <h4 className="tips-title">Troubleshooting Tips</h4>
            <ul className="tips-list">
              <li className="tip-item">Ensure backend server is running on http://localhost:5004</li>
              <li className="tip-item">Check if the privacy policy file exists in backend/uploads/policies/</li>
              <li className="tip-item">Verify your API key is valid</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="ai-analysis">
      <div className="analysis-header">
        <button className="back-button" onClick={onBack}>
          <svg className="back-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M15.8334 10H4.16675M4.16675 10L10.0001 4.16669M4.16675 10L10.0001 15.8334" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Back to Policy
        </button>
        <div className="header-content">
          <h2>AI Privacy Analysis</h2>
          <div className="app-badge">{appName}</div>
        </div>
      </div>
      
      <div className="analysis-content">
        <section className="extracted-section">
          <div className="section-header">
            <div className="section-title-row">
              <div className="section-number">01</div>
              <h3 className="section-title">Summary Analysis</h3>
            </div>
            <span className="analysis-time">Generated just now</span>
          </div>
          
          <div className="info-grid">
            <div className="info-card">
              <div className="info-card-header">
                <svg className="info-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 8V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 16H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <h4>Data Collection</h4>
              </div>
              <ul className="info-list">
                {extractedInfo.collects.map((item, index) => (
                  <li key={index} className="info-item">
                    <svg className="item-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="8" r="2" fill="currentColor"/>
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="info-card">
              <div className="info-card-header">
                <svg className="info-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M20 7H4C2.89543 7 2 7.89543 2 9V19C2 20.1046 2.89543 21 4 21H20C21.1046 21 22 20.1046 22 19V9C22 7.89543 21.1046 7 20 7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M16 21V5C16 4.46957 15.7893 3.96086 15.4142 3.58579C15.0391 3.21071 14.5304 3 14 3H10C9.46957 3 8.96086 3.21071 8.58579 3.58579C8.21071 3.96086 8 4.46957 8 5V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <h4>Data Usage</h4>
              </div>
              <ul className="info-list">
                {extractedInfo.uses.map((item, index) => (
                  <li key={index} className="info-item">
                    <svg className="item-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="8" r="2" fill="currentColor"/>
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="info-card">
              <div className="info-card-header">
                <svg className="info-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <h4>Data Storage</h4>
              </div>
              <ul className="info-list">
                {extractedInfo.storage.map((item, index) => (
                  <li key={index} className="info-item">
                    <svg className="storage-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="M8 4V8L10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="info-card">
              <div className="info-card-header">
                <svg className="info-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <h4>Data Sharing</h4>
              </div>
              <ul className="info-list">
                {extractedInfo.sharesWith.map((item, index) => (
                  <li key={index} className="info-item">
                    <svg className="item-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="8" r="2" fill="currentColor"/>
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        
        <section className="risks-section">
          <div className="section-header">
            <div className="section-title-row">
              <div className="section-number">02</div>
              <h3 className="section-title">Risk Assessment</h3>
            </div>
            <div className="risk-count">
              <span className="count-number">{generalRisks.length}</span>
              <span className="count-label">Risks Identified</span>
            </div>
          </div>
          
          <div className="risks-list">
            {generalRisks.map((risk, index) => (
              <div key={index} className={`risk-card severity-${risk.severity || 'medium'}`}>
                <div className="risk-header">
                  <div className="risk-number">#{String(index + 1).padStart(2, '0')}</div>
                  <div className="risk-title-content">
                    <h4 className="risk-title">{risk.title}</h4>
                    <span className={`risk-badge ${risk.severity || 'medium'}`}>
                      {risk.severity === 'high' ? 'High Risk' : 
                       risk.severity === 'medium' ? 'Medium Risk' :
                       risk.severity === 'low' ? 'Low Risk' : 'Medium Risk'
                      }
                    </span>
                  </div>
                </div>
                
                <div className="risk-description">
                  <p>{risk.description}</p>
                </div>
                
                <div className="risk-details">
                  <div className="detail">
                    <div className="detail-label">
                      <svg className="detail-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5"/>
                        <path d="M8 5V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                        <path d="M8 11H8.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                      Reason:
                    </div>
                    <span className="detail-value">{risk.reason}</span>
                  </div>
                  <div className="detail">
                    <div className="detail-label">
                      <svg className="detail-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14Z" stroke="currentColor" strokeWidth="1.5"/>
                        <path d="M8 5V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                        <path d="M8 12H8.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                      Recommendation:
                    </div>
                    <span className="detail-value">{risk.suggestion}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
      
      <div className="analysis-footer">
        <div className="ai-disclaimer">
          <div className="disclaimer-header">
            <svg className="disclaimer-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M10 18C14.4183 18 18 14.4183 18 10C18 5.58172 14.4183 2 10 2C5.58172 2 2 5.58172 2 10C2 14.4183 5.58172 18 10 18Z" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M10 13H10.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M10 7V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span>AI Analysis Disclaimer</span>
          </div>
          <p className="disclaimer-text">This analysis is generated by AI and is for informational purposes only.</p>
          <p className="disclaimer-text">For legal advice, please consult with a qualified attorney.</p>
        </div>
        
        <button className="personalize-btn" onClick={onPersonalize}>
          Get Personalized Report
          <svg className="btn-arrow" width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M4.16675 10H15.8334M15.8334 10L10.0001 4.16669M15.8334 10L10.0001 15.8334" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
}

export default AIAnalysis;