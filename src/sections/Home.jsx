import { useEffect, useRef, useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import Typed from 'typed.js';
import SolarpunkScene from '../components/SolarpunkScene';
import { DieCutSticker } from '../components/StickerSystem';
import styles from './Home.module.css';

const Home = ({ theme = 'day' }) => {
  const { t, i18n } = useTranslation();
  const typedRef = useRef(null);

  const [moodIndex, setMoodIndex] = useState(0);
  const [waterCount, setWaterCount] = useState(0);
  const [statusKey, setStatusKey] = useState('bot_status_happy');

  useEffect(() => {
    if (!typedRef.current) return undefined;
    const strings = t('home.roles', { returnObjects: true });
    const typed = new Typed(typedRef.current, {
      strings: Array.isArray(strings) ? strings : ['Full Stack Developer'],
      typeSpeed: 42,
      backSpeed: 28,
      backDelay: 1500,
      loop: true,
    });
    return () => typed.destroy();
  }, [t, i18n.language]);

  const handleCycleMood = useCallback(() => {
    setMoodIndex((prev) => {
      const next = (prev + 1) % 4;
      const keys = ['bot_status_happy', 'bot_status_code', 'bot_status_happy', 'bot_status_love'];
      setStatusKey(keys[next]);
      return next;
    });
  }, []);

  const handleWaterMoss = () => {
    setWaterCount((prev) => prev + 1);
    setMoodIndex(1);
    setStatusKey('bot_status_water');
  };

  const handlePressStart = () => {
    setMoodIndex(2);
    setStatusKey('bot_status_code');
  };

  return (
    <section id="home" className={styles.heroSection}>
      <div className={styles.heroGrid}>
        {/* Left: Tactile Solarpunk Field Card */}
        <div className={styles.fieldCard}>
          <span className={`sp-tape ${styles.topTape}`} aria-hidden="true" />

          <div className={styles.stickyCorner}>
            <span>{t('home.sticky_note')}</span>
          </div>

          <div className={styles.badgeRow}>
            <span className={styles.osBadge}>
              <span className={styles.pulseDot} />
              {t('home.badge')}
            </span>
          </div>

          <p className={styles.greeting}>{t('home.greeting')}</p>

          <div className={styles.titleRow}>
            <h1 className={styles.nameTitle}>Higor Milani</h1>
            <DieCutSticker id="sun-graffiti" rotate={9} className={styles.sunSticker} />
          </div>

          <div className={styles.terminalRoleBox}>
            <span className={styles.rolePrompt}>&gt; {t('home.role_intro')}:</span>
            <div className={styles.typedLine}>
              <span ref={typedRef} className={styles.typedText} />
            </div>
          </div>

          <p className={styles.bioText}>{t('home.description')}</p>

          <div className={styles.ctaRow}>
            <a
              href={`/img/${t('home.curriculum_file')}`}
              download={t('home.curriculum_name')}
              className={styles.primaryBtn}
            >
              <i className="bx bxs-download"></i>
              <span>{t('home.download_cv')}</span>
            </a>

            <a href="#portfolio" className={styles.secondaryBtn}>
              <i className="bx bxs-cabinet"></i>
              <span>{t('home.explore_btn')}</span>
            </a>
          </div>

          <div className={styles.socialStrip}>
            <a
              href="https://github.com/Higor-H"
              target="_blank"
              rel="noreferrer"
              aria-label={t('home.links.github')}
              className={styles.socialKey}
            >
              <i className="bx bxl-github" aria-hidden="true"></i>
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/higor-milani/"
              target="_blank"
              rel="noreferrer"
              aria-label={t('home.links.linkedin')}
              className={styles.socialKey}
            >
              <i className="bx bxl-linkedin-square" aria-hidden="true"></i>
              <span>LinkedIn</span>
            </a>
            <a
              href="https://linktr.ee/Higor_Milani"
              target="_blank"
              rel="noreferrer"
              aria-label={t('home.links.linktree')}
              className={styles.socialKey}
            >
              <i className="bx bxs-tree" aria-hidden="true"></i>
              <span>Linktree</span>
            </a>
            <a
              href="https://www.instagram.com/higor.milani/"
              target="_blank"
              rel="noreferrer"
              aria-label={t('home.links.instagram')}
              className={styles.socialKey}
            >
              <i className="bx bxl-instagram" aria-hidden="true"></i>
              <span>Instagram</span>
            </a>
          </div>
        </div>

        {/* Right: Interactive 3D Low-Poly CRT-Bot Diorama */}
        <div className={styles.dioramaDeck}>
          <div className={styles.dioramaTopBar}>
            <span className={styles.deckLabel}>
              <i className="bx bx-cube-alt"></i> {t('home.bot_label')}
            </span>
            <DieCutSticker id="flow-locker" rotate={-4} className={styles.flowSticker} />
          </div>

          <div className={styles.skyViewport}>
            <div className={styles.sunRays} aria-hidden="true" />
            <SolarpunkScene
              moodIndex={moodIndex}
              waterCount={waterCount}
              theme={theme}
              onBotClick={handleCycleMood}
            />
            <div className={styles.crtTicker}>
              <span className={styles.tickerDot} />
              <span>{t(`home.${statusKey}`)}</span>
            </div>
          </div>

          <div className={styles.consoleButtons}>
            <button type="button" onClick={handleCycleMood} className={styles.deckBtn}>
              <i className="bx bx-smile"></i> {t('home.bot_btn_mood')}
            </button>
            <button type="button" onClick={handleWaterMoss} className={`${styles.deckBtn} ${styles.waterBtn}`}>
              {t('home.bot_btn_water')}
            </button>
            <button type="button" onClick={handlePressStart} className={`${styles.deckBtn} ${styles.startBtn}`}>
              <i className="bx bx-joystick"></i> {t('home.bot_btn_start')}
            </button>
          </div>
          <p className={styles.dioramaHint}>{t('home.bot_hint')}</p>
        </div>
      </div>
    </section>
  );
};

export default Home;
