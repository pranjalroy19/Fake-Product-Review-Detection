import React, { useState } from 'react';
import { Header } from './components/Header';
import { ReviewInputForm } from './components/ReviewInputForm';
import { AnalysisResultDisplay } from './components/AnalysisResultDisplay';
import { Loader } from './components/Loader';
import { Footer } from './components/Footer';
import { analyzeReview } from './services/geminiService';
import type { AnalysisResult } from './types';

const App: React.FC = () => {
  const [reviewText, setReviewText] = useState<string>('');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!reviewText.trim()) {
      setError('Please enter a review to analyze.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const result = await analyzeReview(reviewText);
      setAnalysisResult(result);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans flex flex-col">
      <div className="flex-grow">
        <Header />
        <main className="container mx-auto px-4 py-8 max-w-4xl">
          <div className="bg-gray-800 p-6 sm:p-8 rounded-2xl shadow-lg border border-gray-700">
            <ReviewInputForm
              reviewText={reviewText}
              setReviewText={setReviewText}
              onSubmit={handleAnalyze}
              isLoading={isLoading}
            />
          </div>

          {isLoading && (
            <div className="mt-8 flex justify-center">
              <Loader />
            </div>
          )}

          {error && (
            <div className="mt-8 bg-red-900/30 border border-red-500 text-red-300 px-4 py-3 rounded-lg relative" role="alert">
              <strong className="font-bold">Error: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          {analysisResult && (
            <div className="mt-8">
              <AnalysisResultDisplay result={analysisResult} />
            </div>
          )}
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default App;