import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
// Fix: Updated imports to reflect that LanguageCode is now in types.ts due to refactoring to avoid circular dependencies.
import { translations, languageNames } from '../translations';
import { LanguageCode } from '../types';

const LanguageSelector: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  const handleLanguageChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setLanguage(event.target.value as LanguageCode);
  };

  return (
    <div className="relative inline-block">
      <select
        value={language}
        onChange={handleLanguageChange}
        className="bg-slate-200 text-slate-600 font-semibold py-2 px-4 rounded-md appearance-none focus:outline-none focus:ring-2 focus:ring-sky-400 cursor-pointer"
        aria-label="Select language"
      >
        {(Object.keys(translations) as LanguageCode[]).map((langCode) => (
          <option key={langCode} value={langCode}>
            {languageNames[langCode]}
          </option>
        ))}
      </select>
    </div>
  );
};

export default LanguageSelector;