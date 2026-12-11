import { useState, useEffect } from 'react';
import Header from '../components/Header';
import InteractiveStickerLayer, { STICKER_CATALOG } from '../components/StickerSystem';
import Home from '../sections/Home';
import Sobre from '../sections/Sobre';
import Timeline from '../sections/Timeline.jsx';
import PortfolioSec from '../sections/Portfolio_sec';
import Destaques from '../sections/Destaques';
import Contato from '../sections/Contato';
import Footer from '../components/Footer';

const Portfolio = () => {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('spThemeV3') || 'night';
    } catch {
      return 'night';
    }
  });

  const [isStickerOpen, setIsStickerOpen] = useState(false);
  const [placedStickers, setPlacedStickers] = useState([]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('spThemeV3', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'day' ? 'night' : 'day'));
  };

  const addStickerById = (id) => {
    const item = STICKER_CATALOG.find((s) => s.id === id);
    if (!item) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const scrollY = window.scrollY;
    const x = Math.max(40, Math.min(vw - 160, vw * (0.18 + Math.random() * 0.62)));
    const y = scrollY + vh * (0.2 + Math.random() * 0.52);
    const rot = Math.round((Math.random() - 0.5) * 22);

    setPlacedStickers((prev) => [
      ...prev,
      {
        uid: `${item.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        id: item.id,
        label: item.label,
        aspect: item.aspect,
        x,
        y,
        rot,
      },
    ]);
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        isStickerOpen={isStickerOpen}
        onToggleStickers={() => setIsStickerOpen((prev) => !prev)}
        stickerCount={placedStickers.length}
      />

      <InteractiveStickerLayer
        isOpen={isStickerOpen}
        onClose={() => setIsStickerOpen(false)}
        placedStickers={placedStickers}
        setPlacedStickers={setPlacedStickers}
      />

      <main>
        <Home
          theme={theme}
          onSlapSticker={addStickerById}
          onOpenStickers={() => setIsStickerOpen(true)}
        />
        <Sobre />
        <Timeline />
        <PortfolioSec />
        <Destaques />
        <Contato />
      </main>

      <Footer />
    </div>
  );
};

export default Portfolio;
