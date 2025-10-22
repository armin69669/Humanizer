import React, { useState, useCallback } from 'react';
import { humanizeText, getHumanLikenessScore } from './services/geminiService';
import Header from './components/Header';
import TextAreaInput from './components/TextAreaInput';
import ResultDisplay from './components/ResultDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import ActionButton from './components/ActionButton';
import ErrorMessage from './components/ErrorMessage';
import DepthSlider from './components/DepthSlider';
import Tabs from './components/Tabs';
import ScoreDisplay from './components/ScoreDisplay';

export type RewriteDepth = 'light' | 'medium' | 'full';
export type ActiveTab = 'humanizer' | 'detector';

const App: React.FC = () => {
  // State for Humanizer tab
  const [inputText, setInputText] = useState<string>('');
  const [humanizedText, setHumanizedText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [rewriteDepth, setRewriteDepth] = useState<RewriteDepth>('full');
  const [humanizerScore, setHumanizerScore] = useState<number | null>(null);
  const [isScoring, setIsScoring] = useState<boolean>(false);

  // State for AI Detector tab
  const [detectorText, setDetectorText] = useState<string>('');
  const [detectorScore, setDetectorScore] = useState<number | null>(null);
  const [isDetecting, setIsDetecting] = useState<boolean>(false);
  const [detectorError, setDetectorError] = useState<string | null>(null);
  
  // State for active tab
  const [activeTab, setActiveTab] = useState<ActiveTab>('humanizer');

  const handleHumanizeClick = useCallback(async () => {
    if (!inputText.trim()) {
      setError('Please enter some text to humanize.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setHumanizedText('');
    setHumanizerScore(null);
    
    try {
      const result = await humanizeText(inputText, rewriteDepth);
      setHumanizedText(result);
      
      setIsScoring(true);
      try {
        const calculatedScore = await getHumanLikenessScore(result);
        setHumanizerScore(calculatedScore);
      } catch (scoreError) {
        console.error(scoreError);
        setHumanizerScore(null);
      } finally {
        setIsScoring(false);
      }

    } catch (err) {
      setError('Failed to humanize text. Please try again later.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [inputText, rewriteDepth]);

  const handleDetectClick = useCallback(async () => {
    if (!detectorText.trim()) {
      setDetectorError('Please enter some text to analyze.');
      return;
    }
    setIsDetecting(true);
    setDetectorError(null);
    setDetectorScore(null);

    try {
      const calculatedScore = await getHumanLikenessScore(detectorText);
      setDetectorScore(calculatedScore);
    } catch (err) {
      setDetectorError('Failed to analyze text. Please try again later.');
      console.error(err);
    } finally {
      setIsDetecting(false);
    }
  }, [detectorText]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 flex flex-col items-center p-4 sm:p-6 lg:p-8 font-sans">
      <div className="w-full max-w-3xl mx-auto">
        <Header />
        <main className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl shadow-2xl shadow-blue-500/10 p-6 sm:p-8 space-y-6 mt-6">
          <Tabs activeTab={activeTab} onTabChange={setActiveTab} />
          
          {activeTab === 'humanizer' && (
            <div className="space-y-6 animate-fade-in">
              <TextAreaInput
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Paste your AI-generated text here..."
                disabled={isLoading}
              />
              
              <DepthSlider
                value={rewriteDepth}
                onChange={(e) => setRewriteDepth(e.target.value as RewriteDepth)}
                disabled={isLoading}
              />

              <ActionButton
                onClick={handleHumanizeClick}
                disabled={isLoading || !inputText.trim()}
              >
                {isLoading ? 'Humanizing...' : 'Humanize Text'}
              </ActionButton>

              {error && <ErrorMessage message={error} />}
              {isLoading && <LoadingSpinner />}
              {humanizedText && !isLoading && (
                <ResultDisplay text={humanizedText} score={humanizerScore} isScoring={isScoring} />
              )}
            </div>
          )}

          {activeTab === 'detector' && (
            <div className="space-y-6 animate-fade-in">
              <TextAreaInput
                value={detectorText}
                onChange={(e) => setDetectorText(e.target.value)}
                placeholder="Paste any text to check its Human-Likeness Score..."
                disabled={isDetecting}
              />

              <ActionButton
                onClick={handleDetectClick}
                disabled={isDetecting || !detectorText.trim()}
              >
                {isDetecting ? 'Analyzing...' : 'Check Score'}
              </ActionButton>
              
              {detectorError && <ErrorMessage message={detectorError} />}
              {isDetecting && <LoadingSpinner />}
              {detectorScore !== null && !isDetecting && (
                <div className="flex flex-col items-center justify-center p-4 bg-gray-800/60 border border-blue-500/20 rounded-xl space-y-4 animate-fade-in">
                  <ScoreDisplay score={detectorScore} />
                </div>
              )}
            </div>
          )}
        </main>
        <footer className="text-center text-sm text-gray-500 mt-8">
          <p>&copy; {new Date().getFullYear()} HumanTextify. Powered by Gemini.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;