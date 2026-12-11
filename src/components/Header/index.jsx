import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../LanguageSwitcher/index.jsx';
import styles from './style.module.css';

const NAV_IDS = ['home', 'portfolio', 'timeline', 'destaques', 'sobre', 'contato'];

const Header = ({
  theme = 'night',
  onToggleTheme,
  isStickerOpen = false,
  onToggleStickers,
  stickerCount = 0,
}) => {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      let current = 'home';
      for (const id of NAV_IDS) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop - 190;
          if (y >= top) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: t('header.home'), icon: 'bx-home-alt-2' },
    { id: 'portfolio', label: t('header.portfolio'), icon: 'bx-layer' },
    { id: 'timeline', label: t('header.timeline'), icon: 'bx-briefcase-alt-2' },
    { id: 'destaques', label: t('header.highlights'), icon: 'bx-code-alt' },
    { id: 'sobre', label: t('header.about'), icon: 'bx-user' },
    { id: 'contato', label: t('header.contact'), icon: 'bx-envelope' },
  ];

  return (
    <header className={`${styles.headerWrap} ${scrolled ? styles.scrolled : ''}`} id="header">
      <div className={styles.hudBar}>
        <a href="#home" className={styles.brand}>
          <span className={styles.catLogo} aria-hidden="true">
            <svg viewBox="0 0 44 38" width="36" height="32" fill="none">
              <path
                d="M7 14L9 4L16.5 9.5C18.2 9 20.1 8.8 22 8.8C23.9 8.8 25.8 9 27.5 9.5L35 4L37 14C39 16.5 40 19.6 40 23C40 30.2 32.5 34.5 22 34.5C11.5 34.5 4 30.2 4 23C4 19.6 5 16.5 7 14Z"
                fill="rgba(245, 158, 11, 0.1)"
                stroke="#fbbf24"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <path
                d="M14.5 18.5L19.5 21.5L14.5 24.5"
                stroke="#fbbf24"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <line
                x1="22"
                y1="24.5"
                x2="28.5"
                y2="24.5"
                stroke="#fbbf24"
                strokeWidth="2.3"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <div className={styles.brandMeta}>
            <span className={styles.brandName}>HIGOR MILANI</span>
            <span className={styles.brandSub}>{t('header.brand_subtitle')}</span>
          </div>
        </a>

        <nav className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`} aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`${styles.navLink} ${activeSection === item.id ? styles.active : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              <i className={`bx ${item.icon}`} aria-hidden="true"></i>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className={styles.controls}>
          <a href="#contato" className={styles.availPill}>
            <span className={styles.availDot} aria-hidden="true" />
            <span>{t('header.available')}</span>
          </a>

          <button
            type="button"
            onClick={onToggleStickers}
            className={`${styles.iconBtn} ${isStickerOpen ? styles.toolActive : ''}`}
            aria-label={t('hud.sticker_drawer_title')}
            title={t('hud.sticker_drawer_title')}
          >
            <i className="bx bxs-sticker"></i>
            {stickerCount > 0 && <b className={styles.countBadge}>{stickerCount}</b>}
          </button>

          <LanguageSwitcher />

          <button
            type="button"
            onClick={onToggleTheme}
            className={styles.themeBtn}
            aria-label={t('hud.biome_toggle_label')}
            title={t('hud.biome_toggle_label')}
          >
            <i className={theme === 'night' ? 'bx bx-sun' : 'bx bx-moon'}></i>
          </button>

          <button
            type="button"
            className={styles.menuBtn}
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={isMenuOpen}
          >
            <i className={isMenuOpen ? 'bx bx-x' : 'bx bx-menu'}></i>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
