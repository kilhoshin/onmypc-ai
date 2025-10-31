import { useState } from 'react';

function DisclaimerModal({ onAccept }) {
  const [hasScrolledToBottom, setHasScrolledToBottom] = useState(false);

  const handleScroll = (e) => {
    const element = e.target;
    const isAtBottom = Math.abs(element.scrollHeight - element.scrollTop - element.clientHeight) < 10;
    if (isAtBottom) {
      setHasScrolledToBottom(true);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-slate-200 bg-gradient-to-r from-yellow-50 to-orange-50">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center">
              <span className="text-2xl">⚠️</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Important Legal Notice</h2>
              <p className="text-sm text-slate-600">Please read carefully before using OnMyPC AI</p>
            </div>
          </div>
        </div>

        {/* Content - Scrollable */}
        <div
          className="flex-1 overflow-y-auto p-6 space-y-4 text-sm text-slate-700"
          onScroll={handleScroll}
        >
          {/* AI Warning */}
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
            <h3 className="font-bold text-red-800 mb-2 text-base">🤖 AI-Generated Content Warning</h3>
            <p className="text-red-900 mb-2">
              This application uses AI to generate text content. <strong>All outputs must be carefully reviewed before use.</strong>
            </p>
            <ul className="list-disc list-inside space-y-1 text-red-900">
              <li>AI-generated content may contain <strong>errors, inaccuracies, or inappropriate suggestions</strong></li>
              <li>Results are based on machine learning and should not be considered perfect or authoritative</li>
              <li>This tool is an <strong>assistant, not a replacement</strong> for human judgment</li>
            </ul>
          </div>

          {/* User Responsibility */}
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
            <h3 className="font-bold text-blue-800 mb-2 text-base">👤 Your Responsibility</h3>
            <p className="text-blue-900 mb-2">By using this software, you acknowledge and agree that:</p>
            <ul className="list-disc list-inside space-y-1 text-blue-900">
              <li>You will <strong>review all AI-generated content</strong> before using it</li>
              <li>You understand the <strong>limitations of AI technology</strong></li>
              <li>You will <strong>not rely solely on AI outputs</strong> for important decisions</li>
              <li>You accept <strong>full responsibility</strong> for how you use AI-generated content</li>
            </ul>
          </div>

          {/* Limitation of Liability */}
          <div className="bg-slate-50 border-l-4 border-slate-500 p-4 rounded">
            <h3 className="font-bold text-slate-800 mb-2 text-base">⚖️ Limitation of Liability</h3>
            <p className="text-slate-900 mb-2">
              <strong>Kilho Shin (the creator)</strong> expressly disclaims all liability for:
            </p>
            <ul className="list-disc list-inside space-y-1 text-slate-900">
              <li>Any errors, inaccuracies, or misleading information in AI-generated outputs</li>
              <li>Any business or professional decisions made based on AI-generated content</li>
              <li>Any data loss, system issues, or compatibility problems</li>
              <li>Any indirect, incidental, special, or consequential damages</li>
            </ul>
          </div>

          {/* No Warranty */}
          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
            <h3 className="font-bold text-yellow-800 mb-2 text-base">📋 No Warranty</h3>
            <p className="text-yellow-900">
              This software is provided <strong>"AS IS"</strong> without warranty of any kind.
              The creator does not guarantee error-free operation, accuracy, or fitness for any particular purpose.
            </p>
          </div>

          {/* Not for Critical Use */}
          <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded">
            <h3 className="font-bold text-purple-800 mb-2 text-base">🚫 Not Intended For</h3>
            <ul className="list-disc list-inside space-y-1 text-purple-900">
              <li>Medical diagnosis or treatment recommendations</li>
              <li>Legal advice or document preparation</li>
              <li>Financial advice or investment decisions</li>
              <li>Safety-critical applications</li>
              <li>Any situation where errors could cause harm or significant loss</li>
            </ul>
          </div>

          {/* Privacy Notice */}
          <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
            <h3 className="font-bold text-green-800 mb-2 text-base">🔒 Privacy</h3>
            <p className="text-green-900">
              OnMyPC AI is 100% private. All processing happens locally on your computer.
              Your data never leaves your device. No telemetry, no tracking, no cloud connection.
            </p>
          </div>

          {/* Links */}
          <div className="text-xs text-slate-600 pt-2">
            <p>For complete terms and conditions:</p>
            <ul className="list-disc list-inside mt-1">
              <li>See DISCLAIMER.md for full legal terms</li>
              <li>See PRIVACY_POLICY.md for privacy details</li>
              <li>See LICENSE file for software license (MIT)</li>
            </ul>
          </div>

          {/* Scroll indicator */}
          {!hasScrolledToBottom && (
            <div className="sticky bottom-0 left-0 right-0 bg-gradient-to-t from-white via-white to-transparent pt-8 pb-2 text-center">
              <p className="text-xs text-slate-500 animate-bounce">↓ Please scroll down to continue ↓</p>
            </div>
          )}
        </div>

        {/* Footer - Actions */}
        <div className="p-6 border-t border-slate-200 bg-slate-50">
          <div className="space-y-3">
            <div className="flex items-start gap-2 text-xs text-slate-700 bg-white p-3 rounded border border-slate-200">
              <span className="text-base">✓</span>
              <p>
                By clicking "I Understand and Accept" below, you confirm that you have read and understood
                this notice and agree to use OnMyPC AI responsibly with full awareness of its limitations.
              </p>
            </div>

            <button
              onClick={onAccept}
              disabled={!hasScrolledToBottom}
              className={`w-full py-3 rounded-lg font-semibold transition-all ${
                hasScrolledToBottom
                  ? 'bg-primary-600 hover:bg-primary-700 text-white cursor-pointer'
                  : 'bg-slate-300 text-slate-500 cursor-not-allowed'
              }`}
            >
              {hasScrolledToBottom ? '✓ I Understand and Accept' : 'Please scroll to the bottom first'}
            </button>

            <p className="text-center text-xs text-slate-500">
              If you do not agree, please close the application
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DisclaimerModal;
