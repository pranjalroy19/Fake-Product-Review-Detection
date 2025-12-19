import React from 'react';

const ShieldCheckIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export const Header: React.FC = () => {
  return (
    <header className="bg-gray-800 shadow-lg border-b border-gray-700">
      <div className="container mx-auto px-4 py-5 max-w-4xl">
        <div className="flex items-center space-x-4">
          <ShieldCheckIcon className="h-10 w-10 text-indigo-500" />
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-100">
              Fake Product Review Detector
            </h1>
            <p className="text-sm sm:text-base text-gray-400 mt-1">
              AI-powered analysis to help you spot fraudulent reviews and shop smarter.
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};