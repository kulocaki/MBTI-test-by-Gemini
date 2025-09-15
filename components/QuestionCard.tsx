import React from 'react';
import { Question } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface QuestionCardProps {
  question: Question;
  onAnswer: (value: string) => void;
  questionNumber: number;
  totalQuestions: number;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, onAnswer, questionNumber, totalQuestions }) => {
  const { t } = useLanguage();
  const progressPercentage = (questionNumber / totalQuestions) * 100;

  const translatedQuestion = t.questions[question.id - 1];

  return (
    <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-2xl">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <p className="text-sm font-semibold text-sky-600">{t.questionLabel(questionNumber, totalQuestions)}</p>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-2.5">
          <div className="bg-sky-500 h-2.5 rounded-full transition-all duration-500" style={{ width: `${progressPercentage}%` }}></div>
        </div>
      </div>

      <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-8 text-center">{translatedQuestion.question}</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {question.options.map((option, index) => (
          <button
            key={option.value}
            onClick={() => onAnswer(option.value)}
            className="w-full text-left p-6 bg-slate-50 rounded-lg border-2 border-transparent hover:border-sky-500 hover:bg-sky-50 transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-sky-300"
          >
            <p className="text-lg font-medium text-slate-700">{translatedQuestion.options[index]}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;
