import PropTypes from 'prop-types';
import styles from './style.module.css';

const SectionHeader = ({ kicker, title = '', span = '', subtitle = '' }) => {
  return (
    <div className={styles.headerBlock}>
      {kicker && (
        <span className={styles.kicker}>
          <span className={styles.led} aria-hidden="true"></span>
          {kicker}
        </span>
      )}
      <h2 className={styles.heading}>
        {title}
        {span && <span className={styles.highlight}>{span}</span>}
      </h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  );
};

SectionHeader.propTypes = {
  kicker: PropTypes.string,
  title: PropTypes.string,
  span: PropTypes.string,
  subtitle: PropTypes.string,
};

export default SectionHeader;
