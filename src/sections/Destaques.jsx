import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import SectionHeader from '../components/Sections_Header';
import { DieCutSticker } from '../components/StickerSystem';
import styles from './Destaques.module.css';

const CHANNELS = [
  { id: 1, code: '01', src: '/img/Destaques/destaque1.png' },
  { id: 2, code: '02', src: '/img/Destaques/destaque2.png' },
  { id: 3, code: '03', src: '/img/Destaques/destaque3.png' },
  { id: 4, code: '04', src: '/img/Destaques/destaque4.png' },
];

const Destaques = () => {
  const { t } = useTranslation();
  const [pairIndex, setPairIndex] = useState(0); // 0 => [0,2], 1 => [1,3]
  const [autoPlay, setAutoPlay] = useState(true);
  const [zoomedImg, setZoomedImg] = useState(null);

  useEffect(() => {
    if (!autoPlay || zoomedImg) return undefined;
    const intervalId = setInterval(() => {
      setPairIndex((prev) => (prev + 1) % 2);
    }, 5500);
    return () => clearInterval(intervalId);
  }, [autoPlay, zoomedImg]);

  const leftChannel = CHANNELS[pairIndex === 0 ? 1 : 0];
  const rightChannel = CHANNELS[pairIndex === 0 ? 2 : 3];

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
          <div className={styles.channelPills}>
            {CHANNELS.map((ch, idx) => {
              const isShowing = ch.id === leftChannel.id || ch.id === rightChannel.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => {
                    setAutoPlay(false);
                    setPairIndex(idx === 1 || idx === 2 ? 0 : 1);
                  }}
                  className={`${styles.chBtn} ${isShowing ? styles.chActive : ''}`}
                >
                  {t('highlights.channel')}-{ch.code}
                </button>
              );
            })}
          </div>

          <div className={styles.rigRightTools}>
            <DieCutSticker id="showtime" rotate={-3} />
            <button
              type="button"
              onClick={() => setAutoPlay((p) => !p)}
              className={`${styles.autoBtn} ${autoPlay ? styles.autoActive : ''}`}
            >
              <i className={autoPlay ? 'bx bx-pause' : 'bx bx-play'}></i>
              <span>{autoPlay ? t('highlights.auto_on') : t('highlights.auto_off')}</span>
            </button>
          </div>
        </div>

        <div className={styles.dualMonitors}>
          {[leftChannel, rightChannel].map((ch) => (
            <div key={ch.id} className={styles.crtCabinet}>
              <div className={styles.antennaPair} aria-hidden="true">
                <span />
                <span />
              </div>

              <button
                type="button"
                className={styles.crtScreenBtn}
                onClick={() => setZoomedImg(ch.src)}
                title={t('highlights.zoom_hint')}
              >
                <img src={ch.src} alt={`${t('highlights.channel')} ${ch.code}`} loading="lazy" />
                <span className={styles.screenOverlayTag}>
                  <i className="bx bx-fullscreen"></i> {t('highlights.channel')}-{ch.code} • {t('highlights.zoom_hint')}
                </span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox for effortless full-size inspection */}
      {zoomedImg && (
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
              <i className="bx bx-x"></i> {t('highlights.close_zoom')}
            </button>
            <img src={zoomedImg} alt="Highlight Preview" />
          </div>
        </div>
      )}
    </section>
  );
};

export default Destaques;
