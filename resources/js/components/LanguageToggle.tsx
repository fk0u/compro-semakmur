import React from 'react';
import styled from 'styled-components';

interface LanguageToggleProps {
    language: string;
    changeLanguage: (lng: string) => void;
}

const LanguageToggle: React.FC<LanguageToggleProps> = ({ language, changeLanguage }) => {
    return (
        <StyledWrapper>
            <div className="language-switch">
                <input
                    type="checkbox"
                    id="language-toggle"
                    className="language-switch__input"
                    checked={language === 'en'}
                    onChange={() => changeLanguage(language === 'id' ? 'en' : 'id')}
                />
                <label htmlFor="language-toggle" className="language-switch__label">
                    <span className={`language-switch__text language-switch__text--id ${language === 'id' ? 'active' : ''}`}>ID</span>
                    <span className={`language-switch__text language-switch__text--en ${language === 'en' ? 'active' : ''}`}>EN</span>
                    <span className="language-switch__slider"></span>
                </label>
            </div>
        </StyledWrapper>
    );
}

const StyledWrapper = styled.div`
  .language-switch {
    position: relative;
    width: 70px;
    height: 32px;
    display: flex;
    align-items: center;
  }

  .language-switch__input {
    display: none;
  }

  .language-switch__label {
    width: 100%;
    height: 100%;
    background-color: #f1f5f9;
    border-radius: 999px;
    position: relative;
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 8px;
    box-shadow: inset 0 2px 4px rgba(0,0,0,0.05);
    transition: background-color 0.3s ease;
    border: 1px solid #e2e8f0;
  }

  /* Dark mode support via parent class or media query if needed, 
     but here we rely on the component usage context or global styles. 
     Since styled-components encapsulates, we might need to pass theme prop or use CSS variables.
     Let's use CSS variables that are likely set in global CSS or Tailwind.
  */
  
  :global(.dark) .language-switch__label {
    background-color: #1e293b;
    border-color: #334155;
  }

  .language-switch__text {
    font-size: 11px;
    font-weight: 800;
    z-index: 2;
    color: #94a3b8;
    transition: color 0.3s ease;
    user-select: none;
  }

  .language-switch__text.active {
    color: #2563eb;
  }

  .language-switch__slider {
    position: absolute;
    top: 3px;
    left: 3px;
    width: 30px;
    height: 24px;
    background-color: white;
    border-radius: 999px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    transition: transform 0.3s cubic-bezier(0.4, 0.0, 0.2, 1);
    z-index: 1;
  }

  .language-switch__input:checked ~ .language-switch__label .language-switch__slider {
    transform: translateX(32px);
  }
`;

export default LanguageToggle;
