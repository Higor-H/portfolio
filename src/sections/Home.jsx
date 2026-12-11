import { useEffect, useRef, useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import Typed from 'typed.js';
import SolarpunkScene from '../components/SolarpunkScene';
import { DieCutSticker, TECH_STICKER_IDS } from '../components/StickerSystem';
import styles from './Home.module.css';

const TECH_ROTATIONS = [-5, 4, -3, 6, -4, 3, -6, 4, -3, 5, -4, 3];

const PILLAR_ICONS = {
  code: 'bx bx-code-alt',
  shield: 'bx bx-shield-quarter',
  data: 'bx bx-data',
  leaf: 'bx bx-leaf',
};

const Home = ({ theme = 'night', onSlapSticker, onOpenStickers }) => {
  const { t, i18n } = useTranslation();
  const typedRef = useRef(null);

  const [moodIndex, setMoodIndex] = useState(0);
  const [waterCount, setWaterCount] = useState(0);
  const [statusKey, setStatusKey] = useState('bot_status_happy');

  useEffect(() => {
    if (!typedRef.current) return undefined;
    const strings = t('home.roles', { returnObjects: true });
    const typed = new Typed(typedRef.current, {
      strings: Array.isArray(strings) ? strings : ['QA Engineer'],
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
      const keys = ['bot_status_happy', 'bot_status_water', 'bot_status_code', 'bot_status_love'];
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

  const pillars = t('home.pillars', { returnObjects: true });

  return (
    <section id="home" className={styles.heroSection}>
      {/* Soft-focus Foreground Botanical Foliage Framing (Depth of Field like mockup) */}
      <div className={`${styles.foliageEdge} ${styles.foliageLeft}`} aria-hidden="true">
        <svg viewBox="0 0 180 420" fill="none">
          <path d="M-10 20C35 30 70 65 82 108C42 105 8 78 -10 20Z" fill="#2b5a34" opacity="0.88" />
          <path d="M-12 105C42 102 88 128 102 172C56 175 16 152 -12 105Z" fill="#3b733b" opacity="0.82" />
          <path d="M-8 190C52 175 96 205 110 250C62 258 18 238 -8 190Z" fill="#234b2c" opacity="0.9" />
          <path d="M-10 278C45 268 95 292 115 335C64 345 20 328 -10 278Z" fill="#467c3b" opacity="0.78" />
          <path d="M-10 355C55 342 118 368 145 415C82 425 25 405 -10 355Z" fill="#2e6034" opacity="0.92" />
        </svg>
      </div>
      <div className={`${styles.foliageEdge} ${styles.foliageRight}`} aria-hidden="true">
        <svg viewBox="0 0 160 360" fill="none">
          <path d="M170 40C120 48 82 78 68 120C110 120 148 92 170 40Z" fill="#234b2c" opacity="0.85" />
          <path d="M172 135C118 130 74 162 60 205C108 208 146 184 172 135Z" fill="#3a713a" opacity="0.75" />
          <path d="M170 245C115 242 75 274 62 320C112 324 148 296 170 245Z" fill="#275330" opacity="0.88" />
        </svg>
      </div>

      <div className={styles.heroGrid}>
        {/* Left Column: Open Editorial Hero Copy */}
        <div className={styles.heroCopy}>
          <div className={styles.badgeRow}>
            <span className={styles.solarPill}>
              <i className="bx bx-leaf" aria-hidden="true"></i>
              <span>{t('home.badge')}</span>
              <span className={styles.onlineDot} aria-hidden="true" />
            </span>
          </div>

          <p className={styles.greeting}>{t('home.greeting')}</p>

          <div className={styles.nameWrap}>
            {/* Glowing Neon Cat Ears perched over "Milani" */}
            <svg
              className={styles.neonCatEars}
              viewBox="0 0 116 42"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M10 38C13 24 18 12 23 6C28 11 36 20 43 26C52 24 64 24 73 26C80 20 88 11 93 6C98 12 103 24 106 38"
                stroke="#fbbf24"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <h1 className={styles.nameTitle}>
              <span className={styles.firstName}>
                Higor
                <svg
                  className={styles.amberUnderline}
                  viewBox="0 0 190 10"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 6C58 2 128 2 188 5"
                    stroke="#f59e0b"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{' '}
              <span className={styles.lastName}>Milani</span>
            </h1>

            {/* Glowing Neon Amber Sun beside name */}
            <svg
              className={styles.neonSun}
              viewBox="0 0 48 48"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="24" cy="24" r="9.5" stroke="#fbbf24" strokeWidth="2.6" />
              <path
                d="M24 5V10M24 38V43M5 24H10M38 24H43M10.6 10.6L14.2 14.2M33.8 33.8L37.4 37.4M37.4 10.6L33.8 14.2M14.2 33.8L10.6 37.4"
                stroke="#fbbf24"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className={styles.terminalBox}>
            <span className={styles.rolePrompt}>&gt; {t('home.role_intro')}:</span>
            <div className={styles.typedRow}>
              <span className={styles.sparkIcon} aria-hidden="true">✦</span>
              <span ref={typedRef} className={styles.typedText} />
            </div>
          </div>

          <p className={styles.bioText}>
            {t('home.description_prefix')}
            <strong>{t('home.description_bold1')}</strong>
            {t('home.description_mid')}
            <strong>{t('home.description_bold2')}</strong>
            {t('home.description_suffix')}
          </p>

          <div className={styles.ctaRow}>
            <a href="#portfolio" className={styles.primaryCta}>
              <i className="bx bxs-right-arrow" aria-hidden="true"></i>
              <span>{t('home.view_projects')}</span>
            </a>

            <a
              href={`/img/${t('home.curriculum_file')}`}
              download={t('home.curriculum_name')}
              className={styles.secondaryCta}
            >
              <i className="bx bx-download" aria-hidden="true"></i>
              <span>{t('home.download_cv')}</span>
            </a>
          </div>

          <div className={styles.socialStrip}>
            <a
              href="https://github.com/Higor-H"
              target="_blank"
              rel="noreferrer"
              aria-label={t('home.links.github')}
              className={styles.socialLink}
            >
              <i className="bx bxl-github" aria-hidden="true"></i>
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/higor-milani/"
              target="_blank"
              rel="noreferrer"
              aria-label={t('home.links.linkedin')}
              className={styles.socialLink}
            >
              <i className="bx bxl-linkedin-square" aria-hidden="true"></i>
              <span>LinkedIn</span>
            </a>
            <a
              href="https://linktr.ee/Higor_Milani"
              target="_blank"
              rel="noreferrer"
              aria-label={t('home.links.linktree')}
              className={styles.socialLink}
            >
              <i className="bx bxs-tree" aria-hidden="true"></i>
              <span>Linktree</span>
            </a>
            <a
              href="https://www.instagram.com/higor.milani/"
              target="_blank"
              rel="noreferrer"
              aria-label={t('home.links.instagram')}
              className={styles.socialLink}
            >
              <i className="bx bxl-instagram" aria-hidden="true"></i>
              <span>Instagram</span>
            </a>
          </div>
        </div>

        {/* Right Column: Interactive 3D Low-Poly CRT-Bot Diorama */}
        <div className={styles.stationVisual}>
          <div className={styles.stationBanner}>
            <span className={styles.bannerCmd}>
              <span className={styles.cmdCaret}>&gt;</span> {t('home.station_banner')}
            </span>
            <div className={styles.bannerRight}>
              <span className={styles.statusDots} aria-hidden="true">
                <i className={styles.dotGreen} />
                <i className={styles.dotAmber} />
                <i className={styles.dotGold} />
              </span>
            </div>
          </div>

          <div className={styles.visualStage}>
            <div className={styles.stageDecalTopLeft}>
              <DieCutSticker
                id="hello-higor"
                size="md"
                rotate={-8}
                interactive
                onClick={() => onSlapSticker && onSlapSticker('hello-higor')}
              />
            </div>
            <div className={styles.stageDecalRight}>
              <DieCutSticker
                id="bang-bang"
                size="sm"
                rotate={11}
                interactive
                onClick={() => onSlapSticker && onSlapSticker('bang-bang')}
              />
            </div>
            <div className={styles.threeWrap}>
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
            <div className={styles.circuitEdgeAccent} aria-hidden="true" />
          </div>

          <div className={styles.threeControls}>
            <button type="button" onClick={handleCycleMood} className={styles.deckBtn}>
              <i className="bx bx-smile" aria-hidden="true"></i>
              <span>{t('home.bot_btn_mood')}</span>
            </button>
            <button type="button" onClick={handleWaterMoss} className={`${styles.deckBtn} ${styles.waterBtn}`}>
              <span>{t('home.bot_btn_water')}</span>
            </button>
            <button type="button" onClick={handlePressStart} className={`${styles.deckBtn} ${styles.startBtn}`}>
              <i className="bx bx-joystick" aria-hidden="true"></i>
              <span>{t('home.bot_btn_start')}</span>
            </button>
          </div>
          <p className={styles.dioramaHint}>{t('home.bot_hint')}</p>
        </div>
      </div>

      {/* Bottom 4-Column Capability Strip */}
      {Array.isArray(pillars) && (
        <div className={styles.pillarsBar}>
          {pillars.map((item, idx) => (
            <div key={item.title} className={styles.pillarItem}>
              <span
                className={`${styles.pillarIcon} ${idx === 0 ? styles.pillarIconAmber : styles.pillarIconEmerald}`}
                aria-hidden="true"
              >
                <i className={PILLAR_ICONS[item.icon] || 'bx bx-chip'}></i>
              </span>
              <div className={styles.pillarText}>
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tech Stack Street-Graffiti Sticker Wall */}
      <div className={styles.techStickerWall}>
        <div className={styles.wallHeader}>
          <span className={styles.wallTitle}>
            <i className="bx bxs-sticker" aria-hidden="true"></i>
            {t('home.tech_stickers_title')}
          </span>
          {onOpenStickers && (
            <button type="button" onClick={onOpenStickers} className={styles.openPackBtn}>
              <i className="bx bx-collection" aria-hidden="true"></i>
              <span>{t('home.open_sticker_pack')}</span>
            </button>
          )}
        </div>

        <div className={styles.stickerStrip}>
          {TECH_STICKER_IDS.map((id, idx) => (
            <DieCutSticker
              key={id}
              id={id}
              size="sm"
              rotate={TECH_ROTATIONS[idx % TECH_ROTATIONS.length]}
              interactive
              onClick={() => onSlapSticker && onSlapSticker(id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Home;
