import React from 'react';
import type { AnalysisResult } from '../types';

interface AnalysisResultDisplayProps {
  result: AnalysisResult;
}

const VerdictCard: React.FC<{ isFake: boolean, score: number }> = ({ isFake, score }) => {
  const cardClasses = isFake
    ? 'bg-red-900/30 border-red-700'
    : 'bg-green-900/30 border-green-700';
  const textClasses = isFake ? 'text-red-300' : 'text-green-300';
  const icon = isFake ? (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  ) : (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );

  return (
    <div className={`p-4 rounded-lg border ${cardClasses} flex items-center space-x-4`}>
      {icon}
      <div>
        <p className={`font-bold text-xl ${textClasses}`}>
          {isFake ? 'Potentially Fake Review' : 'Likely Genuine Review'}
        </p>
        <p className={`text-sm ${textClasses}`}>Confidence Score: {score}%</p>
      </div>
    </div>
  );
};

const KeyIndicatorItem: React.FC<{ text: string }> = ({ text }) => (
  <li className="flex items-start space-x-3">
    <svg className="flex-shrink-0 h-5 w-5 text-indigo-500 mt-0.5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
    <span className="text-gray-400">{text}</span>
  </li>
);

export const AnalysisResultDisplay: React.FC<AnalysisResultDisplayProps> = ({ result }) => {
  return (
    <div className="bg-gray-800 p-6 sm:p-8 rounded-2xl shadow-lg border border-gray-700 animate-fade-in">
      <h2 className="text-xl font-bold text-gray-100 mb-4">Analysis Result</h2>
      <div className="space-y-6">
        <VerdictCard isFake={result.is_fake} score={result.confidence_score} />

        <div>
          <h3 className="text-lg font-semibold text-gray-200 mb-2">Explanation</h3>
          <p className="text-gray-400 leading-relaxed">{result.explanation}</p>
        </div>

        {result.key_indicators.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold text-gray-200 mb-3">Key Indicators</h3>
            <ul className="space-y-2">
              {result.key_indicators.map((indicator, index) => (
                <KeyIndicatorItem key={index} text={indicator} />
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

// Add fade-in animation to tailwind config or a style tag if not globally available
// For simplicity here, we assume it can be added to index.html's head style tag if needed.
// <style> @keyframes fade-in { 0% { opacity: 0; transform: translateY(10px); } 100% { opacity: 1; transform: translateY(0); } } .animate-fade-in { animation: fade-in 0.5s ease-out forwards; } </style>