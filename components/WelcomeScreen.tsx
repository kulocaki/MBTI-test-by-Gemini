import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  const { t } = useLanguage();

  return (
    <div className="text-center p-8 max-w-2xl mx-auto">
      <div className="mb-6">
        <svg className="w-24 h-24 mx-auto text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21v-1a6 6 0 00-5.197-5.977M9 21a6 6 0 01-6-6v-1a6 6 0 016-6h6a6 6 0 016 6v1a6 6 0 01-6 6H9z"></path></svg>
      </div>
      <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">{t.welcomeTitle}</h1>
      <p className="text-lg text-slate-600 mb-8">
        {t.welcomeDescription}
      </p>
      <button
        onClick={onStart}
        className="bg-sky-500 text-white font-bold py-3 px-8 rounded-full hover:bg-sky-600 transition-all duration-300 transform hover:scale-105 shadow-lg focus:outline-none focus:ring-4 focus:ring-sky-300"
      >
        {t.startButton}
      </button>
    </div>
  );
};

export default WelcomeScreen;
