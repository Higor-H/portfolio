import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../LanguageSwitcher/index.jsx';
import styles from './style.module.css';

const NAV_IDS = ['home', 'sobre', 'timeline', 'portfolio', 'destaques', 'contato'];

const Header = ({
  theme = 'day',
  onToggleTheme,
  isStickerOpen = false,
  onToggleStickers,
  stickerCount = 0,
}) => {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [clockText, setClockText] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      setClockText(`${hh}:${mm}`);
    };
    updateClock();
    const timer = setInterval(updateClock, 15000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);

      let current = 'home';
      for (const id of NAV_IDS) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop - 180;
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
    { id: 'home', label: t('header.home'), icon: 'bx-terminal' },
    { id: 'sobre', label: t('header.about'), icon: 'bx-pin' },
    { id: 'timeline', label: t('header.timeline'), icon: 'bx-git-branch' },
    { id: 'portfolio', label: t('header.portfolio'), icon: 'bx-cabinet' },
    { id: 'destaques', label: t('header.highlights'), icon: 'bx-tv' },
    { id: 'contato', label: t('header.contact'), icon: 'bx-envelope' },
  ];

  return (
    <header className={`${styles.headerWrap} ${scrolled ? styles.scrolled : ''}`} id="header">
      <div className={styles.hudBar}>
        <a href="#home" className={styles.brand}>
          <span className={styles.crtIcon} aria-hidden="true">
            <span>×‿×</span>
          </span>
          <div className={styles.brandMeta}>
            <span className={styles.brandName}>HIGOR.MILANI</span>
            <span className={styles.pixelStatus}>
              <i className="bx bxs-sun"></i> {clockText || 'SOLAR'} • {t('hud.solar_power')}
            </span>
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
          <button
            type="button"
            onClick={onToggleStickers}
            className={`${styles.toolBtn} ${styles.stickerTrigger} ${isStickerOpen ? styles.toolActive : ''}`}
            title={t('hud.sticker_drawer_title')}
          >
            <i className="bx bxs-sticker"></i>
            <span className={styles.btnLabel}>{t('hud.sticker_btn')}</span>
            {stickerCount > 0 && <b className={styles.countBadge}>{stickerCount}</b>}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className={styles.toolBtn}
            aria-label={t('hud.biome_toggle_label')}
            title={t('hud.biome_toggle_label')}
          >
            <i className={theme === 'night' ? 'bx bxs-moon' : 'bx bxs-sun'}></i>
            <span className={styles.btnLabel}>
              {theme === 'night' ? t('hud.biome_night') : t('hud.biome_day')}
            </span>
          </button>

          <LanguageSwitcher />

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
