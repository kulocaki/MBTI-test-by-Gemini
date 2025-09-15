import React, { useState, useCallback } from 'react';
import { GameState, MBTIResult } from './types';
import { QUESTIONS } from './constants';
import { getMBTIResult } from './services/geminiService';
import WelcomeScreen from './components/WelcomeScreen';
import QuestionCard from './components/QuestionCard';
import ResultCard from './components/ResultCard';
import LanguageSelector from './components/LanguageSelector';
import { useLanguage } from './contexts/LanguageContext';

// Fix: Replaced placeholder content with a functional App component.
// This component manages the application's state and renders different
// views (welcome, quiz, loading, results) based on the current game state.
function App() {
  const [gameState, setGameState] = useState<GameState>('welcome');
  const [answers, setAnswers] = useState<string[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [result, setResult] = useState<MBTIResult | null>(null);
  const { language, t } = useLanguage();

  const handleStart = () => {
    setGameState('quiz');
  };

  const handleRestart = () => {
    setGameState('welcome');
    setAnswers([]);
    setCurrentQuestionIndex(0);
    setResult(null);
  };

  const handleAnswer = useCallback(async (answer: string) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setGameState('loading');
      try {
        const mbtiResult = await getMBTIResult(newAnswers, language);
        setResult(mbtiResult);
        setGameState('finished');
      } catch (error) {
        console.error("Failed to get MBTI result:", error);
        // Fallback to welcome screen on error
        handleRestart();
      }
    }
  }, [answers, currentQuestionIndex, language]);

  const renderContent = () => {
    switch (gameState) {
      case 'welcome':
        return <WelcomeScreen onStart={handleStart} />;
      case 'quiz':
        return (
          <QuestionCard
            question={QUESTIONS[currentQuestionIndex]}
            onAnswer={handleAnswer}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={QUESTIONS.length}
          />
        );
      case 'loading':
        return (
          <div className="text-center p-8 max-w-2xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">{t.loadingTitle}</h1>
            <p className="text-lg text-slate-600 mb-8">{t.loadingDescription}</p>
            <div className="flex justify-center items-center">
              <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-sky-500"></div>
            </div>
          </div>
        );
      case 'finished':
        return result ? <ResultCard result={result} onRestart={handleRestart} /> : null;
      default:
        return null;
    }
  };

  return (
    <div className="bg-slate-100 min-h-screen flex flex-col items-center justify-center p-4 font-sans relative">
      <header className="absolute top-4 right-4 z-10">
        <LanguageSelector />
      </header>
      <main className="w-full flex-grow flex items-center justify-center">
        {renderContent()}
      </main>
      <footer className="w-full text-center p-4 text-slate-500 text-sm">
        {t.footerText}
      </footer>
    </div>
  );
}

export default App;
