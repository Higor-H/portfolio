import PropTypes from 'prop-types';
import { useTranslation } from 'react-i18next';
import styles from './style.module.css';

const CardPortfolio = ({
  img,
  code = 'LCK-01',
  sticker = 'PROJECT',
  sticker2 = 'SOLAR',
  accent = 'yellow',
  title,
  description,
  url,
  download,
}) => {
  const { t } = useTranslation();

  return (
    <article className={`${styles.lockerDoor} ${styles[`accent_${accent}`]}`}>
      {/* Metal Locker Hinges */}
      <span className={`${styles.hinge} ${styles.hingeTop}`} aria-hidden="true" />
      <span className={`${styles.hinge} ${styles.hingeBottom}`} aria-hidden="true" />

      {/* Top Locker Header: Number Plate + Louvered Air Vents (Ref #1!) */}
      <div className={styles.lockerHeader}>
        <span className={styles.numberPlate}>{code}</span>
        <div className={styles.louvers} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>

      {/* Preview Window with taped Sticker Badges */}
      <div className={styles.windowFrame}>
        <img src={img} alt={title} loading="lazy" />

        <span className={styles.stickerPrimary}>{sticker}</span>
        <span className={styles.stickerSecondary}>{sticker2}</span>
      </div>

      {/* Content & Locker Rotary Handle Action */}
      <div className={styles.lockerBody}>
        <h3>{title}</h3>
        <p>{description}</p>

        <div className={styles.lockerFooter}>
          <span className={styles.rotaryLock} aria-hidden="true" />
          <a
            href={url}
            target={download ? undefined : '_blank'}
            rel={download ? undefined : 'noreferrer'}
            download={download || undefined}
            className={styles.openBtn}
          >
            <span>{download ? t('portfolio.download_pdf') : t('portfolio.open_locker')}</span>
            <i className={download ? 'bx bxs-download' : 'bx bx-link-external'}></i>
          </a>
        </div>
      </div>
    </article>
  );
};

CardPortfolio.propTypes = {
  img: PropTypes.string.isRequired,
  code: PropTypes.string,
  sticker: PropTypes.string,
  sticker2: PropTypes.string,
  accent: PropTypes.string,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  url: PropTypes.string.isRequired,
  download: PropTypes.string,
};

export default CardPortfolio;
