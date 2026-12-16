/* Handcrafted Spider-Verse / Zine / 16-Bit Pixel & Retro Die-Cut Stickers
   Zero hardcoded SVG <pattern>/<linearGradient> IDs so multiple instances never collide. */

function HalftoneCluster({ x = 18, y = 20, cols = 5, rows = 3, color = '#000000', opacity = 0.22 }) {
  const dots = [];
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      dots.push(
        <circle
          key={`${r}-${c}`}
          cx={x + c * 7 + (r % 2) * 3.5}
          cy={y + r * 6}
          r={1.7 - r * 0.25}
          fill={color}
          opacity={opacity}
        />
      );
    }
  }
  return <g>{dots}</g>;
}

function KraftTape({ x = 60, y = 4, w = 28, h = 12, rotate = -4 }) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate})`}>
      <rect x="0" y="0" width={w} height={h} rx="1" fill="#d4a373" stroke="#141115" strokeWidth="1.4" opacity="0.92" />
      <line x1="3" y1="3" x2={w - 3} y2="3" stroke="#b07d4f" strokeWidth="1" opacity="0.5" />
    </g>
  );
}

function PixelMatrix({ rows, palette, x = 0, y = 0, cell = 6 }) {
  const rects = [];
  rows.forEach((rowStr, rIdx) => {
    for (let cIdx = 0; cIdx < rowStr.length; cIdx += 1) {
      const ch = rowStr[cIdx];
      const fill = palette[ch];
      if (!fill) continue;
      rects.push(
        <rect
          key={`${rIdx}-${cIdx}`}
          x={x + cIdx * cell}
          y={y + rIdx * cell}
          width={cell + 0.18}
          height={cell + 0.18}
          fill={fill}
        />
      );
    }
  });
  return <g shapeRendering="crispEdges">{rects}</g>;
}

export const STICKER_CATALOG = [
  /* ===================== TECH STACK STICKERS (ZINE & GRAFFITI) ===================== */
  {
    id: 'java',
    label: 'Java',
    category: 'tech',
    aspect: 'wide',
    renderSvg: () => (
      <svg viewBox="0 0 180 120" aria-hidden="true">
        <path
          d="M14 26 L30 14 L88 18 L138 10 L166 24 L158 58 L170 92 L134 106 L74 102 L26 108 L10 88 L16 52 Z"
          fill="#f2efe9"
          stroke="#141115"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M15 27 L30 15 L88 19 L138 11 L165 25 L161 45 L16 47 Z" fill="#d91e48" />
        <HalftoneCluster x={24} y={22} cols={6} rows={2} color="#3a0516" opacity={0.35} />
        <HalftoneCluster x={115} y={20} cols={5} rows={2} color="#ffffff" opacity={0.25} />
        <path d="M18 47 L160 45 L164 88 L132 101 L28 103 L14 85 Z" fill="none" stroke="#d91e48" strokeWidth="3" />
        <polygon points="14,26 30,14 33,31" fill="#cbd5e1" stroke="#141115" strokeWidth="1.5" />
        <polygon points="170,92 134,106 144,82" fill="#94a3b8" stroke="#141115" strokeWidth="1.8" />
        <KraftTape x={126} y={7} w={26} h={11} rotate={12} />
        <text x="78" y="37" textAnchor="middle" fill="#ffffff" fontSize="16" fontFamily="var(--font-marker)" transform="rotate(-2 78 37)">
          HeLLo
        </text>
        <g transform="translate(26, 56)" stroke="#141115" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 12 H24 L21 30 H7 Z" fill="#f97316" />
          <path d="M24 15 C30 15, 30 25, 23 26" fill="none" />
          <path d="M9 7 C8 2, 13 1, 12 -3" fill="none" stroke="#d91e48" />
          <path d="M17 7 C16 2, 21 1, 20 -3" fill="none" stroke="#d91e48" />
        </g>
        <text x="108" y="85" textAnchor="middle" fill="#141115" fontSize="33" fontFamily="var(--font-marker)" transform="rotate(-4 108 85)">
          JAVA
        </text>
        <circle cx="84" cy="94" r="2.2" fill="#141115" />
        <circle cx="136" cy="56" r="2" fill="#141115" />
        <path d="M126 86 v8" stroke="#141115" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'postgres',
    label: 'PostgreSQL',
    category: 'tech',
    aspect: 'square',
    renderSvg: () => (
      <svg viewBox="0 0 130 130" aria-hidden="true">
        <path
          d="M16 22 L42 8 L88 10 L118 28 L122 68 L112 108 L78 122 L32 118 L10 92 L8 50 Z"
          fill="#f0eee4"
          stroke="#16100e"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <HalftoneCluster x={24} y={24} cols={4} rows={3} color="#1d4ed8" opacity={0.2} />
        <g stroke="#16100e" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M36 32 C16 26, 14 66, 36 70 Z" fill="#2563eb" />
          <path d="M94 32 C114 26, 116 66, 94 70 Z" fill="#2563eb" />
          <path d="M36 34 C42 18, 88 18, 94 34 C98 56, 86 76, 65 78 C44 76, 32 56, 36 34 Z" fill="#3b82f6" />
          <path d="M58 58 C58 78, 56 96, 70 94 C78 92, 76 82, 71 84" fill="none" strokeWidth="6" />
          <path d="M58 58 C58 78, 56 96, 70 94 C78 92, 76 82, 71 84" fill="none" stroke="#60a5fa" strokeWidth="2.5" />
          <path d="M47 64 Q40 76 50 79" fill="#ffffff" strokeWidth="2.4" />
          <path d="M83 64 Q90 76 80 79" fill="#ffffff" strokeWidth="2.4" />
          <circle cx="53" cy="46" r="4" fill="#ffffff" strokeWidth="2" />
          <circle cx="77" cy="46" r="4" fill="#ffffff" strokeWidth="2" />
          <circle cx="53" cy="46" r="1.6" fill="#16100e" stroke="none" />
          <circle cx="77" cy="46" r="1.6" fill="#16100e" stroke="none" />
        </g>
        <polygon points="18,98 112,92 108,113 22,116" fill="#7c3aed" stroke="#16100e" strokeWidth="2" />
        <text x="65" y="109" textAnchor="middle" fill="#ffffff" fontSize="13" fontFamily="var(--font-marker)">
          POSTGRESQL
        </text>
      </svg>
    ),
  },
  {
    id: 'databricks',
    label: 'Databricks',
    category: 'tech',
    aspect: 'wide',
    renderSvg: () => (
      <svg viewBox="0 0 185 118" aria-hidden="true">
        <path
          d="M12 22 L44 10 L102 14 L168 12 L176 46 L166 94 L126 108 L54 104 L14 106 L8 62 Z"
          fill="#1b1e23"
          stroke="#f2efe9"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path d="M14 23 L166 13 L172 44 L11 52 Z" fill="#ff3621" />
        <HalftoneCluster x={122} y={18} cols={6} rows={3} color="#1b1e23" opacity={0.3} />
        <polygon points="168,12 176,46 151,32" fill="#e2e8f0" stroke="#141115" strokeWidth="1.8" />
        <g transform="translate(22, 46)" stroke="#f2efe9" strokeWidth="2" strokeLinejoin="round">
          <polygon points="20,4 38,13 20,22 2,13" fill="#ff3621" />
          <polyline points="2,21 20,30 38,21" fill="none" stroke="#ff6b4a" strokeWidth="3.2" />
          <polyline points="2,29 20,38 38,29" fill="none" stroke="#fbbf24" strokeWidth="3.2" />
        </g>
        <text x="114" y="78" textAnchor="middle" fill="#f2efe9" fontSize="21" fontFamily="var(--font-marker)" transform="rotate(-3 114 78)">
          DATABRICKS
        </text>
        <text x="114" y="96" textAnchor="middle" fill="#fbbf24" fontSize="9.5" fontFamily="var(--font-pixel)">
          LAKEHOUSE // DELTA
        </text>
      </svg>
    ),
  },
  {
    id: 'python',
    label: 'Python',
    category: 'tech',
    aspect: 'square',
    renderSvg: () => (
      <svg viewBox="0 0 130 130" aria-hidden="true">
        <path
          d="M14 26 L44 10 L96 14 L120 34 L114 82 L122 108 L80 120 L28 114 L10 88 Z"
          fill="#f0eee4"
          stroke="#16100e"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <HalftoneCluster x={82} y={22} cols={4} rows={3} color="#f59e0b" opacity={0.35} />
        <g transform="translate(30, 18)" stroke="#16100e" strokeWidth="2.8" strokeLinejoin="round">
          <path d="M35 6 C18 6, 18 18, 18 24 H36 V28 H14 C6 28, 4 38, 4 46 C4 56, 12 60, 20 60 H26 V50 C26 42, 32 38, 40 38 H54 C60 38, 62 30, 62 22 C62 12, 54 6, 35 6 Z" fill="#2563eb" />
          <path d="M37 74 C54 74, 54 62, 54 56 H36 V52 H58 C66 52, 68 42, 68 34 C68 24, 60 20, 52 20 H46 V30 C46 38, 40 42, 32 42 H18 C12 42, 10 50, 10 58 C10 68, 18 74, 37 74 Z" fill="#f59e0b" />
          <circle cx="27" cy="16" r="3" fill="#ffffff" stroke="none" />
          <circle cx="45" cy="64" r="3" fill="#ffffff" stroke="none" />
        </g>
        <polygon points="18,98 112,95 108,116 22,118" fill="#16100e" />
        <text x="65" y="111" textAnchor="middle" fill="#fbbf24" fontSize="15" fontFamily="var(--font-marker)">
          PYTHON
        </text>
      </svg>
    ),
  },
  {
    id: 'react',
    label: 'React',
    category: 'tech',
    aspect: 'square',
    renderSvg: () => (
      <svg viewBox="0 0 130 130" aria-hidden="true">
        <path
          d="M12 20 L50 8 L96 12 L120 38 L116 94 L88 120 L34 118 L10 92 L14 52 Z"
          fill="#0f172a"
          stroke="#f0eee4"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <HalftoneCluster x={20} y={18} cols={4} rows={2} color="#38bdf8" opacity={0.35} />
        <KraftTape x={82} y={7} w={22} h={10} rotate={18} />
        <g transform="translate(65, 56)" fill="none" stroke="#38bdf8" strokeWidth="3.2">
          <ellipse rx="36" ry="14" />
          <ellipse rx="36" ry="14" transform="rotate(60)" />
          <ellipse rx="36" ry="14" transform="rotate(120)" />
          <circle r="7" fill="#38bdf8" stroke="#0f172a" strokeWidth="2" />
        </g>
        <polygon points="22,96 108,94 104,114 26,115" fill="#38bdf8" />
        <text x="65" y="109" textAnchor="middle" fill="#0f172a" fontSize="15" fontFamily="var(--font-marker)">
          REACT.JS
        </text>
      </svg>
    ),
  },
  {
    id: 'spring',
    label: 'Spring Boot',
    category: 'tech',
    aspect: 'square',
    renderSvg: () => (
      <svg viewBox="0 0 130 130" aria-hidden="true">
        <path
          d="M16 18 L64 8 L112 20 L122 68 L108 112 L58 122 L14 104 L10 56 Z"
          fill="#f0eee4"
          stroke="#16100e"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <g transform="translate(62, 52)">
          <path
            d="M28 -26 C26 -6, 16 18, -8 24 C-24 28, -32 16, -28 -2 C-24 -22, 4 -24, 28 -26 Z"
            fill="#22c55e"
            stroke="#16100e"
            strokeWidth="3.2"
          />
          <path d="M-20 14 Q4 4 22 -18" fill="none" stroke="#16100e" strokeWidth="3" strokeLinecap="round" />
          <polygon points="36,-8 29,4 35,4 31,15 44,1 37,1" fill="#facc15" stroke="#16100e" strokeWidth="1.6" />
        </g>
        <polygon points="16,92 114,88 110,115 20,117" fill="#166534" stroke="#16100e" strokeWidth="2" />
        <text x="65" y="107" textAnchor="middle" fill="#ffffff" fontSize="13" fontFamily="var(--font-marker)">
          SPRING BOOT
        </text>
      </svg>
    ),
  },
  {
    id: 'spark',
    label: 'Apache Spark',
    category: 'tech',
    aspect: 'wide',
    renderSvg: () => (
      <svg viewBox="0 0 180 116" aria-hidden="true">
        <path
          d="M12 18 L66 10 L132 14 L168 24 L162 84 L132 106 L52 104 L14 96 L8 52 Z"
          fill="#f97316"
          stroke="#f2efe9"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        <HalftoneCluster x={120} y={20} cols={5} rows={3} color="#7c2d12" opacity={0.35} />
        <polygon points="162,84 132,106 142,78" fill="#fed7aa" stroke="#141115" strokeWidth="1.6" />
        <path
          d="M36 28 L42 46 L60 44 L46 56 L56 72 L38 64 L28 80 L28 62 L12 58 L26 48 Z"
          fill="#fef08a"
          stroke="#16100e"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <text x="114" y="66" textAnchor="middle" fill="#16100e" fontSize="26" fontFamily="var(--font-marker)" transform="rotate(-3 114 66)">
          SPARK
        </text>
        <text x="114" y="86" textAnchor="middle" fill="#fff7ed" fontSize="10" fontFamily="var(--font-pixel)">
          BIG DATA // ETL
        </text>
      </svg>
    ),
  },
  {
    id: 'qa-restassured',
    label: 'QA / BDD',
    category: 'tech',
    aspect: 'wide',
    renderSvg: () => (
      <svg viewBox="0 0 185 120" aria-hidden="true">
        {/* Torn Vintage Paper Base */}
        <path
          d="M14 24 L52 10 L134 12 L172 28 L166 84 L136 108 L42 106 L10 84 Z"
          fill="#f4efe4"
          stroke="#16100e"
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
        <HalftoneCluster x={118} y={18} cols={5} rows={3} color="#7c3aed" opacity={0.28} />
        {/* Hazard Corner Stripe Accent */}
        <polygon points="108,106 138,106 144,96 114,96" fill="#facc15" stroke="#16100e" strokeWidth="1.6" />
        <line x1="116" y1="96" x2="112" y2="106" stroke="#16100e" strokeWidth="3" />
        <line x1="128" y1="96" x2="124" y2="106" stroke="#16100e" strokeWidth="3" />
        {/* Hand-Inked Spotted Ladybug */}
        <g transform="translate(34, 24)" stroke="#16100e" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 10 L7 4 M24 10 L29 4" fill="none" />
          <path d="M6 20 L0 18 M5 28 L-1 29 M7 36 L2 40" fill="none" />
          <path d="M30 20 L36 18 M31 28 L37 29 M29 36 L34 40" fill="none" />
          <ellipse cx="18" cy="27" rx="13" ry="16" fill="#dc2626" />
          <path d="M10 13 Q18 8 26 13 L26 19 Q18 16 10 19 Z" fill="#16100e" />
          <line x1="18" y1="18" x2="18" y2="43" strokeWidth="2.2" />
          <circle cx="12" cy="25" r="2.2" fill="#16100e" stroke="none" />
          <circle cx="24" cy="25" r="2.2" fill="#16100e" stroke="none" />
          <circle cx="13" cy="35" r="2" fill="#16100e" stroke="none" />
          <circle cx="23" cy="35" r="2" fill="#16100e" stroke="none" />
        </g>
        {/* Magnifying Glass */}
        <g transform="translate(94, 18)">
          <line x1="30" y1="28" x2="44" y2="42" stroke="#16100e" strokeWidth="6" strokeLinecap="round" />
          <circle cx="20" cy="18" r="15" fill="#bae6fd" stroke="#16100e" strokeWidth="3.2" />
          <path d="M12 13 Q17 8 24 11" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
        </g>
        {/* Torn Purple Label Banner */}
        <polygon points="22,72 158,66 154,96 18,98" fill="#7c3aed" stroke="#16100e" strokeWidth="2.6" />
        <text x="90" y="89" textAnchor="middle" fill="#ffffff" fontSize="22" fontFamily="var(--font-marker)" transform="rotate(-2 90 89)">
          QA / BDD
        </text>
      </svg>
    ),
  },
  {
    id: 'cloud',
    label: 'Cloud',
    category: 'tech',
    aspect: 'wide',
    renderSvg: () => (
      <svg viewBox="0 0 185 118" aria-hidden="true">
        {/* Torn Cream Edge with Cobalt Splash */}
        <path
          d="M12 24 L48 10 L132 12 L170 28 L164 88 L128 108 L36 106 L10 80 Z"
          fill="#f4efe4"
          stroke="#16100e"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path d="M18 28 L50 15 L128 17 L164 31 L159 84 L125 102 L40 100 L16 77 Z" fill="#0369a1" />
        <HalftoneCluster x={22} y={24} cols={5} rows={3} color="#082f49" opacity={0.38} />
        <KraftTape x={122} y={8} w={26} h={11} rotate={14} />
        {/* Fluffy Cream Cloud + Lightning Bolt */}
        <g stroke="#16100e" strokeWidth="2.8" strokeLinejoin="round">
          <path
            d="M44 68 C30 68, 24 50, 38 44 C42 26, 68 22, 82 34 C96 26, 120 34, 118 52 C132 54, 130 70, 114 70 Z"
            fill="#f4efe4"
          />
          <polygon points="82,42 73,57 81,57 77,72 93,53 84,53" fill="#facc15" strokeWidth="2" />
        </g>
        {/* Electric Cyan Banner */}
        <polygon points="28,74 152,68 148,96 32,99" fill="#06b6d4" stroke="#16100e" strokeWidth="2.4" />
        <text x="90" y="90" textAnchor="middle" fill="#0f172a" fontSize="22" fontFamily="var(--font-marker)" transform="rotate(-2 90 90)">
          CLOUD
        </text>
      </svg>
    ),
  },
  {
    id: 'cybersec',
    label: 'Cybersecurity',
    category: 'tech',
    aspect: 'square',
    renderSvg: () => (
      <svg viewBox="0 0 130 130" aria-hidden="true">
        <path
          d="M16 18 L66 8 L114 20 L122 72 L96 116 L34 118 L10 80 Z"
          fill="#f4efe4"
          stroke="#16100e"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path d="M20 22 L66 13 L109 24 L116 70 L93 110 L37 112 L15 77 Z" fill="#18181b" />
        <HalftoneCluster x={24} y={24} cols={4} rows={3} color="#10b981" opacity={0.28} />
        <KraftTape x={50} y={108} w={28} h={11} rotate={-4} />
        {/* Emerald Security Shield + Padlock */}
        <path
          d="M65 20 L95 31 V58 C95 75, 81 86, 65 92 C49 86, 35 75, 35 58 V31 Z"
          fill="#059669"
          stroke="#6ee7b7"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path d="M56 50 V42 C56 36, 74 36, 74 42 V50" fill="none" stroke="#a7f3d0" strokeWidth="3.2" />
        <rect x="52" y="49" width="26" height="20" rx="3" fill="#6ee7b7" stroke="#064e3b" strokeWidth="2.2" />
        <circle cx="65" cy="57" r="2.8" fill="#064e3b" />
        <rect x="63.7" y="58" width="2.6" height="5.5" fill="#064e3b" />
        {/* Spark Ticks */}
        <line x1="25" y1="36" x2="31" y2="41" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="105" y1="36" x2="99" y2="41" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
        <text x="65" y="106" textAnchor="middle" fill="#ffffff" fontSize="13.5" fontFamily="var(--font-marker)">
          CYBERSEC
        </text>
      </svg>
    ),
  },
  {
    id: 'git',
    label: 'Git',
    category: 'tech',
    aspect: 'square',
    renderSvg: () => (
      <svg viewBox="0 0 130 130" aria-hidden="true">
        <path
          d="M20 14 L86 10 L118 32 L114 96 L80 120 L20 112 L10 62 Z"
          fill="#f4efe4"
          stroke="#16100e"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path d="M24 19 L84 15 L112 35 L109 92 L78 113 L25 107 L15 61 Z" fill="#ea580c" />
        {/* Black Hazard Stripes Top-Right */}
        <path d="M84 16 L92 16 L112 34 L104 34 Z" fill="#16100e" />
        <path d="M95 16 L103 16 L112 24 L112 31 Z" fill="#16100e" />
        {/* Curled Bottom-Right Corner */}
        <polygon points="112,92 78,113 88,88" fill="#cbd5e1" stroke="#16100e" strokeWidth="1.8" />
        {/* Branch Graph */}
        <g stroke="#16100e" strokeWidth="4.2" strokeLinecap="round" fill="#f4efe4">
          <line x1="42" y1="28" x2="42" y2="76" stroke="#f4efe4" strokeWidth="5.5" />
          <line x1="42" y1="28" x2="42" y2="76" stroke="#16100e" strokeWidth="2.4" />
          <path d="M42 40 C66 40, 78 48, 78 62" fill="none" stroke="#f4efe4" strokeWidth="5.5" />
          <path d="M42 40 C66 40, 78 48, 78 62" fill="none" stroke="#16100e" strokeWidth="2.4" />
          <circle cx="42" cy="34" r="7.5" />
          <circle cx="42" cy="72" r="7.5" />
          <circle cx="78" cy="60" r="7.5" />
        </g>
        <polygon points="22,86 92,82 88,108 24,109" fill="#f4efe4" stroke="#16100e" strokeWidth="2.2" />
        <text x="57" y="102" textAnchor="middle" fill="#16100e" fontSize="19" fontFamily="var(--font-marker)">
          GIT
        </text>
      </svg>
    ),
  },
  {
    id: 'docker',
    label: 'Docker',
    category: 'tech',
    aspect: 'wide',
    renderSvg: () => (
      <svg viewBox="0 0 185 118" aria-hidden="true">
        <path
          d="M14 22 L62 10 L142 14 L172 34 L164 90 L124 106 L38 104 L10 80 Z"
          fill="#f4efe4"
          stroke="#16100e"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path d="M19 26 L63 15 L138 19 L166 37 L159 86 L122 100 L42 98 L16 77 Z" fill="#0d9488" />
        <HalftoneCluster x={24} y={24} cols={4} rows={3} color="#ffffff" opacity={0.28} />
        {/* Container Blocks */}
        <g stroke="#16100e" strokeWidth="2" fill="#0284c7">
          <rect x="64" y="25" width="12" height="10" rx="1" />
          <rect x="78" y="25" width="12" height="10" rx="1" />
          <rect x="92" y="25" width="12" height="10" rx="1" />
          <rect x="78" y="13" width="12" height="10" rx="1" fill="#38bdf8" />
          <rect x="92" y="13" width="12" height="10" rx="1" fill="#38bdf8" />
        </g>
        {/* Cartoon Blue Whale */}
        <path
          d="M52 38 H122 C130 38, 134 30, 142 26 C140 36, 146 40, 152 38 C146 48, 136 48, 128 46 C126 62, 108 72, 82 72 C56 72, 46 58, 52 38 Z"
          fill="#0ea5e9"
          stroke="#16100e"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <circle cx="64" cy="54" r="2.6" fill="#16100e" />
        <path d="M74 60 Q86 65 96 58" fill="none" stroke="#16100e" strokeWidth="2.2" strokeLinecap="round" />
        <polygon points="28,74 152,68 148,96 32,98" fill="#f4efe4" stroke="#16100e" strokeWidth="2.4" />
        <text x="90" y="90" textAnchor="middle" fill="#0f172a" fontSize="20" fontFamily="var(--font-marker)" transform="rotate(-2 90 90)">
          DOCKER
        </text>
      </svg>
    ),
  },
  {
    id: 'sql',
    label: 'SQL',
    category: 'tech',
    aspect: 'square',
    renderSvg: () => (
      <svg viewBox="0 0 130 130" aria-hidden="true">
        <path
          d="M16 20 L66 10 L114 22 L120 74 L106 114 L32 118 L10 82 Z"
          fill="#f4efe4"
          stroke="#16100e"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path d="M20 24 L66 15 L109 26 L115 72 L102 108 L36 112 L15 79 Z" fill="#ea580c" />
        {/* Checkered Racing Corner */}
        <g fill="#16100e">
          <rect x="88" y="88" width="8" height="8" />
          <rect x="104" y="88" width="8" height="8" />
          <rect x="96" y="96" width="8" height="8" />
        </g>
        {/* Golden Cylinder Database */}
        <g stroke="#16100e" strokeWidth="2.6">
          <path d="M40 34 V72 C40 80, 90 80, 90 72 V34 Z" fill="#eab308" />
          <ellipse cx="65" cy="34" rx="25" ry="9" fill="#fef08a" />
          <path d="M40 47 C40 55, 90 55, 90 47" fill="none" />
          <path d="M40 60 C40 68, 90 68, 90 60" fill="none" />
        </g>
        <polygon points="22,82 100,76 96,105 26,108" fill="#f4efe4" stroke="#16100e" strokeWidth="2.4" />
        <text x="61" y="99" textAnchor="middle" fill="#16100e" fontSize="22" fontFamily="var(--font-marker)" transform="rotate(-3 61 99)">
          SQL
        </text>
      </svg>
    ),
  },
  {
    id: 'linux',
    label: 'Linux',
    category: 'tech',
    aspect: 'square',
    renderSvg: () => (
      <svg viewBox="0 0 130 130" aria-hidden="true">
        <path
          d="M16 22 L65 10 L114 22 L120 76 L96 118 L34 118 L10 76 Z"
          fill="#f4efe4"
          stroke="#16100e"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Sunburst Red Rays */}
        <polygon points="65,64 16,24 38,14" fill="#dc2626" opacity="0.88" />
        <polygon points="65,64 92,14 114,24" fill="#dc2626" opacity="0.88" />
        <polygon points="65,64 10,64 16,42" fill="#dc2626" opacity="0.88" />
        <polygon points="65,64 114,42 120,64" fill="#dc2626" opacity="0.88" />
        {/* Tux Penguin */}
        <g stroke="#16100e" strokeWidth="2.4" strokeLinejoin="round">
          <ellipse cx="65" cy="60" rx="22" ry="27" fill="#18181b" />
          <ellipse cx="65" cy="66" rx="14" ry="18" fill="#ffffff" />
          <circle cx="58" cy="44" r="3.5" fill="#ffffff" />
          <circle cx="72" cy="44" r="3.5" fill="#ffffff" />
          <circle cx="58" cy="44" r="1.4" fill="#16100e" stroke="none" />
          <circle cx="72" cy="44" r="1.4" fill="#16100e" stroke="none" />
          <polygon points="59,49 71,49 65,56" fill="#f59e0b" />
          <ellipse cx="52" cy="84" rx="9" ry="5" fill="#f59e0b" />
          <ellipse cx="78" cy="84" rx="9" ry="5" fill="#f59e0b" />
        </g>
        <polygon points="20,94 110,92 106,114 24,115" fill="#18181b" stroke="#f4efe4" strokeWidth="1.5" />
        <text x="65" y="108" textAnchor="middle" fill="#ffffff" fontSize="15" fontFamily="var(--font-marker)">
          LINUX
        </text>
      </svg>
    ),
  },
  {
    id: 'ai-ml',
    label: 'AI / ML',
    category: 'tech',
    aspect: 'wide',
    renderSvg: () => (
      <svg viewBox="0 0 185 118" aria-hidden="true">
        <path
          d="M14 20 L66 10 L144 12 L172 44 L162 96 L88 108 L18 102 L10 58 Z"
          fill="#f4efe4"
          stroke="#16100e"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path d="M19 24 L67 15 L140 17 L166 45 L157 90 L89 101 L23 96 L15 57 Z" fill="#1e1b4b" />
        <HalftoneCluster x={24} y={24} cols={4} rows={3} color="#a855f7" opacity={0.38} />
        {/* Cute Bot Head */}
        <g transform="translate(26, 26)" stroke="#16100e" strokeWidth="2.6">
          <line x1="25" y1="0" x2="25" y2="10" stroke="#fbbf24" />
          <circle cx="25" cy="0" r="3.5" fill="#fbbf24" />
          <rect x="4" y="10" width="42" height="34" rx="8" fill="#e2e8f0" />
          <rect x="10" y="16" width="30" height="22" rx="4" fill="#0f172a" />
          <circle cx="19" cy="27" r="3" fill="#22d3ee" stroke="none" />
          <circle cx="31" cy="27" r="3" fill="#22d3ee" stroke="none" />
        </g>
        {/* Violet Neural Brain */}
        <g stroke="#16100e" strokeWidth="2.4" fill="#c084fc">
          <circle cx="112" cy="36" r="11" />
          <circle cx="128" cy="32" r="10" />
          <circle cx="138" cy="44" r="11" />
          <circle cx="122" cy="48" r="11" />
          <circle cx="110" cy="47" r="9" />
          <circle cx="118" cy="38" r="2" fill="#facc15" stroke="none" />
          <circle cx="132" cy="43" r="2" fill="#facc15" stroke="none" />
        </g>
        <polygon points="28,74 152,68 148,96 32,98" fill="#facc15" stroke="#16100e" strokeWidth="2.4" />
        <text x="90" y="90" textAnchor="middle" fill="#16100e" fontSize="20" fontFamily="var(--font-marker)" transform="rotate(-2 90 90)">
          AI / ML
        </text>
      </svg>
    ),
  },
  {
    id: 'selenium',
    label: 'Selenium',
    category: 'tech',
    aspect: 'wide',
    renderSvg: () => (
      <svg viewBox="0 0 185 118" aria-hidden="true">
        <path
          d="M14 22 L62 12 L138 14 L172 34 L164 88 L122 106 L34 104 L10 78 Z"
          fill="#f4efe4"
          stroke="#16100e"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <HalftoneCluster x={118} y={20} cols={5} rows={3} color="#16a34a" opacity={0.25} />
        {/* Tilted Glowing Erlenmeyer Flask */}
        <g transform="translate(32, 18) rotate(-14)" stroke="#16100e" strokeWidth="2.6" strokeLinejoin="round">
          <path d="M14 4 H26 V16 L40 46 C42 50, 39 54, 34 54 H6 C1 54, -2 50, 0 46 L14 16 Z" fill="#e0f2fe" />
          <path d="M8 32 H32 L38 46 C39 49, 37 51, 33 51 H7 C3 51, 1 49, 2 46 Z" fill="#4ade80" stroke="none" />
          <circle cx="16" cy="40" r="2.2" fill="#ffffff" stroke="none" />
          <circle cx="24" cy="44" r="2.8" fill="#ffffff" stroke="none" />
        </g>
        {/* Checkmark Badge */}
        <circle cx="122" cy="40" r="18" fill="#22c55e" stroke="#16100e" strokeWidth="2.8" />
        <path d="M113 40 L119 46 L132 33" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <polygon points="24,72 156,66 152,96 28,98" fill="#15803d" stroke="#16100e" strokeWidth="2.4" />
        <text x="90" y="88" textAnchor="middle" fill="#ffffff" fontSize="19" fontFamily="var(--font-marker)" transform="rotate(-2 90 88)">
          SELENIUM
        </text>
      </svg>
    ),
  },
  {
    id: 'rest-api',
    label: 'REST API',
    category: 'tech',
    aspect: 'wide',
    renderSvg: () => (
      <svg viewBox="0 0 185 118" aria-hidden="true">
        <path
          d="M14 22 L76 10 L154 14 L172 48 L160 98 L76 108 L18 98 L10 56 Z"
          fill="#f4efe4"
          stroke="#16100e"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Connecting Blue & Red Plugs */}
        <g stroke="#16100e" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 42 H44" strokeWidth="5" />
          <rect x="44" y="30" width="26" height="24" rx="5" fill="#2563eb" />
          <line x1="70" y1="36" x2="80" y2="36" strokeWidth="3.5" />
          <line x1="70" y1="48" x2="80" y2="48" strokeWidth="3.5" />
          <path d="M140 42 H168" strokeWidth="5" />
          <rect x="114" y="30" width="26" height="24" rx="5" fill="#dc2626" />
          <line x1="104" y1="36" x2="114" y2="36" strokeWidth="3.5" />
          <line x1="104" y1="48" x2="114" y2="48" strokeWidth="3.5" />
        </g>
        {/* Sparks */}
        <path d="M92 18 V27 M86 58 L90 66 M98 58 L94 66" stroke="#f59e0b" strokeWidth="2.8" strokeLinecap="round" />
        <polygon points="24,70 160,66 156,96 28,99" fill="#facc15" stroke="#16100e" strokeWidth="2.4" />
        <text x="92" y="88" textAnchor="middle" fill="#16100e" fontSize="20" fontFamily="var(--font-marker)" transform="rotate(-2 92 88)">
          REST API
        </text>
      </svg>
    ),
  },
  {
    id: 'cicd',
    label: 'CI / CD',
    category: 'tech',
    aspect: 'wide',
    renderSvg: () => (
      <svg viewBox="0 0 185 118" aria-hidden="true">
        <path
          d="M14 22 L76 12 L156 14 L172 48 L160 96 L84 106 L18 100 L10 60 Z"
          fill="#f4efe4"
          stroke="#16100e"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path d="M19 26 L77 17 L151 19 L166 49 L155 91 L84 100 L23 94 L16 59 Z" fill="#1d4ed8" />
        <KraftTape x={120} y={8} w={26} h={11} rotate={12} />
        {/* Cyan Infinity Pipeline Loop */}
        <path
          d="M52 46 C52 32, 74 32, 92 46 C110 60, 132 60, 132 46 C132 32, 110 32, 92 46 C74 60, 52 60, 52 46 Z"
          fill="none"
          stroke="#2dd4bf"
          strokeWidth="8.5"
          strokeLinecap="round"
        />
        <polygon points="94,37 104,44 93,49" fill="#16100e" />
        <text x="92" y="88" textAnchor="middle" fill="#ffffff" fontSize="22" fontFamily="var(--font-marker)" transform="rotate(-2 92 88)">
          CI / CD
        </text>
      </svg>
    ),
  },
  {
    id: 'arduino',
    label: 'Arduino & C',
    category: 'tech',
    aspect: 'wide',
    renderSvg: () => (
      <svg viewBox="0 0 180 116" aria-hidden="true">
        <path
          d="M14 20 L76 12 L154 14 L170 48 L162 96 L94 106 L20 102 L10 64 Z"
          fill="#0d9488"
          stroke="#f2efe9"
          strokeWidth="3.6"
          strokeLinejoin="round"
        />
        <HalftoneCluster x={20} y={18} cols={5} rows={2} color="#042f2e" opacity={0.28} />
        <path
          d="M28 52 C28 38, 48 38, 56 52 C64 66, 84 66, 84 52 C84 38, 64 38, 56 52 C48 66, 28 66, 28 52 Z"
          fill="none"
          stroke="#ffffff"
          strokeWidth="5"
        />
        <text x="41" y="56" textAnchor="middle" fill="#fbbf24" fontSize="14" fontFamily="var(--font-pixel)">-</text>
        <text x="71" y="56" textAnchor="middle" fill="#fbbf24" fontSize="14" fontFamily="var(--font-pixel)">+</text>
        <text x="128" y="58" textAnchor="middle" fill="#ffffff" fontSize="19" fontFamily="var(--font-marker)">
          ARDUINO
        </text>
        <text x="128" y="78" textAnchor="middle" fill="#fef08a" fontSize="10" fontFamily="var(--font-pixel)">
          C // EMBEDDED
        </text>
      </svg>
    ),
  },

  /* ===================== STREET / DUCK DEBUGGER / PIXEL ART / RETRO ===================== */
  {
    id: 'duck-debugger',
    label: 'Duck Debugger',
    category: 'street',
    aspect: 'square',
    renderSvg: () => (
      <svg viewBox="0 0 130 130" aria-hidden="true">
        {/* Die-Cut Cream Back */}
        <path
          d="M16 24 L54 10 L108 18 L122 66 L106 114 L38 118 L10 82 Z"
          fill="#f4efe4"
          stroke="#16100e"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <HalftoneCluster x={20} y={24} cols={4} rows={3} color="#0284c7" opacity={0.22} />
        {/* Speech Bubble "BUG?" */}
        <polygon points="84,14 120,14 120,34 98,34 90,41 92,34 84,34" fill="#ffffff" stroke="#16100e" strokeWidth="2.2" />
        <text x="102" y="28" textAnchor="middle" fill="#dc2626" fontSize="9.5" fontFamily="var(--font-pixel)" fontWeight="700">
          BUG?
        </text>
        {/* Rubber Duck Body & Head */}
        <g stroke="#16100e" strokeWidth="2.8" strokeLinejoin="round">
          <path d="M26 70 C24 54, 42 52, 46 58 C56 58, 86 58, 92 72 C96 86, 82 94, 58 94 C34 94, 24 84, 26 70 Z" fill="#facc15" />
          <path d="M52 68 Q68 66 76 74 Q64 84 48 80 Z" fill="#fde047" strokeWidth="2" />
          <circle cx="52" cy="44" r="18" fill="#facc15" />
          {/* Cool Dark Shades */}
          <rect x="44" y="37" width="12" height="8" rx="1.5" fill="#18181b" />
          <rect x="59" y="37" width="12" height="8" rx="1.5" fill="#18181b" />
          <line x1="56" y1="40" x2="59" y2="40" strokeWidth="2.4" />
          <line x1="46" y1="39" x2="50" y2="43" stroke="#ffffff" strokeWidth="1.6" />
          {/* Orange Beak */}
          <path d="M68 44 Q84 42 84 49 Q80 55 66 52 Z" fill="#f97316" />
          {/* Headset Arc + Mic */}
          <path d="M35 44 C34 26, 56 22, 62 28" fill="none" stroke="#334155" strokeWidth="3.2" />
          <rect x="31" y="39" width="7" height="12" rx="3" fill="#0f172a" />
          <path d="M36 50 Q52 58 63 54" fill="none" stroke="#0f172a" strokeWidth="2" />
        </g>
        <polygon points="18,95 112,92 108,114 22,116" fill="#18181b" />
        <text x="65" y="108" textAnchor="middle" fill="#facc15" fontSize="13" fontFamily="var(--font-marker)">
          DUCK DEBUG
        </text>
      </svg>
    ),
  },
  {
    id: 'cat-coffee',
    label: 'Cat & Coffee',
    category: 'street',
    aspect: 'square',
    renderSvg: () => (
      <svg viewBox="0 0 130 130" aria-hidden="true">
        {/* Jagged Cream Die-Cut */}
        <path
          d="M14 30 L26 10 L48 22 L82 22 L104 10 L116 30 L120 84 L96 118 L34 118 L10 84 Z"
          fill="#f4efe4"
          stroke="#16100e"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <HalftoneCluster x={20} y={68} cols={3} rows={3} color="#ea580c" opacity={0.22} />
        {/* Orange Tabby Cat Head + Inner Pink Ears */}
        <g stroke="#16100e" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round">
          <path d="M26 38 L32 18 L50 28 H80 L98 18 L104 38 C108 66, 94 86, 65 86 C36 86, 22 66, 26 38 Z" fill="#f59e0b" />
          <polygon points="33,34 36,23 45,30" fill="#fda4af" strokeWidth="1.8" />
          <polygon points="97,34 94,23 85,30" fill="#fda4af" strokeWidth="1.8" />
          {/* Tabby Forehead Stripes */}
          <path d="M59 29 V36 M65 28 V38 M71 29 V36" stroke="#b45309" strokeWidth="2.6" />
          {/* Hacker Round Glasses + Eyes */}
          <circle cx="51" cy="52" r="9.5" fill="#fffbeb" strokeWidth="2.4" />
          <circle cx="79" cy="52" r="9.5" fill="#fffbeb" strokeWidth="2.4" />
          <line x1="60.5" y1="52" x2="69.5" y2="52" strokeWidth="2.4" />
          <circle cx="52" cy="52" r="3.4" fill="#16100e" stroke="none" />
          <circle cx="80" cy="52" r="3.4" fill="#16100e" stroke="none" />
          <circle cx="50.5" cy="50.5" r="1.3" fill="#ffffff" stroke="none" />
          <circle cx="78.5" cy="50.5" r="1.3" fill="#ffffff" stroke="none" />
          {/* Nose & Blush */}
          <ellipse cx="38" cy="61" rx="4.5" ry="2.5" fill="#fb7185" stroke="none" opacity="0.65" />
          <ellipse cx="92" cy="61" rx="4.5" ry="2.5" fill="#fb7185" stroke="none" opacity="0.65" />
          <polygon points="62,61 68,61 65,65" fill="#fb7185" strokeWidth="1.8" />
          <path d="M60 67 Q65 71 70 67" fill="none" strokeWidth="2.2" />
          {/* Whiskers */}
          <path d="M18 56 L30 58 M17 64 L29 63 M100 58 L112 56 M101 63 L113 64" strokeWidth="2" />
        </g>
        {/* Mini Steaming Coffee Cup Tucked Front-Right */}
        <g transform="translate(82, 68)" stroke="#16100e" strokeWidth="2.2">
          <path d="M6 0 Q4 -5 8 -8 M14 0 Q12 -5 16 -8" fill="none" stroke="#d95729" strokeLinecap="round" />
          <rect x="2" y="3" width="20" height="19" rx="3" fill="#eee6d5" />
          <path d="M22 7 C27 7, 27 16, 22 17" fill="none" />
          <text x="12" y="16" textAnchor="middle" fill="#16100e" fontSize="8" fontFamily="var(--font-pixel)" stroke="none">{`{}`}</text>
        </g>
        <polygon points="22,94 108,91 104,113 26,115" fill="#16100e" />
        <text x="65" y="107" textAnchor="middle" fill="#fbbf24" fontSize="11.5" fontFamily="var(--font-marker)">
          CAT &amp; COFFEE
        </text>
      </svg>
    ),
  },
  {
    id: 'showtime',
    label: 'SHOW TIME!!',
    category: 'street',
    aspect: 'wide',
    renderSvg: () => (
      <svg viewBox="0 0 185 118" aria-hidden="true">
        {/* Jagged Explosive Marquee Sticker */}
        <path
          d="M10 24 L42 10 L92 14 L144 6 L176 26 L168 62 L178 96 L136 108 L64 104 L16 110 L8 72 Z"
          fill="#fef08a"
          stroke="#16100e"
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
        {/* Sunburst Crimson Rays */}
        <polygon points="92,58 14,26 42,12" fill="#f97316" opacity="0.45" />
        <polygon points="92,58 144,8 172,26" fill="#f97316" opacity="0.45" />
        <polygon points="92,58 16,104 12,72" fill="#f97316" opacity="0.45" />
        <polygon points="92,58 174,94 136,106" fill="#f97316" opacity="0.45" />
        <HalftoneCluster x={20} y={20} cols={5} rows={3} color="#dc2626" opacity={0.28} />
        {/* Inner Ticket Frame + Lightning Accents */}
        <polygon points="18,30 166,22 162,92 22,96" fill="#18181b" stroke="#dc2626" strokeWidth="3" />
        <polygon points="24,18 30,28 24,28 28,36 18,26 24,26" fill="#fbbf24" stroke="#16100e" strokeWidth="1.2" />
        <polygon points="154,78 160,88 154,88 158,96 148,86 154,86" fill="#fbbf24" stroke="#16100e" strokeWidth="1.2" />
        {/* 3D Shadowed Marquee Text */}
        <text x="95" y="69" textAnchor="middle" fill="#dc2626" fontSize="25" fontFamily="var(--font-marker)" transform="rotate(-3 95 69)">
          SHOW TIME!!
        </text>
        <text x="92" y="66" textAnchor="middle" fill="#fde047" fontSize="25" fontFamily="var(--font-marker)" transform="rotate(-3 92 66)">
          SHOW TIME!!
        </text>
      </svg>
    ),
  },
  {
    id: 'qa-shield',
    label: 'ZERO BUGS',
    category: 'street',
    aspect: 'wide',
    renderSvg: () => (
      <svg viewBox="0 0 185 118" aria-hidden="true">
        <path
          d="M14 22 L76 10 L158 18 L172 62 L152 104 L42 106 L10 80 Z"
          fill="#f4efe4"
          stroke="#16100e"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <KraftTape x={78} y={6} w={28} h={11} rotate={-4} />
        <HalftoneCluster x={118} y={20} cols={5} rows={3} color="#dc2626" opacity={0.24} />
        {/* Bug Inside Red Prohibition Circle */}
        <g transform="translate(22, 22)">
          <ellipse cx="28" cy="36" rx="12" ry="15" fill="#16100e" />
          <path d="M16 30 L8 26 M16 37 L7 38 M17 44 L10 50 M40 30 L48 26 M40 37 L49 38 M39 44 L46 50" stroke="#16100e" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="28" cy="36" r="24" fill="none" stroke="#dc2626" strokeWidth="5.5" />
          <line x1="12" y1="20" x2="44" y2="52" stroke="#dc2626" strokeWidth="5.5" strokeLinecap="round" />
        </g>
        <text x="122" y="54" textAnchor="middle" fill="#16100e" fontSize="24" fontFamily="var(--font-marker)" transform="rotate(-4 122 54)">
          ZERO
        </text>
        <text x="122" y="84" textAnchor="middle" fill="#dc2626" fontSize="25" fontFamily="var(--font-marker)" transform="rotate(-4 122 84)">
          BUGS
        </text>
      </svg>
    ),
  },
  {
    id: 'pixel-heart',
    label: '8-Bit +1UP',
    category: 'street',
    aspect: 'square',
    renderSvg: () => (
      <svg viewBox="0 0 130 130" aria-hidden="true">
        <rect x="8" y="8" width="114" height="114" rx="14" fill="#18181b" stroke="#f4efe4" strokeWidth="4" />
        <PixelMatrix
          x={26}
          y={20}
          cell={7}
          palette={{
            K: '#09090b',
            R: '#ef4444',
            D: '#b91c1c',
            W: '#fecaca',
          }}
          rows={[
            '..KKK...KKK..',
            '.KRRRK.KRRRK.',
            'KRWWWRKRRRRRK',
            'KRWWRRRRRRRDK',
            'KRRRRRRRRRRDK',
            '.KRRRRRRRRDK.',
            '..KRRRRRRDK..',
            '...KRRRRDK...',
            '....KRRDK....',
            '.....KDK.....',
            '......K......',
          ]}
        />
        <rect x="26" y="96" width="78" height="18" rx="3" fill="#4ade80" stroke="#09090b" strokeWidth="2" />
        <text x="65" y="109" textAnchor="middle" fill="#09090b" fontSize="11" fontFamily="var(--font-pixel)" fontWeight="700">
          +1 UP // QA
        </text>
      </svg>
    ),
  },
  {
    id: 'pixel-coffee',
    label: 'Pixel Mana',
    category: 'street',
    aspect: 'square',
    renderSvg: () => (
      <svg viewBox="0 0 130 130" aria-hidden="true">
        <rect x="10" y="10" width="110" height="110" rx="12" fill="#f4efe4" stroke="#16100e" strokeWidth="3.5" />
        <PixelMatrix
          x={26}
          y={16}
          cell={6.5}
          palette={{
            K: '#16100e',
            S: '#94a3b8',
            B: '#38bdf8',
            C: '#0284c7',
            W: '#ffffff',
            O: '#d97706',
          }}
          rows={[
            '...S...S....',
            '..S...S.....',
            '...S...S....',
            '.KKKKKKKK...',
            '.KBBBBBBKKK.',
            '.KBWBBBBBKK.',
            '.KBBBBBBK.K.',
            '.KCCCCCCKKK.',
            '.KCCCCCCK...',
            '..KKKKKK....',
          ]}
        />
        <rect x="22" y="90" width="86" height="20" fill="#16100e" />
        <text x="65" y="104" textAnchor="middle" fill="#38bdf8" fontSize="10.5" fontFamily="var(--font-pixel)" fontWeight="700">
          MANA +99
        </text>
      </svg>
    ),
  },
  {
    id: 'pixel-sword',
    label: 'Bug Slayer 8-Bit',
    category: 'street',
    aspect: 'square',
    renderSvg: () => (
      <svg viewBox="0 0 130 130" aria-hidden="true">
        <rect x="10" y="10" width="110" height="110" rx="12" fill="#1e1b4b" stroke="#facc15" strokeWidth="3.5" />
        <PixelMatrix
          x={28}
          y={16}
          cell={6.2}
          palette={{
            K: '#09090b',
            E: '#34d399',
            D: '#059669',
            G: '#facc15',
            W: '#ecfdf5',
            B: '#78350f',
          }}
          rows={[
            '.........KKK',
            '........KWWK',
            '.......KWEK.',
            '......KWEDK.',
            '.....KWEDK..',
            '..KKKWEDK...',
            '..KGGGDK....',
            '...KGGK.....',
            '..KBGK......',
            '.KBGK.......',
            'KKBK........',
          ]}
        />
        <rect x="20" y="92" width="90" height="19" fill="#facc15" stroke="#09090b" strokeWidth="2" />
        <text x="65" y="105" textAnchor="middle" fill="#09090b" fontSize="9.5" fontFamily="var(--font-pixel)" fontWeight="700">
          BUG SLAYER
        </text>
      </svg>
    ),
  },
  {
    id: 'hello-higor',
    label: 'HeLLo HIGOR',
    category: 'street',
    aspect: 'wide',
    renderSvg: () => (
      <svg viewBox="0 0 190 122" aria-hidden="true">
        <path
          d="M14 26 L36 16 L88 18 L120 8 L156 20 L176 28 L166 64 L178 96 L142 110 L82 108 L26 114 L10 92 L18 56 Z"
          fill="#f1edf5"
          stroke="#141115"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M15 27 L36 17 L88 19 L120 9 L156 21 L174 29 L170 49 L17 48 Z" fill="#e11d48" />
        <HalftoneCluster x={24} y={22} cols={6} rows={2} color="#881337" opacity={0.4} />
        <HalftoneCluster x={120} y={16} cols={5} rows={2} color="#fda4af" opacity={0.35} />
        <path d="M18 48 L169 49 L173 94 L140 105 L29 108 L14 89 Z" fill="none" stroke="#e11d48" strokeWidth="2.8" />
        <polygon points="14,26 32,16 34,33" fill="#94a3b8" stroke="#141115" strokeWidth="1.5" />
        <polygon points="178,96 142,110 154,82" fill="#64748b" stroke="#141115" strokeWidth="1.6" />
        <text x="94" y="39" textAnchor="middle" fill="#ffffff" fontSize="21" fontFamily="var(--font-marker)" transform="rotate(-3 94 39)">
          HeLLo
        </text>
        <path d="M121 19 L124 13 L128 19 M131 19 L135 13 L137 19" stroke="#ffffff" strokeWidth="1.8" fill="none" />
        <text x="95" y="92" textAnchor="middle" fill="#140c18" fontSize="40" fontFamily="var(--font-marker)" transform="rotate(-5 95 92)">
          HIGOR
        </text>
      </svg>
    ),
  },
  {
    id: 'bang-bang',
    label: '!! Comic',
    category: 'street',
    aspect: 'tall',
    renderSvg: () => (
      <svg viewBox="0 0 110 124" aria-hidden="true">
        <path
          d="M10 38 L28 28 L34 14 L74 6 L96 58 L104 72 L96 106 L52 118 L44 98 L24 94 L18 68 L8 54 Z"
          fill="#f0eee4"
          stroke="#16100e"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M19 42 L34 38 L46 78 L32 82 Z" fill="#1c0d0d" />
        <circle cx="43" cy="96" r="9.5" fill="#1c0d0d" />
        <path d="M48 22 L68 14 L82 66 L64 72 Z" fill="#1c0d0d" />
        <path d="M68 82 C78 78, 88 85, 86 96 C84 106, 70 108, 64 100 C59 93, 61 84, 68 82 Z" fill="#1c0d0d" />
        <path d="M24 46 L27 56 M55 26 L59 42 M68 38 L71 48" stroke="#f0eee4" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'crt-buddy',
    label: 'CRT-Bot',
    category: 'street',
    aspect: 'square',
    renderSvg: () => (
      <svg viewBox="0 0 130 130" aria-hidden="true">
        <path
          d="M16 24 L42 12 L88 12 L116 26 L120 88 L98 116 L32 116 L12 90 Z"
          fill="#f0eee4"
          stroke="#16100e"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <rect x="24" y="24" width="82" height="70" rx="10" fill="#f59e0b" stroke="#16100e" strokeWidth="3.2" />
        <rect x="33" y="33" width="64" height="50" rx="6" fill="#091a1d" />
        <path d="M44 48 L54 58 M54 48 L44 58 M76 48 L86 58 M86 48 L76 58" stroke="#4ade80" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M52 70 Q65 80 78 70" fill="none" stroke="#4ade80" strokeWidth="3.2" strokeLinecap="round" />
        <text x="65" y="110" textAnchor="middle" fill="#16100e" fontSize="12" fontFamily="var(--font-marker)">
          CRT-BOT
        </text>
      </svg>
    ),
  },
  {
    id: 'retro-floppy',
    label: 'HM-OS 1.44MB',
    category: 'street',
    aspect: 'square',
    renderSvg: () => (
      <svg viewBox="0 0 130 130" aria-hidden="true">
        {/* Retro 3.5" Terracotta Floppy Die-Cut */}
        <path
          d="M14 14 H102 L116 28 V114 H14 Z"
          fill="#d95729"
          stroke="#16100e"
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
        {/* Brushed Metal Shutter */}
        <rect x="36" y="14" width="52" height="38" fill="#cbd5e1" stroke="#16100e" strokeWidth="2.6" />
        <rect x="44" y="20" width="16" height="24" fill="#18181b" />
        <text x="74" y="36" textAnchor="middle" fill="#18181b" fontSize="8" fontFamily="var(--font-pixel)" fontWeight="700">
          2HD
        </text>
        {/* Cream Paper Label */}
        <rect x="24" y="60" width="82" height="46" rx="3" fill="#f4efe4" stroke="#16100e" strokeWidth="2.4" />
        <rect x="24" y="60" width="82" height="12" fill="#292524" />
        <text x="65" y="69" textAnchor="middle" fill="#fbbf24" fontSize="8" fontFamily="var(--font-pixel)">
          ARCHIVE 1.44MB
        </text>
        <text x="65" y="95" textAnchor="middle" fill="#16100e" fontSize="18" fontFamily="var(--font-marker)" transform="rotate(-3 65 95)">
          HM-OS
        </text>
      </svg>
    ),
  },
  {
    id: 'works-machine',
    label: 'Works on My Machine',
    category: 'street',
    aspect: 'wide',
    renderSvg: () => (
      <svg viewBox="0 0 185 112" aria-hidden="true">
        {/* Prism Stamp / Brutalist Badge */}
        <path
          d="M14 18 L92 10 L170 18 L174 68 L152 100 L30 100 L10 66 Z"
          fill="#ec4899"
          stroke="#f4efe4"
          strokeWidth="3.6"
          strokeLinejoin="round"
        />
        <rect x="18" y="22" width="149" height="70" rx="6" fill="#18181b" stroke="#facc15" strokeWidth="2.4" strokeDasharray="6 3" />
        <text x="92" y="48" textAnchor="middle" fill="#ffffff" fontSize="13" fontFamily="var(--font-pixel)" fontWeight="700">
          ★ WORKS ON ★
        </text>
        <text x="92" y="76" textAnchor="middle" fill="#facc15" fontSize="20" fontFamily="var(--font-marker)" transform="rotate(-2 92 76)">
          MY MACHINE
        </text>
      </svg>
    ),
  },
  {
    id: 'flow-locker',
    label: 'FLOW // DEV',
    category: 'street',
    aspect: 'wide',
    renderSvg: () => (
      <svg viewBox="0 0 180 112" aria-hidden="true">
        <path
          d="M12 22 L88 10 L166 18 L172 62 L156 100 L44 102 L10 82 Z"
          fill="#ea580c"
          stroke="#f0eee4"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        <text x="90" y="65" textAnchor="middle" fill="#ffffff" fontSize="26" fontFamily="var(--font-marker)" transform="rotate(-3 90 65)">
          FLOW // DEV
        </text>
      </svg>
    ),
  },
];

export const TECH_STICKER_IDS = STICKER_CATALOG.filter((s) => s.category === 'tech').map((s) => s.id);
