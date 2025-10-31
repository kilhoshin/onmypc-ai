import { useState, useEffect } from 'react';

function Summarization() {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(null);
  const [uploadedFileName, setUploadedFileName] = useState('');

  useEffect(() => {
    window.electronAPI.onProcessingProgress((prog) => {
      setProgress(prog);
    });

    return () => {
      window.electronAPI.removeProcessingProgressListener();
    };
  }, []);

  const handleSummarize = async () => {
    if (!inputText.trim()) return;

    setIsProcessing(true);
    setOutputText('');
    setProgress(null);

    const result = await window.electronAPI.processText(inputText, 'summary', {});

    if (result.success) {
      setOutputText(result.result);
    } else {
      alert(`Error: ${result.error}`);
    }

    setIsProcessing(false);
    setProgress(null);
  };

  const handleClear = () => {
    setInputText('');
    setOutputText('');
    setProgress(null);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(outputText);
      alert('Copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy:', err);
      // Fallback method
      const textArea = document.createElement('textarea');
      textArea.value = outputText;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        alert('Copied to clipboard!');
      } catch (err2) {
        alert('Failed to copy to clipboard');
      }
      document.body.removeChild(textArea);
    }
  };

  const handleFileUpload = async () => {
    try {
      const result = await window.electronAPI.uploadFile();

      if (result.success) {
        setInputText(result.text);
        setUploadedFileName(result.fileName);
        alert(`File loaded: ${result.fileName}`);
      } else {
        if (result.error !== 'No file selected') {
          alert(`Error: ${result.error}`);
        }
      }
    } catch (error) {
      console.error('Error uploading file:', error);
      alert('Failed to upload file');
    }
  };

  return (
    <div className="h-full flex flex-col p-6 gap-4">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
        <h3 className="text-lg font-semibold text-slate-800 mb-2">Summarization</h3>
        <p className="text-sm text-slate-600">
          Get concise summaries of long texts, articles, or documents in seconds.
        </p>
      </div>

      <div className="flex-1 grid grid-cols-2 gap-4 min-h-0">
        {/* Input Panel */}
        <div className="flex flex-col bg-white rounded-xl shadow-sm border border-slate-200">
          <div className="border-b border-slate-200 px-4 py-3 flex items-center justify-between">
            <h4 className="font-semibold text-slate-700">Original Text</h4>
            <span className="text-xs text-slate-500">
              {inputText.length} characters
            </span>
          </div>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Paste long text, article, or document here..."
            className="flex-1 p-4 resize-none focus:outline-none text-slate-700"
            disabled={isProcessing}
          />
          <div className="border-t border-slate-200 px-4 py-3">
            <div className="flex gap-2 mb-2">
              <button
                onClick={handleFileUpload}
                disabled={isProcessing}
                className="flex items-center gap-2 px-3 py-1.5 bg-blue-100 hover:bg-blue-200 text-blue-700 text-sm font-medium rounded-lg transition-colors"
                title="Upload PDF or DOCX file"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                Upload File
              </button>
              {uploadedFileName && (
                <span className="flex items-center text-xs text-slate-600 px-2">
                  📄 {uploadedFileName}
                </span>
              )}
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleSummarize}
                disabled={!inputText.trim() || isProcessing}
                className="flex-1 bg-primary-600 hover:bg-primary-700 disabled:bg-slate-300 text-white font-medium py-2 rounded-lg transition-colors"
              >
                {isProcessing ? 'Summarizing...' : 'Summarize'}
              </button>
              <button
                onClick={handleClear}
                disabled={isProcessing}
                className="px-4 bg-slate-200 hover:bg-slate-300 text-slate-700 font-medium rounded-lg transition-colors"
              >
                Clear
              </button>
            </div>
          </div>
        </div>

        {/* Output Panel */}
        <div className="flex flex-col bg-white rounded-xl shadow-sm border border-slate-200 min-h-0">
          <div className="border-b border-slate-200 px-4 py-3 flex items-center justify-between">
            <h4 className="font-semibold text-slate-700">Summary</h4>
            {outputText && (
              <button
                onClick={handleCopy}
                className="text-xs text-primary-600 hover:text-primary-700 font-medium"
              >
                Copy
              </button>
            )}
          </div>
          <div className="flex-1 p-4 overflow-y-auto min-h-0">
            {isProcessing ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="animate-spin rounded-full h-10 w-10 border-4 border-primary-200 border-t-primary-600 mb-4"></div>
                {progress && (
                  <div className="space-y-2 w-64">
                    <p className="text-sm text-slate-600">{progress.message}</p>
                    <div className="w-full bg-slate-200 rounded-full h-1.5">
                      <div
                        className="bg-primary-600 h-full transition-all duration-300"
                        style={{ width: `${progress.progress}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
            ) : outputText ? (
              <div className="space-y-4">
                <div className="bg-primary-50 border-l-4 border-primary-500 p-4 rounded">
                  <p className="text-slate-700 whitespace-pre-wrap">{outputText}</p>
                </div>
                <div className="text-xs text-slate-500 flex items-center justify-between">
                  <span>Summary length: {outputText.length} characters</span>
                  <span>
                    Reduced by:{' '}
                    {Math.round(((inputText.length - outputText.length) / inputText.length) * 100)}%
                  </span>
                </div>
              </div>
            ) : (
              <p className="text-slate-400 italic">
                Summary will appear here...
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Summarization;
