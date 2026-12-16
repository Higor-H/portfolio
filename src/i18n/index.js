import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import pt from './locales/pt.json';
import en from './locales/en.json';

export function normalizeLang(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const lower = raw.trim().toLowerCase();
  if (lower === 'en' || lower.startsWith('en-')) return 'en';
  if (lower === 'pt' || lower === 'pt-br' || lower.startsWith('pt-')) return 'pt-BR';
  return null;
}

const getInitialLanguage = () => {
  // 1. Verifica se a URL tem um idioma específico (ex: /en, /pt-BR, /pt)
  const pathLang = normalizeLang(window.location.pathname.split('/')[1]);
  if (pathLang) {
    try {
      localStorage.setItem('userLanguage', pathLang);
    } catch {
      // Ignore storage errors
    }
    return pathLang;
  }

  // 2. Verifica se o usuário já escolheu um idioma antes
  try {
    const savedLanguage = normalizeLang(localStorage.getItem('userLanguage'));
    if (savedLanguage) {
      if (localStorage.getItem('userLanguage') !== savedLanguage) {
        localStorage.setItem('userLanguage', savedLanguage);
      }
      return savedLanguage;
    }
  } catch {
    // Ignore storage errors
  }

  // 3. Detecta o idioma do navegador
  const detectedLang = normalizeLang(navigator.language) || 'pt-BR';
  try {
    localStorage.setItem('userLanguage', detectedLang);
  } catch {
    // Ignore storage errors
  }
  return detectedLang;
};

void i18n.use(initReactI18next).init({
  resources: {
    'pt-BR': { translation: pt },
    pt: { translation: pt },
    en: { translation: en },
  },
  lng: getInitialLanguage(),
  fallbackLng: 'pt-BR',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
