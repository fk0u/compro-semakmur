import React from 'react';

interface LanguageToggleProps {
  language: string;
  changeLanguage: (lng: string) => void;
}

const LanguageToggle: React.FC<LanguageToggleProps> = ({ language, changeLanguage }) => {
  return (
    <div className="relative w-[70px] h-[32px] flex items-center">
      <input
        type="checkbox"
        id="language-toggle"
        className="peer sr-only"
        checked={language === 'en'}
        onChange={() => changeLanguage(language === 'id' ? 'en' : 'id')}
      />
      <label
        htmlFor="language-toggle"
        className="w-full h-full bg-slate-100 dark:bg-slate-800 rounded-full relative cursor-pointer flex justify-between items-center px-2 shadow-inner transition-colors border border-slate-200 dark:border-slate-700"
      >
        {/* Slider */}
        <span className="absolute top-[3px] left-[3px] w-[30px] h-[24px] bg-gradient-to-br from-[#2383F4] to-[#42D0A3] dark:bg-slate-700 dark:from-transparent dark:to-transparent rounded-full shadow-sm transition-transform duration-300 ease-out z-0 peer-checked:translate-x-[32px]"
          style={{ transform: language === 'en' ? 'translateX(32px)' : 'translateX(0)' }}
        ></span>

        {/* Text Labels */}
        <span className={`text-[11px] font-extrabold z-10 transition-colors duration-300 select-none ${language === 'id' ? 'text-white' : 'text-slate-400 dark:text-slate-500'}`}>
          ID
        </span>
        <span className={`text-[11px] font-extrabold z-10 transition-colors duration-300 select-none ${language === 'en' ? 'text-white' : 'text-slate-400 dark:text-slate-500'}`}>
          EN
        </span>
      </label>
    </div>
  );
}

export default LanguageToggle;
