import { useState, useEffect } from 'react';

function Translation() {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [sourceLang, setSourceLang] = useState('English');
  const [targetLang, setTargetLang] = useState('Korean');
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(null);
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [originalFilePath, setOriginalFilePath] = useState('');

  const languages = [
    'English',
    'Korean',
    'Japanese',
    'Chinese',
    'Spanish',
    'French',
    'German',
    'Italian',
    'Portuguese',
    'Russian',
    'Arabic'
  ];

  useEffect(() => {
    window.electronAPI.onProcessingProgress((prog) => {
      setProgress(prog);
    });

    return () => {
      window.electronAPI.removeProcessingProgressListener();
    };
  }, []);

  const handleTranslate = async () => {
    if (!inputText.trim()) return;

    setIsProcessing(true);
    setOutputText('');
    setProgress(null);

    const result = await window.electronAPI.processText(inputText, 'translation', {
      sourceLang,
      targetLang
    });

    if (result.success) {
      setOutputText(result.result);
    } else {
      alert(`Error: ${result.error}`);
    }

    setIsProcessing(false);
    setProgress(null);
  };

  const handleSwapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setInputText(outputText);
    setOutputText('');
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
        setOriginalFilePath(result.originalPath);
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

  const handleDownloadDOCX = async () => {
    if (!outputText.trim()) {
      alert('No translated text to download');
      return;
    }

    try {
      const result = await window.electronAPI.createDOCX(outputText, originalFilePath);

      if (result.success) {
        alert(`File saved: ${result.fileName}`);
      } else {
        if (result.error !== 'Save cancelled') {
          alert(`Error: ${result.error}`);
        }
      }
    } catch (error) {
      console.error('Error creating DOCX:', error);
      alert('Failed to create DOCX file');
    }
  };

  return (
    <div className="h-full flex flex-col p-6 gap-4">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
        <h3 className="text-lg font-semibold text-slate-800 mb-2">Translation</h3>
        <p className="text-sm text-slate-600">
          Translate text between languages with context-aware accuracy.
        </p>
      </div>

      {/* Language Selector */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <label className="block text-xs font-medium text-slate-600 mb-2">From</label>
            <select
              value={sourceLang}
              onChange={(e) => setSourceLang(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              disabled={isProcessing}
            >
              {languages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={handleSwapLanguages}
            disabled={isProcessing}
            className="mt-6 p-2 hover:bg-slate-100 rounded-lg transition-colors"
            title="Swap languages"
          >
            <svg
              className="w-5 h-5 text-slate-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
              />
            </svg>
          </button>

          <div className="flex-1">
            <label className="block text-xs font-medium text-slate-600 mb-2">To</label>
            <select
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              disabled={isProcessing}
            >
              {languages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-2 gap-4 min-h-0">
        {/* Input Panel */}
        <div className="flex flex-col bg-white rounded-xl shadow-sm border border-slate-200">
          <div className="border-b border-slate-200 px-4 py-3 flex items-center justify-between">
            <h4 className="font-semibold text-slate-700">{sourceLang}</h4>
            <span className="text-xs text-slate-500">
              {inputText.length} characters
            </span>
          </div>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Enter text to translate..."
            className="flex-1 p-4 resize-none focus:outline-none text-slate-700"
            disabled={isProcessing}
          />
          <div className="border-t border-slate-200 px-4 py-3">
            <div className="flex gap-2 mb-2">
              <button
                onClick={handleFileUpload}
                disabled={isProcessing}
                className="flex items-center gap-2 px-4 py-2 bg-blue-100 hover:bg-blue-200 text-blue-700 font-medium rounded-lg transition-colors"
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
                onClick={handleTranslate}
                disabled={!inputText.trim() || isProcessing}
                className="flex-1 bg-primary-600 hover:bg-primary-700 disabled:bg-slate-300 text-white font-medium py-2 rounded-lg transition-colors"
              >
                {isProcessing ? 'Translating...' : 'Translate'}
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
            <h4 className="font-semibold text-slate-700">{targetLang}</h4>
            {outputText && (
              <div className="flex gap-2">
                <button
                  onClick={handleDownloadDOCX}
                  className="flex items-center gap-1 text-xs text-green-600 hover:text-green-700 font-medium px-2 py-1 bg-green-50 hover:bg-green-100 rounded"
                  title="Download as DOCX"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  DOCX
                </button>
                <button
                  onClick={handleCopy}
                  className="text-xs text-primary-600 hover:text-primary-700 font-medium"
                >
                  Copy
                </button>
              </div>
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
              <p className="text-slate-700 whitespace-pre-wrap">{outputText}</p>
            ) : (
              <p className="text-slate-400 italic">
                Translation will appear here...
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Translation;
