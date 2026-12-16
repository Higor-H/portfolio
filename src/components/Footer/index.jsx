import { useTranslation } from 'react-i18next';
import styles from './style.module.css';

const SOCIAL_LINKS = [
  {
    href: 'https://github.com/Higor-H',
    icon: 'bx bxl-github',
    labelKey: 'home.links.github',
  },
  {
    href: 'https://www.linkedin.com/in/higor-milani/',
    icon: 'bx bxl-linkedin-square',
    labelKey: 'home.links.linkedin',
  },
  {
    href: 'https://busca-cv-lattes.cnpq.br/curriculo/5591306647679626',
    icon: 'bx bxs-graduation',
    labelKey: 'home.links.lattes',
  },
  {
    href: 'https://linktr.ee/Higor_Milani',
    icon: 'bx bxs-tree',
    labelKey: 'home.links.linktree',
  },
  {
    href: 'https://www.instagram.com/higor.milani/',
    icon: 'bx bxl-instagram',
    labelKey: 'home.links.instagram',
  },
];

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className={styles.footer}>
      <div className={styles.footerSheet}>
        <span className={`sp-tape ${styles.footerTape}`} aria-hidden="true" />

        <div className={styles.footerTop}>
          {/* Left: HM/ARCHIVE Brand Colophon */}
          <div className={styles.brandCol}>
            <div className={styles.brandMarkRow}>
              <span className={styles.hmScript}>HM/</span>
              <span className={styles.archiveOval}>ARCHIVE</span>
              <span className={styles.brandTitle}>Higor Milani</span>
            </div>
          </div>

          {/* Right: Socials + Back to Top */}
          <div className={styles.actionCol}>
            <div className={styles.socialRow}>
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t(s.labelKey)}
                  title={t(s.labelKey)}
                  className={styles.socialIconBtn}
                >
                  <i className={s.icon} aria-hidden="true"></i>
                </a>
              ))}
            </div>

            <a href="#home" className={styles.topBusBtn} aria-label={t('footer.back_to_top')}>
              <span>{t('footer.back_to_top')}</span>
              <i className="bx bx-up-arrow-alt" aria-hidden="true"></i>
            </a>
          </div>
        </div>

        {/* Bottom Perforated Archive Strip */}
        <div className={styles.footerBottom}>
          <div className={styles.footerBrand}>
            <span className={styles.seedBadge} aria-hidden="true">
              <i className="bx bx-coffee"></i>
            </span>
            <p>{t('footer.copyright')}</p>
          </div>

          <div className={styles.bottomRight}>
            <svg
              className={styles.barcodeSvg}
              viewBox="0 0 74 20"
              fill="none"
              aria-hidden="true"
            >
              <rect x="0" y="2" width="3" height="16" fill="currentColor" />
              <rect x="5" y="2" width="1.5" height="16" fill="currentColor" />
              <rect x="9" y="2" width="4" height="16" fill="currentColor" />
              <rect x="16" y="2" width="2" height="16" fill="currentColor" />
              <rect x="21" y="2" width="3" height="16" fill="currentColor" />
              <rect x="27" y="2" width="1.5" height="16" fill="currentColor" />
              <rect x="31" y="2" width="4.5" height="16" fill="currentColor" />
              <rect x="38" y="2" width="2" height="16" fill="currentColor" />
              <rect x="43" y="2" width="3" height="16" fill="currentColor" />
              <rect x="49" y="2" width="1.5" height="16" fill="currentColor" />
              <rect x="53" y="2" width="4" height="16" fill="currentColor" />
              <rect x="60" y="2" width="2" height="16" fill="currentColor" />
              <rect x="65" y="2" width="3.5" height="16" fill="currentColor" />
              <rect x="71" y="2" width="2" height="16" fill="currentColor" />
            </svg>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
