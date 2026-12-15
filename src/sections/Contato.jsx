import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import SectionHeader from '../components/Sections_Header';
import { DieCutSticker } from '../components/StickerSystem';
import styles from './Contato.module.css';

const EMAIL = 'milanihigor016@gmail.com';

const Contato = () => {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      // Ignore clipboard fallback
    }
  };

  return (
    <section id="contato" className={styles.contactSection}>
      <div className={styles.postalStation}>
        <span className={`sp-tape ${styles.leftTape}`} aria-hidden="true" />

        <div className={styles.stationVisual}>
          <img
            src="/img/Solarpunk/tech_keycaps_mosaic.jpg"
            alt="Mosaico de teclas mecânicas com tecnologias: Java, Databricks, QA, Python, Cloud, SQL, AI e HM-OS"
            loading="lazy"
          />
          <DieCutSticker id="crt-buddy" rotate={-7} className={styles.botSticker} />
          <DieCutSticker id="bio-gear" rotate={9} className={styles.gearSticker} />
        </div>

        <div className={styles.stationContent}>
          <span className={styles.openSignal}>
            <span className={styles.signalLed} />
            {t('contact.status_tag')}
          </span>

          <SectionHeader
            kicker={t('contact.kicker')}
            title={t('contact.title') + ' '}
            span={t('contact.span')}
          />

          <p className={styles.contactText}>{t('contact.description')}</p>

          <div className={styles.actionButtons}>
            <a
              href="https://www.linkedin.com/in/higor-milani/overlay/contact-info/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.linkedinBtn}
            >
              <i className="bx bxl-linkedin-square"></i>
              <span>{t('contact.linkedin_btn')}</span>
            </a>

            <a href={`mailto:${EMAIL}`} className={styles.emailBtn}>
              <i className="bx bxs-envelope"></i>
              <span>{t('contact.email_btn')}</span>
            </a>
          </div>

          <button type="button" onClick={handleCopyEmail} className={styles.copyStrip}>
            <i className={copied ? 'bx bx-check-circle' : 'bx bx-copy'}></i>
            <span>{copied ? t('contact.copied_email') : t('contact.copy_email')}</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Contato;
