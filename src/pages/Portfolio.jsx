import { useState, useEffect } from 'react';
import Header from '../components/Header';
import InteractiveStickerLayer from '../components/StickerSystem';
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
        <Home theme={theme} />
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
