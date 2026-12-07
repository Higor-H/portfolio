import { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import styles from './style.module.css';

export const STICKER_CATALOG = [
  {
    id: 'sun-graffiti',
    label: 'SOLAR SUN',
    bg: '#ffd23f',
    fg: '#d9480f',
    svg: (
      <svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true">
        <circle cx="32" cy="32" r="15" fill="#fff3bf" stroke="#e8590c" strokeWidth="4.5" />
        <path
          d="M32 6v8M32 50v8M6 32h8M50 32h8M14 14l6 6M44 44l6 6M50 14l-6 6M20 44l-6 6"
          stroke="#e8590c"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'flow-locker',
    label: 'FLOW // DEV',
    bg: '#ef5b38',
    fg: '#ffffff',
    pill: true,
  },
  {
    id: 'crt-buddy',
    label: 'CRT-BOT',
    bg: '#f5b700',
    fg: '#13251d',
    svg: (
      <svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true">
        <line x1="24" y1="14" x2="18" y2="4" stroke="#13251d" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="40" y1="14" x2="46" y2="4" stroke="#13251d" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="10" y="14" width="44" height="38" rx="8" fill="#f5b700" stroke="#13251d" strokeWidth="3.5" />
        <rect x="16" y="20" width="32" height="24" rx="4" fill="#10262b" />
        <path d="M22 28l5 5m0-5l-5 5M37 28l5 5m0-5l-5 5" stroke="#a8fff0" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M26 38q6 5 12 0" fill="none" stroke="#a8fff0" strokeWidth="2.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'bio-gear',
    label: 'BIO-TECH',
    bg: '#4fb477',
    fg: '#ffffff',
    svg: (
      <svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true">
        <circle cx="32" cy="34" r="16" fill="#2d7a4c" stroke="#13251d" strokeWidth="3.5" />
        <path
          d="M32 10c10 2 16 11 14 22-9 2-18-4-20-14 1-4 3-6 6-8z"
          fill="#b7efc5"
          stroke="#13251d"
          strokeWidth="3"
        />
        <circle cx="32" cy="34" r="6" fill="#ffd23f" stroke="#13251d" strokeWidth="2.5" />
      </svg>
    ),
  },
  {
    id: 'cat-coffee',
    label: 'CAFÉ & CATS',
    bg: '#ffc2d1',
    fg: '#13251d',
    svg: (
      <svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true">
        <path d="M16 26l4-12 9 8h6l9-8 4 12v16c0 7-7 12-16 12s-16-5-16-12V26z" fill="#fffdf6" stroke="#13251d" strokeWidth="3.5" strokeLinejoin="round" />
        <circle cx="26" cy="34" r="2.6" fill="#13251d" />
        <circle cx="38" cy="34" r="2.6" fill="#13251d" />
        <path d="M29 39q3 3 6 0" fill="none" stroke="#ef5b38" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'qa-shield',
    label: 'ZERO BUGS // QA',
    bg: '#6b4ce6',
    fg: '#ffffff',
    pill: true,
  },
  {
    id: 'showtime',
    label: 'SHOW TIME!!',
    bg: '#ffeb3b',
    fg: '#d62828',
    pill: true,
  },
  {
    id: 'aqua-fish',
    label: 'FISH-E OS',
    bg: '#39d2d8',
    fg: '#13251d',
    svg: (
      <svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true">
        <rect x="18" y="22" width="24" height="20" fill="#ff922b" stroke="#13251d" strokeWidth="3" />
        <rect x="42" y="26" width="8" height="12" fill="#ffd43b" stroke="#13251d" strokeWidth="3" />
        <polygon points="18,32 8,22 8,42" fill="#ff6b6b" stroke="#13251d" strokeWidth="3" strokeLinejoin="round" />
        <rect x="36" y="28" width="4" height="4" fill="#13251d" />
      </svg>
    ),
  },
];

export function DieCutSticker({ id, rotate = 0, className = '' }) {
  const item = STICKER_CATALOG.find((s) => s.id === id) || STICKER_CATALOG[0];
  return (
    <span
      className={`${styles.dieCut} ${item.pill ? styles.dieCutPill : styles.dieCutRound} ${className}`}
      style={{
        '--st-bg': item.bg,
        '--st-fg': item.fg,
        transform: `rotate(${rotate}deg)`,
      }}
    >
      {item.svg ? item.svg : <span>{item.label}</span>}
    </span>
  );
}

export default function InteractiveStickerLayer({ isOpen, onClose, placedStickers, setPlacedStickers }) {
  const { t } = useTranslation();
  const dragRef = useRef(null);
  const [draggingId, setDraggingId] = useState(null);

  const addStickerToScreen = (catalogItem) => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const scrollY = window.scrollY;
    const x = Math.max(40, Math.min(vw - 130, vw * (0.2 + Math.random() * 0.6)));
    const y = scrollY + vh * (0.24 + Math.random() * 0.5);
    const rot = Math.round((Math.random() - 0.5) * 26);

    setPlacedStickers((prev) => [
      ...prev,
      {
        uid: `${catalogItem.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        ...catalogItem,
        x,
        y,
        rot,
      },
    ]);
  };

  const handlePointerDown = (e, sticker) => {
    e.stopPropagation();
    setDraggingId(sticker.uid);
    dragRef.current = {
      uid: sticker.uid,
      startX: e.clientX,
      startY: e.clientY,
      origX: sticker.x,
      origY: sticker.y,
    };

    const onMove = (ev) => {
      if (!dragRef.current) return;
      const dx = ev.clientX - dragRef.current.startX;
      const dy = ev.clientY - dragRef.current.startY;
      setPlacedStickers((prev) =>
        prev.map((item) =>
          item.uid === dragRef.current.uid
            ? { ...item, x: dragRef.current.origX + dx, y: dragRef.current.origY + dy }
            : item
        )
      );
    };

    const onUp = () => {
      setDraggingId(null);
      dragRef.current = null;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  return (
    <>
      {/* Placed Stickers Overlay on Page */}
      <div className={styles.pageCanvasOverlay} aria-hidden="true">
        {placedStickers.map((st) => (
          <div
            key={st.uid}
            onPointerDown={(e) => handlePointerDown(e, st)}
            className={`${styles.placedSticker} ${st.pill ? styles.dieCutPill : styles.dieCutRound} ${
              draggingId === st.uid ? styles.dragging : ''
            }`}
            style={{
              left: `${st.x}px`,
              top: `${st.y}px`,
              '--st-bg': st.bg,
              '--st-fg': st.fg,
              transform: `rotate(${st.rot}deg)`,
            }}
            title="Arraste para mover / Duplo clique para remover"
            onDoubleClick={() =>
              setPlacedStickers((prev) => prev.filter((item) => item.uid !== st.uid))
            }
          >
            {st.svg ? st.svg : <span>{st.label}</span>}
          </div>
        ))}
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

          <div className={styles.stickerGrid}>
            {STICKER_CATALOG.map((item) => (
              <button
                key={item.id}
                type="button"
                className={styles.catalogBtn}
                onClick={() => addStickerToScreen(item)}
              >
                <span
                  className={`${styles.previewBadge} ${item.pill ? styles.dieCutPill : styles.dieCutRound}`}
                  style={{ '--st-bg': item.bg, '--st-fg': item.fg }}
                >
                  {item.svg ? item.svg : <span>{item.label}</span>}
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
