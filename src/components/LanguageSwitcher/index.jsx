import { useTranslation } from 'react-i18next';
import { useNavigate, useLocation } from 'react-router-dom';
import styles from './style.module.css';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const isEn = i18n.language?.startsWith('en');

  const changeLanguage = async (lang) => {
    try {
      localStorage.setItem('userLanguage', lang);
    } catch {
      // Ignore storage restrictions
    }
    await i18n.changeLanguage(lang);
    const rest = location.pathname.replace(/^\/(pt-br|pt|en)(?=\/|$)/i, '');
    navigate(`/${lang}${rest}${location.hash || ''}`);
  };

  return (
    <div className={styles.languageSwitcher} role="group" aria-label="Language Switcher">
      <button
        type="button"
        onClick={() => changeLanguage('pt-BR')}
        className={!isEn ? styles.active : ''}
      >
        PT
      </button>
      <button
        type="button"
        onClick={() => changeLanguage('en')}
        className={isEn ? styles.active : ''}
      >
        EN
      </button>
    </div>
  );
};

export default LanguageSwitcher;
