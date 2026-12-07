import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Typed from 'typed.js';
import SectionHeader from '../components/Sections_Header';
import { DieCutSticker } from '../components/StickerSystem';
import { getAge } from '../utils/date.js';
import ptData from '../data/pt.json';
import enData from '../data/en.json';
import styles from './Sobre.module.css';

const PIN_COLORS = ['#e63946', '#2a9d8f', '#3a86ff', '#ffbe0b'];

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
      backDelay: 1400,
      loop: true,
    });
    return () => typed.destroy();
  }, [t, i18n.language]);

  return (
    <section id="sobre" className={styles.aboutSection}>
      <SectionHeader
        kicker={t('about.kicker')}
        title={t('about.title') + ' '}
        span={t('about.span')}
      />

      {/* Sunlit Sage Wallpaper + Wooden Corkboard Frame (Inspired by Ref #2!) */}
      <div className={styles.wallpaperStage}>
        <div className={styles.corkFrame}>
          <div className={styles.corkSurface}>
            {/* Venetian blind sunlight beams */}
            <div className={styles.venetianSunbeams} aria-hidden="true" />

            <div className={styles.boardTopGrid}>
              {/* Pinned Polaroid Photo */}
              <div className={styles.polaroidCard}>
                <span className={styles.pushPinRed} aria-hidden="true" />
                <div className={styles.polaroidImgWrap}>
                  <img src="/img/Sobre/sobre.png" alt="Higor Milani" loading="lazy" />
                </div>
                <p className={styles.polaroidCaption}>{t('about.polaroid_caption')}</p>

                <div className={styles.miniStickyPink}>
                  <span>{t('about.sticky_focus')}</span>
                </div>
              </div>

              {/* Main Pinned Bio Paper Note */}
              <div className={styles.bioNotePaper}>
                <span className={styles.pushPinBlue} aria-hidden="true" />
                <span className={`sp-tape ${styles.noteTape}`} aria-hidden="true" />

                <div className={styles.showtimeBanner}>
                  <span>{t('about.sticky_loves')}</span>
                  <DieCutSticker id="cat-coffee" rotate={8} />
                </div>

                <div className={styles.traitsTicker}>
                  <i className="bx bxs-bolt"></i>
                  <span ref={typedRef} />
                </div>

                <p className={styles.bioParagraph}>
                  {t('about.description', { age: getAge('2004-08-15') })}
                </p>
              </div>
            </div>

            {/* Bottom Corkboard Row: 4 Pinned Craft / Specialty Zine Cards */}
            <div className={styles.specialtiesBlock}>
              <h3 className={styles.boardSubheading}>
                <i className="bx bxs-pin"></i> {t('about.specialties_title')}
              </h3>

              <div className={styles.zineGrid}>
                {servicesList.map((srv, idx) => (
                  <button
                    key={srv.id}
                    type="button"
                    className={styles.zineCard}
                    onClick={() => setSelectedService(srv)}
                    style={{ '--pin-color': PIN_COLORS[idx % PIN_COLORS.length] }}
                  >
                    <span className={styles.zinePin} aria-hidden="true" />
                    <div className={styles.zineIcon}>
                      <i className={srv.icon}></i>
                    </div>
                    <h4>{srv.title}</h4>
                    <p>{srv.description}</p>
                    <span className={styles.readMoreTag}>
                      {t('about.read_more')} <i className="bx bx-right-arrow-alt"></i>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Clean Accessible Zine Modal when clicking any of the 4 pinned cards */}
      {selectedService && (
        <div
          className={styles.modalBackdrop}
          onClick={() => setSelectedService(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedService.title}
        >
          <div className={styles.modalPaper} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <div>
                <span className={styles.modalKicker}>{selectedService.popup_title}</span>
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
              “{selectedService.popup_cite}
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
