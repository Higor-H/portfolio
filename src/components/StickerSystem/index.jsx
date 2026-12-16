import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { STICKER_CATALOG, TECH_STICKER_IDS } from './stickerArt.jsx';
import styles from './style.module.css';

export { STICKER_CATALOG, TECH_STICKER_IDS };

export function DieCutSticker({
  id,
  rotate = 0,
  size = 'md',
  interactive = false,
  onClick,
  title,
  className = '',
}) {
  const item = STICKER_CATALOG.find((s) => s.id === id) || STICKER_CATALOG[0];
  const sizeClass = styles[`size_${size}`] || styles.size_md;
  const aspectClass = styles[`aspect_${item.aspect}`] || styles.aspect_square;

  const content = (
    <span
      className={`${styles.svgSticker} ${sizeClass} ${aspectClass} ${interactive ? styles.interactiveSticker : ''} ${className}`}
      style={{ '--st-rot': `${rotate}deg` }}
    >
      {item.renderSvg()}
    </span>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={styles.stickerBtnWrapper}
        title={title || item.label}
        aria-label={item.label}
      >
        {content}
      </button>
    );
  }

  return content;
}

export default function InteractiveStickerLayer({ isOpen, onClose, placedStickers, setPlacedStickers }) {
  const { t } = useTranslation();
  const dragRef = useRef(null);
  const dragCleanupRef = useRef(null);
  const [draggingId, setDraggingId] = useState(null);
  const [activeTab, setActiveTab] = useState('tech');

  useEffect(() => {
    return () => {
      dragCleanupRef.current?.();
      document.body.style.userSelect = '';
      document.body.style.webkitUserSelect = '';
    };
  }, []);

  const addStickerToScreen = (catalogItem) => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const scrollY = window.scrollY;
    const x = Math.max(40, Math.min(vw - 150, vw * (0.2 + Math.random() * 0.58)));
    const y = scrollY + vh * (0.22 + Math.random() * 0.5);
    const rot = Math.round((Math.random() - 0.5) * 24);

    setPlacedStickers((prev) => [
      ...prev,
      {
        uid: `${catalogItem.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        id: catalogItem.id,
        label: catalogItem.label,
        aspect: catalogItem.aspect,
        x,
        y,
        rot,
      },
    ]);
  };

  const handlePointerDown = (e, sticker) => {
    if (e.button !== undefined && e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();

    dragCleanupRef.current?.();
    window.getSelection()?.removeAllRanges();
    document.body.style.userSelect = 'none';
    document.body.style.webkitUserSelect = 'none';

    const activeUid = sticker.uid;
    let lastClientX = e.clientX;
    let lastClientY = e.clientY;
    const startPageX = e.clientX + window.scrollX;
    const startPageY = e.clientY + window.scrollY;
    const origX = sticker.x;
    const origY = sticker.y;

    setDraggingId(activeUid);
    dragRef.current = activeUid;

    const updateStickerPosition = () => {
      if (dragRef.current !== activeUid) return;
      const pageX = lastClientX + window.scrollX;
      const pageY = lastClientY + window.scrollY;
      const maxX = Math.max(0, document.documentElement.clientWidth - 70);
      const maxY = Math.max(0, document.documentElement.scrollHeight - 70);
      const nextX = Math.max(0, Math.min(maxX, origX + (pageX - startPageX)));
      const nextY = Math.max(0, Math.min(maxY, origY + (pageY - startPageY)));

      setPlacedStickers((prev) =>
        prev.map((item) =>
          item.uid === activeUid ? { ...item, x: nextX, y: nextY } : item
        )
      );
    };

    const onMove = (ev) => {
      if (dragRef.current !== activeUid) return;
      ev.preventDefault();
      lastClientX = ev.clientX;
      lastClientY = ev.clientY;
      updateStickerPosition();
    };

    const onScroll = () => {
      updateStickerPosition();
    };

    const onUp = () => {
      setDraggingId(null);
      dragRef.current = null;
      document.body.style.userSelect = '';
      document.body.style.webkitUserSelect = '';
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      window.removeEventListener('blur', onUp);
      dragCleanupRef.current = null;
    };

    dragCleanupRef.current = onUp;
    window.addEventListener('pointermove', onMove);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    window.addEventListener('blur', onUp);
  };

  const visibleCatalog =
    activeTab === 'all'
      ? STICKER_CATALOG
      : STICKER_CATALOG.filter((s) => s.category === activeTab);

  return (
    <>
      {/* Placed Stickers Overlay on Page */}
      <div className={styles.pageCanvasOverlay} aria-hidden="true">
        {placedStickers.map((st) => {
          const item = STICKER_CATALOG.find((c) => c.id === st.id) || STICKER_CATALOG[0];
          const aspectClass = styles[`aspect_${item.aspect}`] || styles.aspect_square;
          return (
            <div
              key={st.uid}
              onPointerDown={(e) => handlePointerDown(e, st)}
              onDragStart={(e) => e.preventDefault()}
              className={`${styles.placedSticker} ${styles.size_lg} ${aspectClass} ${
                draggingId === st.uid ? styles.dragging : ''
              }`}
              style={{
                left: `${st.x}px`,
                top: `${st.y}px`,
                '--st-rot': `${st.rot}deg`,
              }}
              title="Arraste para mover / Duplo clique para remover"
              onDoubleClick={() =>
                setPlacedStickers((prev) => prev.filter((p) => p.uid !== st.uid))
              }
            >
              {item.renderSvg()}
            </div>
          );
        })}
      </div>

      {/* Sticker Pack Drawer */}
      {isOpen && (
        <aside className={styles.stickerDrawer} aria-label={t('hud.sticker_drawer_title')}>
          <div className={styles.drawerHeader}>
            <div>
              <h4>
                <i className="bx bxs-sticker"></i> {t('hud.sticker_drawer_title')}
              </h4>
              <p>{t('hud.sticker_drawer_hint')}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className={styles.closeBtn}
              aria-label="Close"
            >
              <i className="bx bx-x"></i>
            </button>
          </div>

          <div className={styles.tabRow} role="tablist">
            {[
              { id: 'tech', label: t('hud.tab_tech') },
              { id: 'street', label: t('hud.tab_street') },
              { id: 'all', label: t('hud.tab_all') },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`${styles.tabBtn} ${activeTab === tab.id ? styles.tabActive : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className={styles.stickerGrid}>
            {visibleCatalog.map((item) => (
              <button
                key={item.id}
                type="button"
                className={styles.catalogBtn}
                onClick={() => addStickerToScreen(item)}
              >
                <span className={`${styles.svgSticker} ${styles.previewSize} ${styles[`aspect_${item.aspect}`]}`}>
                  {item.renderSvg()}
                </span>
                <small>{item.label}</small>
              </button>
            ))}
          </div>

          {placedStickers.length > 0 && (
            <div className={styles.drawerFooter}>
              <span>{t('hud.sticker_count', { count: placedStickers.length })}</span>
              <button
                type="button"
                className={styles.clearBtn}
                onClick={() => setPlacedStickers([])}
              >
                <i className="bx bx-trash"></i> {t('hud.sticker_clear')}
              </button>
            </div>
          )}
        </aside>
      )}
    </>
  );
}
