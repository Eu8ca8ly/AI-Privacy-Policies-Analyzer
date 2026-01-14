import React, { useState, useEffect } from 'react';
import './ReportView.css';

function ReportView({ 
  region = 'Japan', 
  preferences = ['Photo', 'Chat'],
  onBack,
  onNewAnalysis 
}) {
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedRisk, setSelectedRisk] = useState(0);

  // Mock AI analysis report data
  const generateMockReport = () => {
    const regionLaws = {
      'Japan': {
        lawName: 'Personal Information Protection Act (PIPA)',
        authority: 'Personal Information Protection Commission',
        keyPoints: [
          'Clear purpose required for data collection',
          'User consent needed for cross-border transfers',
          'Right to request data deletion'
        ]
      },
      'Euro': {
        lawName: 'General Data Protection Regulation (GDPR)',
        authority: 'European Data Protection Board',
        keyPoints: [
          'Data protection by design and by default',
          '72-hour data breach notification',
          'Right to be forgotten'
        ]
      },
      'California': {
        lawName: 'California Consumer Privacy Act (CCPA)',
        authority: 'California Department of Justice',
        keyPoints: [
          'Consumer right to know',
          'Right to delete',
          'Opt-out of data sales'
        ]
      }
    };

    const preferenceRisks = {
      'Photo': {
        title: 'Photo Metadata Leakage Risk',
        severity: 'high',
        description: 'Photos you upload may contain hidden metadata (EXIF data) that reveals information about the shooting time and location',
        regionSpecific: {
          'Japan': 'Japanese law treats photo metadata as sensitive information requiring separate consent for collection',
          'Euro': 'GDPR considers biometric data (including facial features) as special category data',
          'California': 'CCPA requires disclosure of collected personal information categories, including photo metadata'
        },
        impact: 'High - May lead to identity theft, location tracking, privacy violations',
        recommendations: [
          'Remove metadata using photo editing tools before uploading',
          'Disable photo location tagging in app settings',
          'Avoid uploading photos containing sensitive information'
        ],
        relatedRights: ['Right to know', 'Right to delete']
      },
      'Chat': {
        title: 'Chat Record Access Risk by Authorities',
        severity: 'medium',
        description: 'Your chat records may be accessed by law enforcement or third parties, especially when encryption is insufficient',
        regionSpecific: {
          'Japan': 'Under the Communications Secrecy Protection Act, service providers must cooperate with law enforcement investigations',
          'Euro': 'GDPR requires end-to-end encryption, but law enforcement access may still be possible through backdoors',
          'California': 'CCPA does not protect communication content from law enforcement access'
        },
        impact: 'Medium - May lead to communication content leakage, affecting privacy and freedom of expression',
        recommendations: [
          'Use chat applications with end-to-end encryption',
          'Regularly clean chat history',
          'Avoid sharing sensitive personal information in chats'
        ],
        relatedRights: ['Right to confidentiality', 'Right to delete']
      },
      'Post': {
        title: 'Content Permanence and Spread Risk',
        severity: 'medium',
        description: 'Content you post may be screenshotted, forwarded, saved, and may continue to circulate even after deletion',
        regionSpecific: {
          'Japan': 'According to the Personal Information Protection Act, forwarding others\' private information may be illegal',
          'Euro': 'GDPR provides the right to be forgotten, but actual enforcement is difficult',
          'California': 'CCPA does not cover control over social media content dissemination'
        },
        impact: 'Medium - May lead to reputation damage, cyberbullying, long-term digital footprint',
        recommendations: [
          'Consider long-term implications before posting',
          'Use privacy settings to limit visibility',
          'Regularly clean historical posted content'
        ],
        relatedRights: ['Right to be forgotten', 'Right to modify']
      }
    };

    // Generate risk analysis based on user preferences
    const personalizedRisks = preferences
      .map(pref => preferenceRisks[pref])
      .filter(Boolean);

    // Calculate overall risk score
    const riskScore = calculateRiskScore(personalizedRisks);
    
    return {
      timestamp: new Date().toLocaleString(),
      region: region,
      regionInfo: regionLaws[region] || regionLaws['Japan'],
      preferences: preferences,
      riskAnalysis: personalizedRisks,
      overallRisk: {
        score: riskScore,
        level: getRiskLevel(riskScore),
        summary: generateRiskSummary(personalizedRisks, region)
      },
      recommendations: generateOverallRecommendations(personalizedRisks),
      actionPlan: generateActionPlan(personalizedRisks)
    };
  };

  // Helper functions
  const calculateRiskScore = (risks) => {
    const severityScores = { high: 10, medium: 5, low: 2 };
    const totalScore = risks.reduce((sum, risk) => sum + severityScores[risk.severity], 0);
    return Math.min(100, Math.round((totalScore / (risks.length * 10)) * 100));
  };

  const getRiskLevel = (score) => {
    if (score >= 70) return { level: 'High Risk', color: '#ef4444' };
    if (score >= 40) return { level: 'Medium Risk', color: '#f59e0b' };
    return { level: 'Low Risk', color: '#10b981' };
  };

  const generateRiskSummary = (risks, region) => {
    const highRiskCount = risks.filter(r => r.severity === 'high').length;
    if (highRiskCount > 0) {
      return `Your usage habits in ${region} include ${highRiskCount} high-risk items that require immediate attention`;
    }
    return `Your privacy risk is generally controllable, but there is still room for improvement`;
  };

  const generateOverallRecommendations = (risks) => {
    const allRecs = risks.flatMap(r => r.recommendations);
    const uniqueRecs = [...new Set(allRecs)];
    return uniqueRecs.slice(0, 5); // Return top 5 recommendations
  };

  const generateActionPlan = (risks) => {
    return risks.map(risk => ({
      risk: risk.title,
      priority: risk.severity === 'high' ? 'Immediate Action' : 'Priority Action',
      actions: risk.recommendations.slice(0, 2)
    }));
  };

  // Simulate data loading
  useEffect(() => {
    setTimeout(() => {
      setReportData(generateMockReport());
      setLoading(false);
    }, 1500); // Simulate 1.5 seconds of AI analysis time
  }, [region, preferences]);

  if (loading) {
    return (
      <div className="report-loading">
        <div className="loading-content">
          <div className="loading-spinner">
            <div className="spinner-circle"></div>
            <div className="spinner-circle"></div>
            <div className="spinner-circle"></div>
          </div>
          <h2 className="loading-title">AI is analyzing your privacy risks...</h2>
          <div className="loading-progress">
            <div className="progress-bar">
              <div className="progress-fill"></div>
            </div>
            <p className="progress-text">Analyzing {preferences.length} usage preferences under {region} laws</p>
          </div>
          <div className="loading-details">
            <div className="detail-item">
              <svg className="detail-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 18C14.4183 18 18 14.4183 18 10C18 5.58172 14.4183 2 10 2C5.58172 2 2 5.58172 2 10C2 14.4183 5.58172 18 10 18Z" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M10 13H10.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M10 7V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <span>Region: {region}</span>
            </div>
            <div className="detail-item">
              <svg className="detail-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M13 2H7C5.89543 2 5 2.89543 5 4V18C5 19.1046 5.89543 20 7 20H13C14.1046 20 15 19.1046 15 18V4C15 2.89543 14.1046 2 13 2Z" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M10 16H10.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <span>Preferences: {preferences.join(', ')}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!reportData) return null;

  return (
    <div className="report-container">
      {/* Report Header */}
      <div className="report-header">
        <div className="header-left">
          <button className="back-button" onClick={onBack}>
            <svg className="back-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M15.8334 10H4.16675M4.16675 10L10.0001 4.16669M4.16675 10L10.0001 15.8334" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Back to Analysis
          </button>
          <div className="header-title">
            <h1 className="main-title">Personalized Privacy Risk Report</h1>
            <p className="subtitle">AI-generated analysis based on your region and usage preferences</p>
          </div>
        </div>
        <div className="header-right">
          <div className="report-meta">
            <div className="meta-item">
              <svg className="meta-icon" width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M9 16C12.866 16 16 12.866 16 9C16 5.13401 12.866 2 9 2C5.13401 2 2 5.13401 2 9C2 12.866 5.13401 16 9 16Z" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M9 5V9L11 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              {reportData.timestamp}
            </div>
            <div className="meta-item">
              <svg className="meta-icon" width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M5 2H13C14.1046 2 15 2.89543 15 4V14C15 15.1046 14.1046 16 13 16H5C3.89543 16 3 15.1046 3 14V4C3 2.89543 3.89543 2 5 2Z" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M6 5H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              Report ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}
            </div>
          </div>
        </div>
      </div>

      {/* Report Overview */}
      <section className="report-overview">
        <div className="overview-card">
          <div className="overview-header">
            <div className="section-title-row">
              <div className="section-number">01</div>
              <h2 className="section-title">Report Overview</h2>
            </div>
            <div className="overview-actions">
              <button className="action-btn print" onClick={() => window.print()}>
                <svg className="action-icon" width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M14 4H4C2.89543 4 2 4.89543 2 6V12C2 13.1046 2.89543 14 4 14H14C15.1046 14 16 13.1046 16 12V6C16 4.89543 15.1046 4 14 4Z" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M14 7H4V11H14V7Z" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M12 14V16H6V14" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
                Print Report
              </button>
              <button className="action-btn refresh" onClick={onNewAnalysis}>
                <svg className="action-icon" width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M3.3335 3.33331V7.49998H7.50016M16.6668 16.6666V12.5H12.5002M3.3335 7.49998C3.3335 12.5 7.50016 16.6666 12.5002 16.6666C14.2418 16.6666 15.843 16.0434 17.0949 15M7.50016 3.33331H3.3335M3.3335 3.33331L7.26909 7.2689" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Re-analyze
              </button>
            </div>
          </div>
          
          <div className="overview-content">
            <div className="overview-item">
              <div className="item-label">Analysis Region</div>
              <div className="item-value">{reportData.region}</div>
              <div className="item-description">{reportData.regionInfo.lawName}</div>
            </div>
            
            <div className="overview-item">
              <div className="item-label">Usage Preferences</div>
              <div className="item-value">{reportData.preferences.length}</div>
              <div className="item-tags">
                {reportData.preferences.map((pref, index) => (
                  <span key={index} className="pref-tag">
                    <svg className="pref-icon" width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <circle cx="7" cy="7" r="3" fill="currentColor"/>
                    </svg>
                    {pref}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="overview-item">
              <div className="item-label">Overall Risk</div>
              <div 
                className="risk-score" 
                style={{ color: reportData.overallRisk.level.color }}
              >
                {reportData.overallRisk.score}/100
              </div>
              <div 
                className="risk-level"
                style={{ backgroundColor: reportData.overallRisk.level.color }}
              >
                {reportData.overallRisk.level.level}
              </div>
            </div>
            
            <div className="overview-item">
              <div className="item-label">Risks Identified</div>
              <div className="item-value">{reportData.riskAnalysis.length}</div>
              <div className="risk-breakdown">
                <span className="risk-high">High: {reportData.riskAnalysis.filter(r => r.severity === 'high').length}</span>
                <span className="risk-medium">Medium: {reportData.riskAnalysis.filter(r => r.severity === 'medium').length}</span>
                <span className="risk-low">Low: {reportData.riskAnalysis.filter(r => r.severity === 'low').length}</span>
              </div>
            </div>
          </div>
          
          <div className="overview-summary">
            <h3 className="summary-title">Analysis Summary</h3>
            <p className="summary-text">{reportData.overallRisk.summary}</p>
          </div>
        </div>
      </section>

      {/* Detailed Risk Analysis */}
      <section className="detailed-analysis">
        <div className="section-header">
          <div className="section-title-row">
            <div className="section-number">02</div>
            <h2 className="section-title">Detailed Risk Analysis</h2>
          </div>
          <div className="risk-count">
            <span className="count-number">{reportData.riskAnalysis.length}</span>
            <span className="count-label">Risks Identified</span>
          </div>
        </div>
        
        <div className="analysis-content">
          {/* Risk Navigation */}
          <div className="risk-navigation">
            {reportData.riskAnalysis.map((risk, index) => (
              <button
                key={index}
                className={`risk-nav-item ${selectedRisk === index ? 'active' : ''} severity-${risk.severity}`}
                onClick={() => setSelectedRisk(index)}
              >
                <div className="nav-number">{String(index + 1).padStart(2, '0')}</div>
                <div className="nav-title">{risk.title}</div>
                <div className={`nav-severity severity-${risk.severity}`}>
                  {risk.severity === 'high' ? 'High Risk' : 
                   risk.severity === 'medium' ? 'Medium Risk' : 'Low Risk'}
                </div>
              </button>
            ))}
          </div>
          
          {/* Risk Details */}
          {reportData.riskAnalysis.map((risk, index) => (
            <div 
              key={index} 
              className={`risk-detail ${selectedRisk === index ? 'active' : ''}`}
            >
              {selectedRisk === index && (
                <>
                  <div className="risk-header">
                    <div className="risk-title-section">
                      <h3 className="risk-title">{risk.title}</h3>
                      <div className={`risk-badge severity-${risk.severity}`}>
                        {risk.severity === 'high' ? 'Requires Immediate Attention' : 
                         risk.severity === 'medium' ? 'Priority Action Recommended' : 'Monitor Closely'}
                      </div>
                    </div>
                    <div className="risk-meta">
                      <div className="meta-item">
                        <svg className="meta-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14Z" stroke="currentColor" strokeWidth="1.5"/>
                          <path d="M8 5V8L10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                        </svg>
                        Updated: {new Date().toLocaleDateString()}
                      </div>
                      <div className="meta-item">
                        <svg className="meta-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M13 2H3C1.89543 2 1 2.89543 1 4V12C1 13.1046 1.89543 14 3 14H13C14.1046 14 15 13.1046 15 12V4C15 2.89543 14.1046 2 13 2Z" stroke="currentColor" strokeWidth="1.5"/>
                          <path d="M4 6H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                        </svg>
                        Related Rights: {risk.relatedRights.join(', ')}
                      </div>
                    </div>
                  </div>
                  
                  <div className="risk-content">
                    <div className="content-section">
                      <h4 className="content-title">Risk Description</h4>
                      <p className="content-text">{risk.description}</p>
                    </div>
                    
                    <div className="content-section">
                      <h4 className="content-title">Region-Specific Analysis</h4>
                      <div className="region-analysis">
                        <div className="region-card">
                          <div className="region-header">
                            <svg className="region-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                              <path d="M10 18C14.4183 18 18 14.4183 18 10C18 5.58172 14.4183 2 10 2C5.58172 2 2 5.58172 2 10C2 14.4183 5.58172 18 10 18Z" stroke="currentColor" strokeWidth="1.5"/>
                              <path d="M10 13H10.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                              <path d="M10 7V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                            </svg>
                            <h5 className="region-title">{reportData.region} Legal Impact</h5>
                          </div>
                          <p className="region-text">{risk.regionSpecific[reportData.region]}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="content-section">
                      <h4 className="content-title">Impact Assessment</h4>
                      <div className="impact-assessment">
                        <div className="impact-level">
                          <span className="impact-label">Impact Level:</span>
                          <span className="impact-value">{risk.impact}</span>
                        </div>
                        <div className="impact-description">
                          Potential consequences include personal privacy leakage, data misuse, and other risks
                        </div>
                      </div>
                    </div>
                    
                    <div className="content-section">
                      <h4 className="content-title">Protection Recommendations</h4>
                      <div className="recommendations-list">
                        {risk.recommendations.map((rec, recIndex) => (
                          <div key={recIndex} className="recommendation-item">
                            <div className="rec-number">{String(recIndex + 1).padStart(2, '0')}</div>
                            <div className="rec-content">{rec}</div>
                            <div className="rec-priority">
                              {recIndex === 0 ? 'Priority Implementation' : 'Recommended Implementation'}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="content-section">
                      <h4 className="content-title">Legal Basis</h4>
                      <div className="legal-basis">
                        <div className="law-item">
                          <div className="law-name">{reportData.regionInfo.lawName}</div>
                          <div className="law-authority">{reportData.regionInfo.authority}</div>
                          <ul className="law-points">
                            {reportData.regionInfo.keyPoints.map((point, pointIndex) => (
                              <li key={pointIndex} className="law-point">
                                <svg className="point-icon" width="12" height="12" viewBox="0 0 12 12" fill="none">
                                  <circle cx="6" cy="6" r="2" fill="currentColor"/>
                                </svg>
                                {point}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Action Plan */}
      <section className="action-plan">
        <div className="section-header">
          <div className="section-title-row">
            <div className="section-number">03</div>
            <h2 className="section-title">Privacy Protection Action Plan</h2>
          </div>
          <div className="plan-time">Estimated Completion: 1-2 weeks</div>
        </div>
        
        <div className="plan-steps">
          {reportData.actionPlan.map((plan, index) => (
            <div key={index} className="plan-step">
              <div className="step-header">
                <div className="step-number">Step {String(index + 1).padStart(2, '0')}</div>
                <div className="step-priority" style={{
                  backgroundColor: plan.priority === 'Immediate Action' ? '#ef4444' : '#f59e0b'
                }}>
                  {plan.priority}
                </div>
              </div>
              <div className="step-title">{plan.risk}</div>
              <div className="step-actions">
                {plan.actions.map((action, actionIndex) => (
                  <div key={actionIndex} className="action-item">
                    <div className="action-checkbox">
                      <input type="checkbox" id={`action-${index}-${actionIndex}`} />
                      <label htmlFor={`action-${index}-${actionIndex}`} className="checkbox-label">
                        <span className="checkbox-custom"></span>
                        <span className="checkbox-text">{action}</span>
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="plan-summary">
          <h3 className="summary-title">Execution Recommendations</h3>
          <div className="summary-content">
            <div className="summary-item">
              <svg className="summary-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <div className="summary-text">
                <strong>Immediate Action:</strong> Address all high-risk items
              </div>
            </div>
            <div className="summary-item">
              <svg className="summary-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 8V12L15 15M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <div className="summary-text">
                <strong>Regular Review:</strong> Check privacy settings monthly
              </div>
            </div>
            <div className="summary-item">
              <svg className="summary-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M18 8C18 6.4087 17.3679 4.88258 16.2426 3.75736C15.1174 2.63214 13.5913 2 12 2C10.4087 2 8.88258 2.63214 7.75736 3.75736C6.63214 4.88258 6 6.4087 6 8C6 15 3 17 3 17H21C21 17 18 15 18 8Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M13.73 21C13.5542 21.3031 13.3018 21.5547 12.9982 21.7295C12.6946 21.9044 12.3504 21.9965 12 21.9965C11.6496 21.9965 11.3054 21.9044 11.0018 21.7295C10.6982 21.5547 10.4458 21.3031 10.27 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <div className="summary-text">
                <strong>Stay Informed:</strong> Monitor privacy policy updates
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Report Footer */}
      <div className="report-footer">
        <div className="footer-content">
          <div className="footer-disclaimer">
            <h4 className="disclaimer-title">Disclaimer</h4>
            <p className="disclaimer-text">
              This report is generated by AI and is for informational purposes only. 
              Privacy risk analysis is based on publicly available legal provisions and general principles, 
              and does not constitute professional legal advice. We are not responsible for any consequences 
              resulting from taking or not taking any action based on this report. 
              For specific legal questions, please consult a professional attorney.
            </p>
          </div>
          
          <div className="footer-actions">
            <button className="footer-btn primary" onClick={() => window.print()}>
              <svg className="btn-icon" width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M4.5 4H13.5C14.3284 4 15 4.67157 15 5.5V12.5C15 13.3284 14.3284 14 13.5 14H4.5C3.67157 14 3 13.3284 3 12.5V5.5C3 4.67157 3.67157 4 4.5 4Z" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M13.5 7H4.5V11H13.5V7Z" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M12 14V16H6V14" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
              Save as PDF
            </button>
            <button className="footer-btn secondary" onClick={onBack}>
              <svg className="btn-icon" width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M15.8334 9H2.16675M2.16675 9L9.00008 2.16669M2.16675 9L9.00008 15.8334" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Return to Home
            </button>
            <button className="footer-btn tertiary" onClick={onNewAnalysis}>
              <svg className="btn-icon" width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M3.3335 3.33331V7.49998H7.50016M16.6668 16.6666V12.5H12.5002M3.3335 7.49998C3.3335 12.5 7.50016 16.6666 12.5002 16.6666C14.2418 16.6666 15.843 16.0434 17.0949 15M7.50016 3.33331H3.3335M3.3335 3.33331L7.26909 7.2689" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Re-analyze
            </button>
          </div>
          
          <div className="footer-info">
            <p className="footer-text">
              <svg className="footer-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M12.6667 7.33333H12.2667V6C12.2667 3.77067 10.496 2 8.26668 2C6.03735 2 4.26668 3.77067 4.26668 6V7.33333H3.86668C3.12668 7.33333 2.53335 7.92667 2.53335 8.66667V13.3333C2.53335 14.0733 3.12668 14.6667 3.86668 14.6667H12.6667C13.4067 14.6667 14 14.0733 14 13.3333V8.66667C14 7.92667 13.4067 7.33333 12.6667 7.33333ZM9.33335 7.33333H6.20002V6C6.20002 4.53333 7.40002 3.33333 8.86668 3.33333C10.3334 3.33333 11.5334 4.53333 11.5334 6L11.1334 7.33333H9.33335Z" fill="currentColor"/>
              </svg>
              PrivacyGuard AI • Intelligent Privacy Protection Assistant • v1.0
            </p>
            <p className="footer-text">
              <svg className="footer-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M14 4H2C1.44772 4 1 4.44772 1 5V11C1 11.5523 1.44772 12 2 12H14C14.5523 12 15 11.5523 15 11V5C15 4.44772 14.5523 4 14 4Z" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M1 5L8 9L15 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              Report issues or suggestions: support@privacyguard.ai
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReportView;