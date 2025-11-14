import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import enTranslation from './translation/enTranslation.json';
import ruTranslation from './translation/ruTranslation.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: enTranslation },
      ru: { translation: ruTranslation }
    },
    fallbackLng: 'ru',
    interpolation: { escapeValue: false }
  });


export default i18n;
