import React, { useState } from 'react';
import { MBTIResult } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface ResultCardProps {
  result: MBTIResult;
  onRestart: () => void;
}

const ListItem: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <li className="flex items-start">
        <svg className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
        <span className="text-slate-700">{children}</span>
    </li>
);

const ResultCard: React.FC<ResultCardProps> = ({ result, onRestart }) => {
  const [isCopied, setIsCopied] = useState(false);
  const { t } = useLanguage();

  const handleShare = async () => {
    const shareText = `I discovered I'm an ${result.type}! Find out your personality type.`;
    const shareUrl = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'My MBTI Personality Type',
          text: shareText,
          url: shareUrl,
        });
      } catch (error) {
        console.error('Error sharing result:', error);
      }
    } else {
      try {
        await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000); // Reset after 2 seconds
      } catch (error) {
        console.error('Failed to copy result to clipboard:', error);
        alert('Failed to copy result. Please copy it manually.');
      }
    }
  };


  return (
    <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-3xl">
      <div className="text-center mb-8">
        <p className="text-xl text-slate-500">{t.resultTitle}</p>
        <h1 className="text-6xl font-extrabold text-sky-600 tracking-tight">{result.type}</h1>
      </div>

      <div className="space-y-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 border-b-2 border-sky-200 pb-2 mb-4">{t.descriptionLabel}</h2>
          <p className="text-slate-600 leading-relaxed">{result.description}</p>
        </div>
        
        <div>
          <h2 className="text-2xl font-bold text-slate-800 border-b-2 border-sky-200 pb-2 mb-4">{t.strengthsLabel}</h2>
          <ul className="space-y-3">
            {result.strengths.map((strength, index) => (
              <ListItem key={index}>{strength}</ListItem>
            ))}
          </ul>
        </div>
        
        <div>
          <h2 className="text-2xl font-bold text-slate-800 border-b-2 border-sky-200 pb-2 mb-4">{t.careersLabel}</h2>
           <ul className="space-y-3">
            {result.careerSuggestions.map((career, index) => (
              <ListItem key={index}>{career}</ListItem>
            ))}
          </ul>
        </div>
      </div>

      <div className="text-center mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
        <button
          onClick={onRestart}
          className="bg-sky-500 text-white font-bold py-3 px-8 rounded-full hover:bg-sky-600 transition-all duration-300 transform hover:scale-105 shadow-lg focus:outline-none focus:ring-4 focus:ring-sky-300 w-full sm:w-auto"
        >
          {t.restartButton}
        </button>
        <button
          onClick={handleShare}
          className="flex items-center justify-center gap-2 bg-transparent border-2 border-sky-500 text-sky-600 font-bold py-3 px-8 rounded-full hover:bg-sky-50 transition-all duration-300 transform hover:scale-105 shadow-lg focus:outline-none focus:ring-4 focus:ring-sky-300 w-full sm:w-auto"
          aria-label="Share your result"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12s-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"></path></svg>
          <span>{isCopied ? t.copiedButton : t.shareButton}</span>
        </button>
      </div>
    </div>
  );
};

export default ResultCard;