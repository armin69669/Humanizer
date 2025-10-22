import React, { useState, useEffect } from 'react';
import ScoreDisplay from './ScoreDisplay';
import LoadingSpinner from './LoadingSpinner';

interface ResultDisplayProps {
  text: string;
  score: number | null;
  isScoring: boolean;
}

const CopyIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
);

const CheckIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
);

const ResultDisplay: React.FC<ResultDisplayProps> = ({ text, score, isScoring }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setIsCopied(true);
  };

  useEffect(() => {
    if (isCopied) {
      const timer = setTimeout(() => setIsCopied(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [isCopied]);

  // Reset copied state when text changes
  useEffect(() => {
    setIsCopied(false);
  }, [text]);

  return (
    <div className="relative w-full p-4 bg-gray-900/50 backdrop-blur-sm border border-blue-500/20 rounded-xl space-y-4 animate-fade-in">
        <h2 className="text-lg font-semibold text-gray-100 pr-12">Your Humanized Text:</h2>
        
        {(isScoring || score !== null) && (
            <div className="flex justify-center py-4 my-2 border-t border-b border-gray-700">
                {isScoring && <LoadingSpinner />}
                {score !== null && !isScoring && <ScoreDisplay score={score} />}
            </div>
        )}

        <div className="text-gray-300 whitespace-pre-wrap leading-relaxed">
            {text}
        </div>
        <button
            onClick={handleCopy}
            className="absolute top-4 right-4 p-2 rounded-lg bg-gray-800/50 hover:bg-gray-700/70 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
            aria-label="Copy to clipboard"
        >
            {isCopied ? <CheckIcon className="w-5 h-5 text-green-500" /> : <CopyIcon className="w-5 h-5 text-gray-400" />}
        </button>
    </div>
  );
};

export default ResultDisplay;