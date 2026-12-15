import { useTranslation } from 'react-i18next';
import styles from './style.module.css';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerBrand}>
          <span className={styles.seedBadge}><i className='bx bx-coffee'></i></span>
          <p>{t('footer.copyright')}</p>
        </div>

        <a href="#home" className={styles.topBusBtn} aria-label={t('footer.back_to_top')}>
          <i className="bx bxs-bus"></i>
          <span>{t('footer.back_to_top')}</span>
          <i className="bx bx-up-arrow-alt"></i>
        </a>
      </div>
    </footer>
  );
};

export default Footer;
