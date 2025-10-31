import { useState, useEffect } from 'react';

function SetupModal({ progress, onComplete }) {
  const [isRunning, setIsRunning] = useState(false);

  const startSetup = async () => {
    setIsRunning(true);
    const result = await window.electronAPI.setupOllama();

    if (result.success) {
      setTimeout(() => {
        onComplete();
      }, 1000);
    } else {
      alert(`Setup failed: ${result.error}. Please check the console and try again.`);
      setIsRunning(false);
    }
  };

  const getStageLabel = (stage) => {
    switch (stage) {
      case 'downloading':
        return 'Downloading Ollama';
      case 'installing':
        return 'Installing Ollama';
      case 'starting':
        return 'Starting Ollama Service';
      case 'model':
        return 'Downloading AI Model (Gemma3:4b)';
      case 'complete':
        return 'Setup Complete';
      default:
        return 'Preparing...';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">🚀</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">First Time Setup</h2>
          <p className="text-slate-600">
            {!isRunning
              ? 'OnMyPC AI needs to set up Ollama and download the AI model. This is a one-time setup.'
              : 'Setting up your local AI environment...'}
          </p>
        </div>

        {!isRunning ? (
          <div className="space-y-4">
            <div className="bg-slate-50 rounded-lg p-4 space-y-2 text-sm">
              <div className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span className="text-slate-700">Install Ollama (if not present)</span>
              </div>
              <div className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span className="text-slate-700">Download Gemma3:4b model</span>
              </div>
              <div className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span className="text-slate-700">Configure for offline use</span>
              </div>
            </div>

            <button
              onClick={startSetup}
              className="w-full bg-primary-600 hover:bg-primary-700 text-white font-medium py-3 rounded-lg transition-colors"
            >
              Start Setup
            </button>

            <p className="text-xs text-slate-500 text-center">
              This may take 5-10 minutes depending on your internet speed
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-slate-700">
                  {progress ? getStageLabel(progress.stage) : 'Initializing...'}
                </span>
                <span className="text-slate-500">{progress?.progress || 0}%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-primary-600 h-full transition-all duration-300 ease-out"
                  style={{ width: `${progress?.progress || 0}%` }}
                ></div>
              </div>
              {progress?.message && (
                <p className="text-xs text-slate-600 mt-2">{progress.message}</p>
              )}
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-800">
              <p className="font-medium mb-1">💡 Did you know?</p>
              <p>
                OnMyPC AI runs completely offline. Once setup is complete, you can use all
                features without any internet connection!
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default SetupModal;
