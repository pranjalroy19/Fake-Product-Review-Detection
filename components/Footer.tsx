import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 mt-12 py-6 border-t border-gray-700">
      <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Fake Product Review Detector. Powered by AI.</p>
        <p className="mt-1">
          This tool provides an automated analysis and should be used as a guide, not a final verdict.
        </p>
      </div>
    </footer>
  );
};