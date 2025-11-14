import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import '../css/LanguageSwitcher.css';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(i18n.language);
  const ref = useRef(null);

  const languages = [
    { code: 'ru', label: 'Русский' },
    { code: 'en', label: 'English' }
  ];

  const toggleOpen = () => setOpen(!open);

  const handleSelect = (lang) => {
    setSelected(lang.code);
    i18n.changeLanguage(lang.code);
    setOpen(false);
  };

  // закрытие при клике вне компонента
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="custom-select" ref={ref}>
      <div className="custom-select__selected" onClick={toggleOpen}>
        {languages.find(l => l.code === selected)?.label}
      </div>
      {open && (
        <div className="custom-select__options">
          {languages.map((lang) => (
            <div
              key={lang.code}
              className="custom-select__option"
              onClick={() => handleSelect(lang)}
            >
              {lang.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
