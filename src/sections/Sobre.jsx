import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Typed from 'typed.js';
import { getAge } from '../utils/date.js';
import ptData from '../data/pt.json';
import enData from '../data/en.json';
import styles from './Sobre.module.css';

/* Realistic metallic silver paperclip */
function SilverPaperclip({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 34 78" fill="none" aria-hidden="true">
      <path
        d="M11 22V56C11 64.5 23 64.5 23 56V16C23 7.5 8 7.5 8 16V58C8 70.5 27 70.5 27 58V24"
        stroke="rgba(0,0,0,0.35)"
        strokeWidth="4.2"
        strokeLinecap="round"
        transform="translate(2, 2)"
      />
      <path
        d="M11 22V56C11 64.5 23 64.5 23 56V16C23 7.5 8 7.5 8 16V58C8 70.5 27 70.5 27 58V24"
        stroke="#cbd5e1"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M10 22V56C10 64.5 22 64.5 22 56V16"
        stroke="#f8fafc"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* Realistic black metal binder clip */
function BlackBinderClip({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 56 54" fill="none" aria-hidden="true">
      <path d="M16 24C8 14 14 4 22 8C26 10 27 16 26 24" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M40 24C48 14 42 4 34 8C30 10 29 16 30 24" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
      <polygon points="10,22 46,22 49,48 7,48" fill="#18181b" stroke="#09090b" strokeWidth="2" strokeLinejoin="round" />
      <rect x="13" y="25" width="30" height="4" rx="1.5" fill="#3f3f46" />
      <circle cx="15" cy="43" r="2.2" fill="#52525b" />
      <circle cx="41" cy="43" r="2.2" fill="#52525b" />
    </svg>
  );
}

/* Glossy 3D Pushpin (orange or forest green) */
function GlossyPushpin({ color = '#d95729', highlight = '#fdba74', className = '' }) {
  return (
    <svg className={className} viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <ellipse cx="20" cy="24" rx="9" ry="7" fill="rgba(0,0,0,0.28)" />
      <circle cx="17" cy="17" r="10.5" fill={color} stroke="#241610" strokeWidth="1.5" />
      <circle cx="15" cy="14" r="6" fill={color} />
      <circle cx="13.5" cy="12.5" r="3" fill={highlight} opacity="0.85" />
    </svg>
  );
}

/* 8-point editorial starburst */
function Starburst({ color = '#d95729', size = 22, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M16 2V30M2 16H30M6.1 6.1L25.9 25.9M25.9 6.1L6.1 25.9"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* Cute die-cut yellow cat-head sticker */
function YellowCatSticker({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 68 62" fill="none" aria-hidden="true">
      <path
        d="M10 21L13 5L25 14H43L55 5L58 21C62 26 63 34 61 42C58 52 47 57 34 57C21 57 10 52 7 42C5 34 6 26 10 21Z"
        fill="#f7f3eb"
        stroke="#e2ddd3"
        strokeWidth="2"
      />
      <path
        d="M14 23L16 10L26 18H42L52 10L54 23C57 27 58 34 56 41C53 48 44 52 34 52C24 52 15 48 12 41C10 34 11 27 14 23Z"
        fill="#eab308"
        stroke="#1c1917"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <line x1="22" y1="32" x2="29" y2="32" stroke="#1c1917" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="39" y1="32" x2="46" y2="32" stroke="#1c1917" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M31 38L34 41L37 38" stroke="#1c1917" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="34" y1="41" x2="34" y2="45" stroke="#1c1917" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

const SCRAP_ICONS = [
  'bx bx-laptop',
  'bx bx-pencil',
  'bx bx-code-alt',
  'bx bx-server',
];

const Sobre = () => {
  const { t, i18n } = useTranslation();
  const typedRef = useRef(null);
  const [selectedService, setSelectedService] = useState(null);

  const isEn = i18n.language?.startsWith('en');
  const servicesList = isEn ? enData.servicos : ptData.servicos;

  useEffect(() => {
    if (!typedRef.current) return undefined;
    const strings = t('about.typed_text', { returnObjects: true });
    const typed = new Typed(typedRef.current, {
      strings: Array.isArray(strings) ? strings : ['Problem solving'],
      typeSpeed: 42,
      backSpeed: 28,
      backDelay: 1500,
      loop: true,
    });
    return () => typed.destroy();
  }, [t, i18n.language]);

  return (
    <section id="sobre" className={styles.aboutSection}>
      <div className={styles.archiveStage}>
        {/* Editorial Masthead Bar */}
        <div className={styles.archiveMasthead}>
          <div className={styles.mastheadLeft}>
            <span className={styles.hmScript}>HM/</span>
            <span className={styles.archiveOval}>ARCHIVE</span>
          </div>
          <span className={styles.mastheadRule} aria-hidden="true" />
          <div className={styles.mastheadRight}>
            <span>{t('about.masthead_tag')}</span>
            <Starburst color="#d95729" size={14} />
            <span>V.01</span>
          </div>
        </div>

        {/* Upper Collage Spread: Polaroid Cluster + Layered Bio Dossier */}
        <div className={styles.collageSpread}>
          {/* Left: Polaroid Cluster */}
          <div className={styles.polaroidCluster}>
            <div className={styles.orangeBacking} aria-hidden="true" />
            <BlackBinderClip className={styles.leftBinderClip} />
            <span className={styles.orangeTapeTop} aria-hidden="true" />

            <div className={styles.polaroidCard}>
              <div className={styles.polaroidImgWrap}>
                <img src="/img/Sobre/sobre.png" alt="Higor Milani" loading="lazy" />
              </div>

              <div className={styles.polaroidSignature}>
                <p className={styles.handName}>Higor Milani</p>
                <svg className={styles.sigCurve} viewBox="0 0 140 12" fill="none" aria-hidden="true">
                  <path d="M4 9C44 2 96 2 136 7" stroke="#292524" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </div>

              <p className={styles.locationLine}>
                <i className="bx bxs-map" aria-hidden="true"></i>
                <span>{t('about.location')}</span>
              </p>

              <div className={styles.pinkFocusTape}>
                <span>{t('about.sticky_focus')}</span>
              </div>
            </div>
          </div>

          {/* Right: Layered Dossier Sheet + Side Archive Tab */}
          <div className={styles.dossierStack}>
            <div className={styles.kraftBacking} aria-hidden="true" />

            {/* Side Vertical Archive Tab */}
            <div className={styles.archiveSideTab} aria-hidden="true">
              <span className={styles.tabOval}>HM</span>
              <span className={styles.tabVerticalText}>{t('about.masthead_tag')}</span>
              <Starburst color="#d95729" size={20} className={styles.tabStar} />
              <svg className={styles.barcodeSvg} viewBox="0 0 60 36" fill="none">
                <rect x="4" y="2" width="52" height="4" fill="#1c1917" />
                <rect x="4" y="8" width="52" height="2" fill="#1c1917" />
                <rect x="4" y="12" width="52" height="5" fill="#1c1917" />
                <rect x="4" y="19" width="52" height="1.5" fill="#1c1917" />
                <rect x="4" y="23" width="52" height="4" fill="#1c1917" />
                <rect x="4" y="29" width="52" height="2" fill="#1c1917" />
                <rect x="4" y="33" width="52" height="2.5" fill="#1c1917" />
              </svg>
            </div>

            {/* Main Cream Paper Sheet */}
            <div className={styles.mainBioPaper}>
              <SilverPaperclip className={styles.topPaperclip} />
              <span className={styles.pageCurl} aria-hidden="true" />

              <div className={styles.sheetTopMeta}>
                <span className={styles.sheetKicker}>{t('about.sheet_kicker')}</span>
                <span className={styles.archiveStamp}>
                  <span>ARCHIVE</span>
                  <small>NO.0907</small>
                </span>
              </div>

              <div className={styles.headlineRow}>
                <div className={styles.condensedTitleWrap}>
                  <h2 className={styles.condensedTitle}>
                    <span>HIGOR</span>
                    <span>MILANI</span>
                  </h2>
                  <svg className={styles.orangeScribble} viewBox="0 0 210 14" fill="none" aria-hidden="true">
                    <path d="M3 10C68 3 142 2 206 8" stroke="#d95729" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </div>

                <div className={styles.tornTagWrap}>
                  <Starburst color="#1c1917" size={18} className={styles.tagStar} />
                  <div className={styles.lovesTag}>
                    <span>{t('about.sticky_loves')}</span>
                  </div>
                  <YellowCatSticker className={styles.miniCatSticker} />
                </div>
              </div>

              <div className={styles.bioParagraph}>
                {t('about.description', { age: getAge('2004-08-15') })
                  .split('\n\n')
                  .map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
              </div>

              <div className={styles.traitsPill}>
                <i className="bx bxs-bolt" aria-hidden="true"></i>
                <span ref={typedRef} />
              </div>
            </div>
          </div>
        </div>

        {/* Middle Divider: ÁREAS DE INTERESSE */}
        <div className={styles.areasHeaderRow}>
          <span className={styles.areasKraftBadge}>
            <Starburst color="#d95729" size={16} />
            <span>{t('about.areas_badge')}</span>
          </span>
          <p className={styles.areasSubtitle}>{t('about.areas_subtitle')}</p>
        </div>

        {/* Bottom 4 Paper Scrap Cards */}
        <div className={styles.scrapsArea}>
          {/* Decorative burnt-orange curved string behind Card 0 */}
          <svg className={styles.orangeStringSvg} viewBox="0 0 110 140" fill="none" aria-hidden="true">
            <path
              d="M4 18C68 -6 96 48 44 82C-4 114 34 138 96 130"
              stroke="#d95729"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>

          <div className={styles.scrapsGrid}>
            {servicesList.map((srv, idx) => (
              <button
                key={srv.id}
                type="button"
                className={`${styles.scrapCard} ${styles[`scrap_${idx}`]}`}
                onClick={() => setSelectedService(srv)}
              >
                {/* Unique Fastener per Card */}
                {idx === 0 && <GlossyPushpin color="#d95729" highlight="#fdba74" className={styles.pinCenter} />}
                {idx === 1 && <SilverPaperclip className={styles.cardClipRight} />}
                {idx === 2 && <GlossyPushpin color="#2d6a4f" highlight="#86efac" className={styles.pinCenter} />}
                {idx === 3 && <BlackBinderClip className={styles.cardBinderRight} />}

                {/* Spiral notebook holes on Card 0 */}
                {idx === 0 && (
                  <span className={styles.notebookHoles} aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                )}

                <div className={styles.scrapIconBox}>
                  <i className={SCRAP_ICONS[idx] || srv.icon} aria-hidden="true"></i>
                </div>

                <h3>{srv.title}</h3>
                <p>{srv.description}</p>

                <span className={styles.scrapCtaTape}>
                  <span>{t('about.view_projects_btn')}</span>
                  <span aria-hidden="true">→</span>
                </span>

                {/* Sage paper & orange wireframe globe peeking at bottom-right of Card 3 */}
                {idx === 3 && (
                  <>
                    <span className={styles.sageCornerScrap} aria-hidden="true" />
                    <svg className={styles.globeWireframe} viewBox="0 0 64 64" fill="none" aria-hidden="true">
                      <circle cx="32" cy="32" r="26" stroke="#d95729" strokeWidth="2.2" />
                      <ellipse cx="32" cy="32" rx="12" ry="26" stroke="#d95729" strokeWidth="1.8" />
                      <line x1="6" y1="32" x2="58" y2="32" stroke="#d95729" strokeWidth="1.8" />
                      <path d="M10 19H54M10 45H54" stroke="#d95729" strokeWidth="1.6" />
                    </svg>
                  </>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Vintage Archive Paper Modal */}
      {selectedService && (
        <div
          className={styles.modalBackdrop}
          onClick={() => setSelectedService(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedService.title}
        >
          <div className={styles.modalPaper} onClick={(e) => e.stopPropagation()}>
            <SilverPaperclip className={styles.modalClip} />
            <div className={styles.modalHeader}>
              <div>
                <span className={styles.modalKicker}>// {selectedService.popup_title}</span>
                <h3>{selectedService.title}</h3>
              </div>
              <button
                type="button"
                className={styles.closeModalBtn}
                onClick={() => setSelectedService(null)}
                aria-label={t('about.close_modal')}
              >
                <i className="bx bx-x"></i>
              </button>
            </div>

            <blockquote className={styles.modalQuote}>
              “{selectedService.popup_cite}{' '}
              <strong>{selectedService.popup_cite_span}</strong>”
              {selectedService.popup_cite_author?.trim() && (
                <footer>{selectedService.popup_cite_author}</footer>
              )}
            </blockquote>

            <div className={styles.modalBody}>
              <p>{selectedService.popup_about_description_p1}</p>
              <p>{selectedService.popup_about_description_p2}</p>
              <p>{selectedService.popup_about_description_p3}</p>
            </div>

            {selectedService.popup_btn_url && (
              <div className={styles.modalFooter}>
                <a
                  href={selectedService.popup_btn_url.replace(/^\.\//, '/')}
                  target={selectedService.popup_btn_download ? undefined : '_blank'}
                  rel={selectedService.popup_btn_download ? undefined : 'noreferrer'}
                  download={selectedService.popup_btn_download || undefined}
                  className={styles.modalActionBtn}
                >
                  <i className="bx bx-link-external"></i>
                  <span>{selectedService.popup_btn}</span>
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default Sobre;
