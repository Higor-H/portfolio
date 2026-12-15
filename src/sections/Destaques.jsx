import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import SectionHeader from '../components/Sections_Header';
import { DieCutSticker } from '../components/StickerSystem';
import styles from './Destaques.module.css';

const DEMO_DAY_URL =
  'https://www.atitus.edu.br/Noticia/em-sua-primeira-edicao-atitus-demo-day-reune-122-estudantes-e-apresenta-27-startups';
const CLAYDOCS_URL = 'https://www.claydocs.com.br/';
const BEST_STUDENT_POST_URL = 'https://lnkd.in/p/dKSSjXHq';
const TROPHY_IMG = '/img/Destaques/melhor_aluno_nanodegree.jpg';

const Destaques = () => {
  const { t } = useTranslation();
  const [zoomedImg, setZoomedImg] = useState(null);

  useEffect(() => {
    if (!zoomedImg) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setZoomedImg(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomedImg]);

  return (
    <section id="destaques" className={styles.highlightsSection}>
      <SectionHeader
        kicker={t('highlights.kicker')}
        title={t('highlights.title') + ' '}
        span={t('highlights.span')}
        subtitle={t('highlights.subtitle')}
      />

      <div className={styles.broadcastRig}>
        <div className={styles.rigTopBar}>
          <span className={styles.rigArchiveTag}>
            <i className="bx bx-trophy" aria-hidden="true"></i>
            <span>{t('highlights.rig_tag')}</span>
          </span>

          <div className={styles.rigRightTools}>
            <DieCutSticker id="showtime" rotate={-3} />
          </div>
        </div>

        <div className={styles.dualMonitors}>
          {/* Highlight 1: Atitus Demo Day — TCC Product Highlight Award */}
          <article className={styles.crtCabinet}>
            <a
              href={DEMO_DAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.pressVisual}
              aria-label={t('highlights.demo_day.title')}
            >
              <div className={styles.pressTopRow}>
                <span className={styles.pressKicker}>
                  {t('highlights.demo_day.press_kicker')}
                </span>
                <span className={styles.pressStamp}>
                  {t('highlights.demo_day.stamp')}
                </span>
              </div>

              <h4 className={styles.pressHeadline}>
                {t('highlights.demo_day.press_headline')}
              </h4>

              <div className={styles.pressStats}>
                <div className={styles.pressStatBox}>
                  <strong>{t('highlights.demo_day.stat_students_val')}</strong>
                  <span>{t('highlights.demo_day.stat_students_label')}</span>
                </div>
                <div className={styles.pressStatBox}>
                  <strong>{t('highlights.demo_day.stat_startups_val')}</strong>
                  <span>{t('highlights.demo_day.stat_startups_label')}</span>
                </div>
                <div className={styles.pressStatBox}>
                  <strong>{t('highlights.demo_day.stat_award_val')}</strong>
                  <span>{t('highlights.demo_day.stat_award_label')}</span>
                </div>
              </div>
            </a>

            <div className={styles.awardBody}>
              <span className={styles.awardBadge}>
                <i className="bx bxs-award" aria-hidden="true"></i>
                <span>{t('highlights.demo_day.badge')}</span>
              </span>

              <h3 className={styles.awardTitle}>{t('highlights.demo_day.title')}</h3>
              <p className={styles.awardDesc}>{t('highlights.demo_day.description')}</p>

              <div className={styles.awardActions}>
                <a
                  href={CLAYDOCS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.awardCta}
                >
                  <span>{t('highlights.demo_day.cta_product')}</span>
                  <i className="bx bx-link-external" aria-hidden="true"></i>
                </a>

                <a
                  href={DEMO_DAY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.awardCtaSecondary}
                >
                  <i className="bx bx-news" aria-hidden="true"></i>
                  <span>{t('highlights.demo_day.cta')}</span>
                </a>
              </div>
            </div>
          </article>

          {/* Highlight 2: Top Student — Strategy & Technological Innovation Nanodegree */}
          <article className={styles.crtCabinet}>
            <button
              type="button"
              className={styles.crtScreenBtn}
              onClick={() => setZoomedImg(TROPHY_IMG)}
              title={t('highlights.zoom_hint')}
            >
              <img
                src={TROPHY_IMG}
                alt={t('highlights.best_student.alt')}
                loading="lazy"
              />
              <span className={styles.screenOverlayTag}>
                <i className="bx bx-fullscreen" aria-hidden="true"></i>{' '}
                {t('highlights.zoom_hint')}
              </span>
            </button>

            <div className={styles.awardBody}>
              <span className={styles.awardBadge}>
                <i className="bx bxs-medal" aria-hidden="true"></i>
                <span>{t('highlights.best_student.badge')}</span>
              </span>

              <h3 className={styles.awardTitle}>{t('highlights.best_student.title')}</h3>
              <p className={styles.awardDesc}>{t('highlights.best_student.description')}</p>

              <div className={styles.awardActions}>
                <a
                  href={BEST_STUDENT_POST_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.awardCta}
                >
                  <i className="bx bxl-linkedin-square" aria-hidden="true"></i>
                  <span>{t('highlights.best_student.cta_post')}</span>
                  <i className="bx bx-link-external" aria-hidden="true"></i>
                </a>

                <button
                  type="button"
                  onClick={() => setZoomedImg(TROPHY_IMG)}
                  className={styles.awardCtaSecondary}
                >
                  <i className="bx bx-zoom-in" aria-hidden="true"></i>
                  <span>{t('highlights.best_student.cta')}</span>
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>

      {/* Lightbox for full-size trophy inspection */}
      {zoomedImg &&
        createPortal(
          <div
            className={styles.lightbox}
            onClick={() => setZoomedImg(null)}
            role="dialog"
            aria-modal="true"
          >
            <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => setZoomedImg(null)}
                className={styles.closeZoomBtn}
                aria-label={t('highlights.close_zoom')}
              >
                <i className="bx bx-x" aria-hidden="true"></i> {t('highlights.close_zoom')}
              </button>
              <img src={zoomedImg} alt={t('highlights.best_student.alt')} />
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};

export default Destaques;
