import { useTranslation } from 'react-i18next';
import CardPortfolio from '../components/Card_Portfolio';
import SectionHeader from '../components/Sections_Header';
import styles from './Portfolio_sec.module.css';

const PortfolioSec = () => {
  const { t } = useTranslation();
  const portfolioItems = t('portfolio.items', { returnObjects: true });
  const baseUrlImg = '/img/Portfolio/';

  return (
    <section id="portfolio" className={styles.portfolioSection}>
      <SectionHeader
        kicker={t('portfolio.kicker')}
        title={t('portfolio.title') + ' '}
        span={t('portfolio.span')}
        subtitle={t('portfolio.subtitle')}
      />

      <div className={styles.lockersBank}>
        {Array.isArray(portfolioItems) &&
          portfolioItems.map((item) => (
            <CardPortfolio
              key={item.code || item.title}
              img={baseUrlImg + item.img}
              code={item.code}
              sticker={item.sticker}
              sticker2={item.sticker2}
              accent={item.accent}
              title={item.title}
              description={item.description}
              url={item.url}
              download={item.download}
            />
          ))}
      </div>
    </section>
  );
};

export default PortfolioSec;
