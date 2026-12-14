import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import SectionHeader from '../components/Sections_Header/index.jsx';
import { DieCutSticker } from '../components/StickerSystem';
import ptData from '../data/pt.json';
import enData from '../data/en.json';
import styles from './Timeline.module.css';

function Timeline() {
  const { t, i18n } = useTranslation();
  const currentLanguage = i18n.language?.startsWith('en') ? 'en' : 'pt';
  const timelineData = currentLanguage === 'en' ? enData.timeline : ptData.timeline;

  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedCode, setCopiedCode] = useState(null);

  const counts = useMemo(() => {
    const c = { all: timelineData.length, work: 0, academic: 0, certification: 0, course: 0 };
    timelineData.forEach((item) => {
      const normalized = item.type === 'education' ? 'academic' : item.type;
      if (c[normalized] !== undefined) c[normalized] += 1;
    });
    return c;
  }, [timelineData]);

  const filteredByYear = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const matches = timelineData.filter((item) => {
      const normalizedType = item.type === 'education' ? 'academic' : item.type;
      if (activeFilter !== 'all' && normalizedType !== activeFilter) return false;
      if (!q) return true;
      return (
        item.title?.toLowerCase().includes(q) ||
        item.institution?.toLowerCase().includes(q) ||
        item.description?.toLowerCase().includes(q) ||
        String(item.period).toLowerCase().includes(q)
      );
    });

    // Sort newest first, with work & academic prioritized within same year
    const priority = { work: 1, academic: 2, certification: 3, course: 4 };
    const sorted = [...matches].sort((a, b) => {
      if (b.startYear !== a.startYear) return b.startYear - a.startYear;
      return (priority[a.type] || 9) - (priority[b.type] || 9);
    });

    const groups = new Map();
    sorted.forEach((item) => {
      const yr = item.startYear;
      if (!groups.has(yr)) groups.set(yr, []);
      groups.get(yr).push(item);
    });

    return Array.from(groups.entries());
  }, [timelineData, activeFilter, searchQuery]);

  const totalMatches = useMemo(
    () => filteredByYear.reduce((acc, [, arr]) => acc + arr.length, 0),
    [filteredByYear]
  );

  const handleCopyValidation = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 2200);
    } catch {
      // Fallback ignored
    }
  };

  const filterButtons = [
    { key: 'all', label: t('timeline.filter_all'), count: counts.all, colorClass: styles.dotAll },
    { key: 'work', label: t('timeline.legend.work'), count: counts.work, colorClass: styles.dotWork },
    { key: 'academic', label: t('timeline.legend.education'), count: counts.academic, colorClass: styles.dotAcademic },
    { key: 'certification', label: t('timeline.legend.certification'), count: counts.certification, colorClass: styles.dotCert },
    { key: 'course', label: t('timeline.legend.course'), count: counts.course, colorClass: styles.dotCourse },
  ];

  const getTypeLabel = (type) => {
    if (type === 'work') return t('timeline.legend.work');
    if (type === 'academic' || type === 'education') return t('timeline.legend.education');
    if (type === 'certification') return t('timeline.legend.certification');
    return t('timeline.legend.course');
  };

  return (
    <section className={styles.timelineSection} id="timeline">
      <SectionHeader
        kicker={t('timeline.kicker')}
        title={t('timeline.title') + ' '}
        span={t('timeline.span')}
        subtitle={t('timeline.subtitle')}
      />

      {/* HM-OS Retro Floppy Disk Archive Deck */}
      <div className={styles.bioConsole}>
        <div className={styles.bioArtworkCard}>
          <img
            src="/img/Solarpunk/floppy_archive.jpg"
            alt="HM-OS Vintage Floppy Disk Archive with Stickers"
            loading="lazy"
          />
          <DieCutSticker id="databricks" size="sm" rotate={6} className={styles.databricksSticker} />
          <DieCutSticker id="postgres" size="sm" rotate={-7} className={styles.postgresSticker} />
          <DieCutSticker id="aqua-fish" size="sm" rotate={-8} className={styles.fishSticker} />
        </div>

        <div className={styles.consoleControls}>
          <div className={styles.consoleTopMeta}>
            <span className={styles.resultsScreen}>
              &gt; {t('timeline.results_count', { count: totalMatches })}
            </span>

            <p className={styles.linkedinCallout}>
              {t('timeline.linkedin_text')}{' '}
              <a href="https://www.linkedin.com/in/higor-milani/" target="_blank" rel="noreferrer">
                <i className="bx bxl-linkedin-square"></i> Higor Milani ↗
              </a>
            </p>
          </div>

          <div className={styles.searchBox}>
            <i className="bx bx-search"></i>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('timeline.search_placeholder')}
              aria-label={t('timeline.search_placeholder')}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className={styles.clearInputBtn}
                aria-label="Clear"
              >
                <i className="bx bx-x"></i>
              </button>
            )}
          </div>

          <div className={styles.filterDeck} role="tablist">
            {filterButtons.map((fb) => (
              <button
                key={fb.key}
                type="button"
                onClick={() => setActiveFilter(fb.key)}
                className={`${styles.filterPill} ${activeFilter === fb.key ? styles.filterActive : ''}`}
              >
                <span className={`${styles.dot} ${fb.colorClass}`} />
                <span>{fb.label}</span>
                <b className={styles.pillCount}>{fb.count}</b>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Clean, Effortless Chronological Stream Grouped by Year */}
      {filteredByYear.length === 0 ? (
        <div className={styles.emptyBox}>
          <p>{t('timeline.empty_state')}</p>
          <button
            type="button"
            onClick={() => {
              setActiveFilter('all');
              setSearchQuery('');
            }}
            className={styles.resetBtn}
          >
            {t('timeline.clear_filters')}
          </button>
        </div>
      ) : (
        <div className={styles.yearStream}>
          {filteredByYear.map(([year, items]) => (
            <div key={year} className={styles.yearGroup}>
              <div className={styles.yearRail}>
                <span className={styles.yearBadge}>{year}</span>
                <span className={styles.vineLine} aria-hidden="true" />
              </div>

              <div className={styles.cardsGrid}>
                {items.map((item) => {
                  const normType = item.type === 'education' ? 'academic' : item.type;
                  return (
                    <article
                      key={`${item.id}-${item.title}`}
                      className={`${styles.recordCard} ${styles[`type_${normType}`]}`}
                    >
                      <div className={styles.cardTop}>
                        <span className={styles.typeChip}>
                          <i className={item.icon}></i>
                          {getTypeLabel(normType)}
                        </span>
                        <span className={styles.periodTag}>{item.period}</span>
                      </div>

                      <h3 className={styles.recordTitle}>{item.title}</h3>
                      <p className={styles.institutionName}>{item.institution}</p>
                      <p className={styles.recordDesc}>{item.description}</p>

                      {(item.url || item.validation) && (
                        <div className={styles.cardActions}>
                          {item.validation && (
                            <button
                              type="button"
                              onClick={() => handleCopyValidation(item.validation)}
                              className={styles.validationBtn}
                              title={t('timeline.copy_code')}
                            >
                              <i className={copiedCode === item.validation ? 'bx bx-check' : 'bx bx-copy'}></i>
                              <span>
                                {copiedCode === item.validation
                                  ? t('timeline.copied_code')
                                  : `${t('timeline.tooltip.validation_code')} ${item.validation}`}
                              </span>
                            </button>
                          )}

                          {item.url && (
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noreferrer"
                              className={styles.certLink}
                            >
                              <span>{t('timeline.tooltip.certificate')}</span>
                              <i className="bx bx-link-external"></i>
                            </a>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Timeline;
