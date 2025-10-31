import { useState, useEffect } from 'react';
import GrammarCorrection from './components/GrammarCorrection';
import Translation from './components/Translation';
import Summarization from './components/Summarization';
import EmailRewriting from './components/EmailRewriting';
import SetupModal from './components/SetupModal';
import DisclaimerModal from './components/DisclaimerModal';

function App() {
  const [activeTab, setActiveTab] = useState('grammar');
  const [isSetupComplete, setIsSetupComplete] = useState(false);
  const [showSetupModal, setShowSetupModal] = useState(false);
  const [setupProgress, setSetupProgress] = useState(null);
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  useEffect(() => {
    // Check if user has accepted disclaimer
    const disclaimerAccepted = localStorage.getItem('onmypc-ai-disclaimer-accepted');
    if (!disclaimerAccepted) {
      setShowDisclaimer(true);
      return; // Don't proceed with setup until disclaimer is accepted
    }

    checkOllamaStatus();

    // Listen for setup progress
    window.electronAPI.onSetupProgress((progress) => {
      setSetupProgress(progress);
    });

    return () => {
      window.electronAPI.removeSetupProgressListener();
    };
  }, []);

  const checkOllamaStatus = async () => {
    const status = await window.electronAPI.checkOllamaStatus();

    if (!status.installed || !status.running || !status.modelDownloaded) {
      setShowSetupModal(true);
    } else {
      setIsSetupComplete(true);
    }
  };

  const handleSetupComplete = () => {
    setIsSetupComplete(true);
    setShowSetupModal(false);
  };

  const handleDisclaimerAccept = () => {
    localStorage.setItem('onmypc-ai-disclaimer-accepted', 'true');
    setShowDisclaimer(false);
    checkOllamaStatus(); // Now proceed with setup check
  };

  const tabs = [
    { id: 'grammar', label: 'Grammar Correction', icon: '✓' },
    { id: 'translation', label: 'Translation', icon: '🌐' },
    { id: 'summary', label: 'Summarization', icon: '📝' },
    { id: 'email', label: 'Email Rewriting', icon: '✉️' }
  ];

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-800">OnMyPC AI</h1>
              <p className="text-sm text-slate-600 mt-1">
                All your language tools, right inside your PC. No cloud. No delay. Just your AI.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="https://buymeacoffee.com/giroshin"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-slate-900 rounded-lg font-medium transition-colors"
              >
                <span>☕</span>
                <span>Buy me a coffee</span>
              </a>
              <div className="text-right">
                <p className="text-xs text-slate-500">Created by</p>
                <p className="text-sm font-semibold text-slate-700">Kilho Shin</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-6">
          <nav className="flex gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 font-medium rounded-t-lg transition-colors ${
                  activeTab === tab.id
                    ? 'bg-white text-primary-600 border-t-2 border-primary-600'
                    : 'text-slate-600 hover:text-slate-800 hover:bg-slate-50'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden">
        {!isSetupComplete ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-200 border-t-primary-600 mx-auto mb-4"></div>
              <p className="text-slate-600">Checking system setup...</p>
            </div>
          </div>
        ) : (
          <div className="h-full">
            {activeTab === 'grammar' && <GrammarCorrection />}
            {activeTab === 'translation' && <Translation />}
            {activeTab === 'summary' && <Summarization />}
            {activeTab === 'email' && <EmailRewriting />}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 px-6 py-3">
        <div className="flex items-center justify-between text-sm text-slate-600">
          <p>
            {isSetupComplete ? (
              <>
                <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Ready • Running locally with Gemma3:4b
              </>
            ) : (
              <>
                <span className="inline-block w-2 h-2 bg-yellow-500 rounded-full mr-2 animate-pulse"></span>
                Setting up...
              </>
            )}
          </p>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-yellow-50 px-3 py-1.5 rounded-lg border border-yellow-300">
              <span className="text-yellow-600">⚠️</span>
              <p className="text-xs font-medium text-yellow-800">
                AI-Generated Content - Review carefully before use • You are responsible for verifying accuracy
              </p>
            </div>
            <p>100% Private • No Cloud Connection</p>
          </div>
        </div>
      </footer>

      {/* Disclaimer Modal */}
      {showDisclaimer && (
        <DisclaimerModal onAccept={handleDisclaimerAccept} />
      )}

      {/* Setup Modal */}
      {showSetupModal && (
        <SetupModal
          progress={setupProgress}
          onComplete={handleSetupComplete}
        />
      )}
    </div>
  );
}

export default App;
