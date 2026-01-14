import React, { useState } from 'react'; 
import './Personalization.css';

function Personalization({ onSubmit, onBack }) {
  const [selectedRegion, setSelectedRegion] = useState('Japan');
  
  const [selectedPreferences, setSelectedPreferences] = useState({
    photo: false,      
    post: false,       
    chat: false,       
    shop: false,       
    location: false,   
    video: false,     
    social: false,     
    payment: false     
  });
  
  const regions = [
    { id: 'japan', name: 'Japan', laws: ['PIPA'] },
    { id: 'eu', name: 'Euro', laws: ['GDPR'] },
    { id: 'california', name: 'California', laws: ['CCPA'] },
    { id: 'china', name: 'China', laws: ['PIPL'] },
    { id: 'korea', name: 'Korea', laws: ['PIPA'] },
    { id: 'singapore', name: 'Singapore', laws: ['PDPA'] },
  ];
  
  // Usage preferences options
  const preferenceOptions = [
    { id: 'photo', label: 'Photos/Upload', description: 'Upload photos, selfies, image sharing' },
    { id: 'post', label: 'Posting Content', description: 'Share updates, blogs, articles' },
    { id: 'chat', label: 'Chat/Messages', description: 'Text chat, voice messages, group chats' },
    { id: 'shop', label: 'Online Shopping', description: 'Purchase items, payments, order history' },
    { id: 'location', label: 'Location Services', description: 'Location sharing, nearby people, geotagging' },
    { id: 'video', label: 'Video Calls', description: 'Video chat, live streaming, video conferencing' },
    { id: 'social', label: 'Social Interaction', description: 'Follow, like, comment, share' },
    { id: 'payment', label: 'Payment Features', description: 'Link bank cards, mobile payments' },
  ];

  // Regional legal information
  const regionDetails = {
    'Japan': {
      description: 'Japanese Personal Information Protection Act (PIPA) has strict requirements for data collection',
      keyPoints: [
        'Requires clear purpose for data collection',
        'User consent needed for cross-border transfers',
        'Users have the right to request data deletion'
      ]
    },
    'Euro': {
      description: 'General Data Protection Regulation (GDPR) is the strictest privacy law worldwide',
      keyPoints: [
        'Data protection by design and by default',
        '72-hour data breach notification requirement',
        'Heavy fines (up to 4% of annual revenue)'
      ]
    },
    'California': {
      description: 'California Consumer Privacy Act (CCPA) gives consumers more control',
      keyPoints: [
        'Right to know what data is collected',
        'Right to delete personal data',
        'Right to opt-out of data sales'
      ]
    },
    'China': {
      description: 'Chinese Personal Information Protection Law (PIPL) emphasizes data localization and informed consent',
      keyPoints: [
        'Data localization storage requirements',
        'Special protection for sensitive personal information',
        'Users can withdraw consent'
      ]
    },
    'Korea': {
      description: 'Korean Personal Information Protection Act (PIPA) has strict compliance requirements',
      keyPoints: [
        'Personal Information Impact Assessment',
        'Data breach notification obligation',
        'Cross-border transfer restrictions'
      ]
    },
    'Singapore': {
      description: 'Singapore Personal Data Protection Act (PDPA) balances business and privacy',
      keyPoints: [
        'Data Protection Officer appointment',
        'Consent exception provisions',
        'Data portability rights'
      ]
    }
  };

  const handlePreferenceToggle = (preferenceId) => {
    setSelectedPreferences(prev => ({
      ...prev,
      [preferenceId]: !prev[preferenceId]
    }));
  };

  const handleSubmit = () => {
    const activePreferences = Object.entries(selectedPreferences)
      .filter(([_, isSelected]) => isSelected)
      .map(([pref, _]) => pref);
    
    if (activePreferences.length === 0) {
      alert('Please select at least one usage preference');
      return;
    }
    
    const preferenceNames = activePreferences.map(pref => {
      const option = preferenceOptions.find(opt => opt.id === pref);
      return option ? option.label : pref;
    });
    
    // Call parent component's onSubmit function
    onSubmit(selectedRegion, preferenceNames);
  };

  // Get number of selected preferences
  const selectedCount = Object.values(selectedPreferences).filter(Boolean).length;

  // Handle back button
  const handleBack = () => {
    if (onBack) {
      onBack();
    }
  };

  return (
    <div className="personalization-container">
      {/* Header with back button */}
      <div className="personalization-header">
        <div className="header-actions">
          <button className="back-button" onClick={handleBack}>
            <span className="back-arrow">←</span> Previous Step
          </button>
          <div className="header-title">
            <h1 className="main-title">Personalized Privacy Risk Analysis</h1>
            <p className="subtitle">Analyze privacy risks specific to your region and usage habits</p>
          </div>
        </div>
      </div>

      <div className="personalization-content">
        {/* Region Selection Section */}
        <section className="region-section">
          <div className="section-header">
            <div className="section-number">01</div>
            <div>
              <h2 className="section-title">Select Your Region</h2>
              <p className="section-description">
                Privacy laws vary significantly by region. AI will apply relevant laws based on your selection.
              </p>
            </div>
          </div>
          
          <div className="region-grid">
            {regions.map(region => (
              <div 
                key={region.id}
                className={`region-card ${selectedRegion === region.name ? 'selected' : ''}`}
                onClick={() => setSelectedRegion(region.name)}
              >
                <div className="region-info">
                  <div className="region-header">
                    <h3 className="region-name">{region.name}</h3>
                    <div className="region-laws">
                      {region.laws.map((law, index) => (
                        <span key={index} className="law-badge">{law}</span>
                      ))}
                    </div>
                  </div>
                  <div className="region-actions">
                    {selectedRegion === region.name ? (
                      <div className="selected-indicator">
                        <svg className="check-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                          <path d="M16.6667 5L7.50004 14.1667L3.33337 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        Selected
                      </div>
                    ) : (
                      <span className="select-hint">Select</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Regional Legal Details */}
          {regionDetails[selectedRegion] && (
            <div className="region-details">
              <div className="details-header">
                <svg className="details-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 8V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 16H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <h4 className="details-title">{selectedRegion} Privacy Law Characteristics</h4>
              </div>
              <p className="details-description">
                {regionDetails[selectedRegion].description}
              </p>
              <ul className="details-points">
                {regionDetails[selectedRegion].keyPoints.map((point, index) => (
                  <li key={index} className="details-point">
                    <svg className="point-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="8" r="2" fill="currentColor"/>
                    </svg>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Usage Preferences Section */}
        <section className="preferences-section">
          <div className="section-header">
            <div className="section-number">02</div>
            <div>
              <div className="section-title-row">
                <h2 className="section-title">Select Your Usage Preferences</h2>
                <div className="selection-count">
                  <span className="count-number">{selectedCount}</span>
                  <span className="count-label">selected of {preferenceOptions.length}</span>
                </div>
              </div>
              <p className="section-description">
                Select how you primarily use this app. AI will analyze privacy risks associated with these features.
              </p>
            </div>
          </div>
          
          <div className="preferences-grid">
            {preferenceOptions.map(option => (
              <div 
                key={option.id}
                className={`preference-card ${selectedPreferences[option.id] ? 'selected' : ''}`}
                onClick={() => handlePreferenceToggle(option.id)}
              >
                <div className="preference-content">
                  <div className="preference-header">
                    <h4 className="preference-label">{option.label}</h4>
                    <div className="preference-checkbox">
                      <div className={`checkbox ${selectedPreferences[option.id] ? 'checked' : ''}`}>
                        {selectedPreferences[option.id] && (
                          <svg className="check-icon" width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <path d="M11.6667 4.33337L5.25004 10.75L2.33337 7.83337" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        )}
                      </div>
                    </div>
                  </div>
                  <p className="preference-description">{option.description}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="usage-tips">
            <div className="tip-content">
              <div className="tip-title">
                <svg className="tip-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 6V10M10 14H10.01M19 10C19 14.9706 14.9706 19 10 19C5.02944 19 1 14.9706 1 10C1 5.02944 5.02944 1 10 1C14.9706 1 19 5.02944 19 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>Tip</span>
              </div>
              <p className="tip-text">
                Select the features you use most frequently for more accurate analysis results.
              </p>
              <p className="tip-example">
                Example: If you frequently use chat features, AI will analyze chat record protection and retention risks.
              </p>
            </div>
          </div>
        </section>
      </div>

      <div className="personalization-footer">
        <div className="disclaimer">
          <svg className="lock-icon" width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M13.5 7.5H13.05V6C13.05 3.51472 11.0353 1.5 8.55 1.5C6.06472 1.5 4.05 3.51472 4.05 6V7.5H3.6C2.71634 7.5 2 8.21634 2 9V15C2 15.8837 2.71634 16.5 3.6 16.5H13.5C14.3837 16.5 15.1 15.8837 15.1 15V9C15 8.11634 14.3837 7.5 13.5 7.5ZM11.25 7.5H5.85V6C5.85 4.4001 7.1501 3.1 8.75 3.1C10.3499 3.1 11.65 4.4001 11.65 6L11.25 7.5Z" fill="currentColor"/>
          </svg>
          <p className="disclaimer-text">Your selections are used for local analysis only and will not be uploaded or stored.</p>
        </div>
        
        <button 
          className="analyze-button"
          onClick={handleSubmit}
          disabled={selectedCount === 0}
        >
          <span className="button-text">
            {selectedCount === 0 ? 'Please select usage preferences' : 'Start Smart Analysis'}
          </span>
          <svg className="arrow-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M4.16669 10H15.8334M15.8334 10L10 4.16669M15.8334 10L10 15.8334" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
}

export default Personalization;