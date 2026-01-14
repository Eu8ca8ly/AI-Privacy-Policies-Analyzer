import React, { useState } from 'react';
import PolicyPopup from './components/PolicyPopup';
import AIAnalysis from './components/AIAnalysis';
import Personalization from './components/Personalization';
import ReportView from './components/ReportView'
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('policy'); 
  const [selectedApp, setSelectedApp] = useState('TikTok');

  const handleAgree = () => {
    console.log('You agree with the policy');
    // 同意后的处理逻辑
  };
  
  const handleDisagree = () => {
    console.log('You disagree with the policy');
    // 不同意后的处理逻辑
  };

  const handleAnalyze = () => {
    console.log('跳转到AI分析界面');
    setCurrentView('analysis');
  };

  const handleBackFromAnalysis = () => {
    setCurrentView('policy');
  };

  const handlePersonalization = () => {
    setCurrentView('personalize')
  };

  const handleReportview = () => {
    setCurrentView('report')
  };

  const onNewAnalysis = () => {
    setCurrentView('personalize')
  };

  const handleBackFromReort = () => {
    setCurrentView('policy')
  };

  const handleBackFromPersonalization = () => {
    setCurrentView('analysis');
  }

  return (
    <div className="App">
      {currentView === 'policy' && (
        <PolicyPopup
          appName={selectedApp}
          policyFilePath="/policies/TikTok Privacy Policy.docx" 
          onAgree={handleAgree}
          onDisagree={handleDisagree}
          onAnalyze={handleAnalyze}  
        />
      )}
      
      {currentView === 'analysis' && (
        <AIAnalysis
          appName={selectedApp}
          onBack={handleBackFromAnalysis}
          onPersonalize={handlePersonalization }
        />
      )}

      {currentView === 'personalize' && (
        <Personalization
        appName={selectedApp}
        onBack={handleBackFromPersonalization}
        onSubmit={handleReportview}
        />
      )}

      {currentView === 'report' && (
        <ReportView
        appName={selectedApp}
        onBack={handleBackFromReort}
        onNewAnalysis={onNewAnalysis}
        />
      )}
      
    </div>
  );
}

export default App;