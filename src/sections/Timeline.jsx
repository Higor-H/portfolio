import { useState, useMemo, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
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
  const [viewMode, setViewMode] = useState('cards');
  const [selectedItem, setSelectedItem] = useState(null);
  const ganttScrollRef = useRef(null);

  const counts = useMemo(() => {
    const c = { all: timelineData.length, work: 0, academic: 0, certification: 0, course: 0 };
    timelineData.forEach((item) => {
      const normalized = item.type === 'education' ? 'academic' : item.type;
      if (c[normalized] !== undefined) c[normalized] += 1;
    });
    return c;
  }, [timelineData]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return timelineData.filter((item) => {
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
  }, [timelineData, activeFilter, searchQuery]);

  const filteredByYear = useMemo(() => {
    // Sort newest first, with work & academic prioritized within same year
    const priority = { work: 1, academic: 2, certification: 3, course: 4 };
    const sorted = [...filteredItems].sort((a, b) => {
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
  }, [filteredItems]);

  const ganttLayout = useMemo(() => {
    if (filteredItems.length === 0) {
      return { minYear: 2021, maxYear: 2026, totalSpan: 5, years: [], rows: [] };
    }
    let minYear = Infinity;
    let maxYear = -Infinity;
    const rowMap = new Map();

    filteredItems.forEach((item) => {
      const start = Number(item.startYear) || 2023;
      const dur = Math.max(1, Number(item.duration) || 1);
      if (start < minYear) minYear = start;
      if (start + dur > maxYear) maxYear = start + dur;

      const rowKey = item.row ?? 99;
      if (!rowMap.has(rowKey)) rowMap.set(rowKey, []);
      rowMap.get(rowKey).push(item);
    });

    const totalSpan = Math.max(1, maxYear - minYear);
    const years = [];
    for (let y = minYear; y <= maxYear; y += 1) {
      years.push(y);
    }

    const rows = Array.from(rowMap.entries())
      .sort(([a], [b]) => a - b)
      .map(([rowKey, items]) => ({
        rowKey,
        items: [...items].sort((a, b) => a.startYear - b.startYear),
      }));

    return { minYear, maxYear, totalSpan, years, rows };
  }, [filteredItems]);

  const totalMatches = filteredItems.length;

  useEffect(() => {
    if (viewMode === 'chart' && ganttScrollRef.current) {
      const el = ganttScrollRef.current;
      el.scrollLeft = el.scrollWidth;
    }
  }, [viewMode, filteredItems]);

  useEffect(() => {
    if (!selectedItem) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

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
          <DieCutSticker id="git" size="sm" rotate={-8} className={styles.fishSticker} />
        </div>

        <div className={styles.consoleControls}>
          <div className={styles.consoleTopMeta}>
            <div className={styles.metaLeftGroup}>
              <span className={styles.resultsScreen}>
                &gt; {t('timeline.results_count', { count: totalMatches })}
              </span>

              <div className={styles.viewToggle} role="group" aria-label="Timeline view mode">
                <button
                  type="button"
                  onClick={() => setViewMode('cards')}
                  className={`${styles.viewBtn} ${viewMode === 'cards' ? styles.viewBtnActive : ''}`}
                >
                  <i className="bx bx-grid-alt" aria-hidden="true"></i>
                  <span>{t('timeline.view_cards')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('chart')}
                  className={`${styles.viewBtn} ${viewMode === 'chart' ? styles.viewBtnActive : ''}`}
                >
                  <i className="bx bx-bar-chart-alt-2" aria-hidden="true"></i>
                  <span>{t('timeline.view_chart')}</span>
                </button>
              </div>
            </div>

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

          <div className={styles.filterDeck} role="tablist" aria-label="Timeline filters">
            {filterButtons.map((fb) => (
              <button
                key={fb.key}
                type="button"
                role="tab"
                aria-selected={activeFilter === fb.key}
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

      {/* Chronological Cards (default) or Linear Timeline Chart */}
      {filteredItems.length === 0 ? (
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
      ) : viewMode === 'chart' ? (
        <div className={styles.ganttBoard}>
          <div className={styles.ganttTopBar}>
            <span className={styles.ganttHint}>
              <i className="bx bx-info-circle" aria-hidden="true"></i>
              {t('timeline.chart_hint')}
            </span>
            <span className={styles.ganttRangeBadge}>
              {ganttLayout.minYear} — {ganttLayout.maxYear}
            </span>
          </div>

          <div ref={ganttScrollRef} className={styles.ganttViewport}>
            <div
              className={styles.ganttCanvas}
              style={{ minWidth: `${Math.max(ganttLayout.totalSpan * 190, 740)}px` }}
            >
              {/* Vertical Year Gridlines */}
              <div className={styles.ganttGridLines} aria-hidden="true">
                {ganttLayout.years.map((yr) => {
                  const pct = ((yr - ganttLayout.minYear) / ganttLayout.totalSpan) * 100;
                  return (
                    <span
                      key={yr}
                      className={styles.ganttGridLine}
                      style={{ left: `${pct}%` }}
                    />
                  );
                })}
              </div>

              {/* Stacked Track Rows */}
              <div className={styles.ganttTracks}>
                {ganttLayout.rows.map(({ rowKey, items }) => (
                  <div key={rowKey} className={styles.ganttRow}>
                    {items.map((item) => {
                      const normType = item.type === 'education' ? 'academic' : item.type;
                      const startPct =
                        ((item.startYear - ganttLayout.minYear) / ganttLayout.totalSpan) * 100;
                      const widthPct =
                        ((Math.max(1, Number(item.duration) || 1)) / ganttLayout.totalSpan) * 100;
                      return (
                        <button
                          key={`${item.id}-${item.title}`}
                          type="button"
                          onClick={() => setSelectedItem(item)}
                          className={`${styles.ganttItem} ${styles[`gantt_${normType}`]}`}
                          style={{
                            left: `${startPct}%`,
                            width: `calc(${widthPct}% - 8px)`,
                          }}
                          title={`${item.period} • ${item.institution} — ${item.title}`}
                        >
                          <span className={styles.ganttPeriod}>{item.period}</span>
                          <span className={styles.ganttInst}>{item.institution}</span>
                          <span className={styles.ganttTitle}>{item.title}</span>
                          <span className={styles.ganttBar} aria-hidden="true" />
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>

              {/* Bottom Year Axis */}
              <div className={styles.ganttAxis}>
                {ganttLayout.years.map((yr, idx) => {
                  const pct = ((yr - ganttLayout.minYear) / ganttLayout.totalSpan) * 100;
                  const isLast = idx === ganttLayout.years.length - 1;
                  return (
                    <span
                      key={yr}
                      className={`${styles.ganttTick} ${isLast ? styles.ganttTickEnd : ''}`}
                      style={{ left: `${pct}%` }}
                    >
                      {yr}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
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

      {/* Detail Modal when clicking a bar in Timeline Chart view */}
      {selectedItem &&
        createPortal(
          <div
            className={styles.detailBackdrop}
            onClick={() => setSelectedItem(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
          >
            <div
              className={`${styles.detailCard} ${
                styles[`type_${selectedItem.type === 'education' ? 'academic' : selectedItem.type}`]
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.detailHeader}>
                <div className={styles.cardTop}>
                  <span className={styles.typeChip}>
                    <i className={selectedItem.icon}></i>
                    {getTypeLabel(selectedItem.type === 'education' ? 'academic' : selectedItem.type)}
                  </span>
                  <span className={styles.periodTag}>{selectedItem.period}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className={styles.detailCloseBtn}
                  aria-label={t('timeline.close_detail')}
                >
                  <i className="bx bx-x"></i>
                </button>
              </div>

              <h3 className={styles.recordTitle}>{selectedItem.title}</h3>
              <p className={styles.institutionName}>{selectedItem.institution}</p>
              <p className={styles.detailDesc}>{selectedItem.description}</p>

              {(selectedItem.url || selectedItem.validation) && (
                <div className={styles.cardActions}>
                  {selectedItem.validation && (
                    <button
                      type="button"
                      onClick={() => handleCopyValidation(selectedItem.validation)}
                      className={styles.validationBtn}
                      title={t('timeline.copy_code')}
                    >
                      <i className={copiedCode === selectedItem.validation ? 'bx bx-check' : 'bx bx-copy'}></i>
                      <span>
                        {copiedCode === selectedItem.validation
                          ? t('timeline.copied_code')
                          : `${t('timeline.tooltip.validation_code')} ${selectedItem.validation}`}
                      </span>
                    </button>
                  )}

                  {selectedItem.url && (
                    <a
                      href={selectedItem.url}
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
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}

export default Timeline;
