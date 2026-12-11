/* Handcrafted Spider-Verse / Street-Graffiti & Hand-Inked Comic Die-Cut Stickers
   No hardcoded SVG <pattern>/<linearGradient> IDs so multiple instances never collide. */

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

export const STICKER_CATALOG = [
  /* ===================== 12 TECH STACK STICKERS ===================== */
  {
    id: 'java',
    label: 'Java',
    category: 'tech',
    aspect: 'wide',
    renderSvg: () => (
      <svg viewBox="0 0 180 120" aria-hidden="true">
        {/* Crumpled die-cut paper body with peeled corners */}
        <path
          d="M14 26 L30 14 L88 18 L138 10 L166 24 L158 58 L170 92 L134 106 L74 102 L26 108 L10 88 L16 52 Z"
          fill="#f2efe9"
          stroke="#141115"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Spray red/magenta top header */}
        <path
          d="M15 27 L30 15 L88 19 L138 11 L165 25 L161 45 L16 47 Z"
          fill="#d91e48"
        />
        <HalftoneCluster x={24} y={22} cols={6} rows={2} color="#3a0516" opacity={0.35} />
        <HalftoneCluster x={115} y={20} cols={5} rows={2} color="#ffffff" opacity={0.25} />
        {/* Inner red frame */}
        <path
          d="M18 47 L160 45 L164 88 L132 101 L28 103 L14 85 Z"
          fill="none"
          stroke="#d91e48"
          strokeWidth="3"
        />
        {/* Crease shading */}
        <polygon points="88,18 96,102 74,102" fill="#cbd5e1" opacity="0.28" />
        {/* 3D Curled Peeling Corners */}
        <polygon points="14,26 30,14 33,31" fill="#cbd5e1" stroke="#141115" strokeWidth="1.5" />
        <polygon points="170,92 134,106 144,82" fill="#94a3b8" stroke="#141115" strokeWidth="1.8" />
        <polygon points="144,82 134,106 155,95" fill="#e2e8f0" />
        {/* Header handwritten "HeLLo" */}
        <text
          x="78"
          y="37"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="16"
          fontFamily="var(--font-marker)"
          transform="rotate(-2 78 37)"
        >
          HeLLo
        </text>
        {/* Steaming Coffee Cup Sketch */}
        <g transform="translate(26, 56)" stroke="#141115" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 12 H24 L21 30 H7 Z" fill="#f97316" />
          <path d="M24 15 C30 15, 30 25, 23 26" fill="none" />
          <path d="M9 7 C8 2, 13 1, 12 -3" fill="none" stroke="#d91e48" />
          <path d="M17 7 C16 2, 21 1, 20 -3" fill="none" stroke="#d91e48" />
        </g>
        {/* Dripping Graffiti JAVA */}
        <text
          x="108"
          y="85"
          textAnchor="middle"
          fill="#141115"
          fontSize="33"
          fontFamily="var(--font-marker)"
          transform="rotate(-4 108 85)"
        >
          JAVA
        </text>
        {/* Ink drips & splatters */}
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
        {/* Jagged Hand-Cut Cream Paper Silhouette */}
        <path
          d="M16 22 L42 8 L88 10 L118 28 L122 68 L112 108 L78 122 L32 118 L10 92 L8 50 Z"
          fill="#f0eee4"
          stroke="#16100e"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Halftone ink shadow behind elephant */}
        <HalftoneCluster x={24} y={24} cols={4} rows={3} color="#1d4ed8" opacity={0.2} />
        {/* Hand-Inked Comic PostgreSQL Elephant */}
        <g stroke="#16100e" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Ears */}
          <path d="M36 32 C16 26, 14 66, 36 70 Z" fill="#2563eb" />
          <path d="M94 32 C114 26, 116 66, 94 70 Z" fill="#2563eb" />
          {/* Head */}
          <path d="M36 34 C42 18, 88 18, 94 34 C98 56, 86 76, 65 78 C44 76, 32 56, 36 34 Z" fill="#3b82f6" />
          {/* Trunk */}
          <path d="M58 58 C58 78, 56 96, 70 94 C78 92, 76 82, 71 84" fill="none" strokeWidth="6" />
          <path d="M58 58 C58 78, 56 96, 70 94 C78 92, 76 82, 71 84" fill="none" stroke="#60a5fa" strokeWidth="2.5" />
          {/* Tusks */}
          <path d="M47 64 Q40 76 50 79" fill="#ffffff" strokeWidth="2.4" />
          <path d="M83 64 Q90 76 80 79" fill="#ffffff" strokeWidth="2.4" />
          {/* Comic Eyes */}
          <circle cx="53" cy="46" r="4" fill="#ffffff" strokeWidth="2" />
          <circle cx="77" cy="46" r="4" fill="#ffffff" strokeWidth="2" />
          <circle cx="53" cy="46" r="1.6" fill="#16100e" stroke="none" />
          <circle cx="77" cy="46" r="1.6" fill="#16100e" stroke="none" />
          {/* White highlight ticks */}
          <path d="M48 27 L58 25" stroke="#ffffff" strokeWidth="2.5" />
        </g>
        {/* Label Banner */}
        <polygon points="22,98 108,94 104,114 26,116" fill="#16100e" />
        <text x="65" y="109" textAnchor="middle" fill="#f0eee4" fontSize="14" fontFamily="var(--font-marker)">
          POSTGRES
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
        {/* Crumpled Black & Lava Red Slap Sticker */}
        <path
          d="M12 22 L44 10 L102 14 L168 12 L176 46 L166 94 L126 108 L54 104 L14 106 L8 62 Z"
          fill="#1b1e23"
          stroke="#f2efe9"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* Spray red diagonal band */}
        <path d="M14 23 L166 13 L172 44 L11 52 Z" fill="#ff3621" />
        <HalftoneCluster x={122} y={18} cols={6} rows={3} color="#1b1e23" opacity={0.3} />
        {/* Curled Top-Right Corner */}
        <polygon points="168,12 176,46 151,32" fill="#e2e8f0" stroke="#141115" strokeWidth="1.8" />
        {/* Stacked Databricks Isometric Layers */}
        <g transform="translate(22, 46)" stroke="#f2efe9" strokeWidth="2" strokeLinejoin="round">
          <polygon points="20,4 38,13 20,22 2,13" fill="#ff3621" />
          <polyline points="2,21 20,30 38,21" fill="none" stroke="#ff6b4a" strokeWidth="3.2" />
          <polyline points="2,29 20,38 38,29" fill="none" stroke="#fbbf24" strokeWidth="3.2" />
        </g>
        {/* Marker Title */}
        <text
          x="114"
          y="78"
          textAnchor="middle"
          fill="#f2efe9"
          fontSize="21"
          fontFamily="var(--font-marker)"
          transform="rotate(-3 114 78)"
        >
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
        {/* Hand-Inked Python Interlocking Serpents */}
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
        {/* Spark Star */}
        <path
          d="M36 28 L42 46 L60 44 L46 56 L56 72 L38 64 L28 80 L28 62 L12 58 L26 48 Z"
          fill="#fef08a"
          stroke="#16100e"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <text
          x="114"
          y="66"
          textAnchor="middle"
          fill="#16100e"
          fontSize="26"
          fontFamily="var(--font-marker)"
          transform="rotate(-3 114 66)"
        >
          SPARK
        </text>
        <text x="114" y="86" textAnchor="middle" fill="#fff7ed" fontSize="10" fontFamily="var(--font-pixel)">
          BIG DATA // ETL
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
        <g transform="translate(65, 55)">
          <path
            d="M28 -26 C26 -6, 16 18, -8 24 C-24 28, -32 16, -28 -2 C-24 -22, 4 -24, 28 -26 Z"
            fill="#22c55e"
            stroke="#16100e"
            strokeWidth="3.2"
          />
          <path d="M-20 14 Q4 4 22 -18" fill="none" stroke="#16100e" strokeWidth="3" strokeLinecap="round" />
          <path d="M-12 24 L-24 32" stroke="#16100e" strokeWidth="3" strokeLinecap="round" />
        </g>
        <polygon points="18,96 112,93 108,114 22,116" fill="#166534" stroke="#16100e" strokeWidth="2" />
        <text x="65" y="109" textAnchor="middle" fill="#ffffff" fontSize="14" fontFamily="var(--font-marker)">
          SPRING
        </text>
      </svg>
    ),
  },
  {
    id: 'qa-restassured',
    label: 'QA // REST-Assured',
    category: 'tech',
    aspect: 'wide',
    renderSvg: () => (
      <svg viewBox="0 0 185 116" aria-hidden="true">
        <path
          d="M14 20 L58 10 L132 12 L172 28 L166 86 L138 106 L44 104 L12 88 Z"
          fill="#f0eee4"
          stroke="#16100e"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <HalftoneCluster x={125} y={18} cols={5} rows={3} color="#7c3aed" opacity={0.28} />
        {/* Chunky Ref #2 "!!" comic strokes */}
        <g transform="translate(18, 22) rotate(-8)">
          <path d="M4 4 L16 2 L14 38 L5 39 Z" fill="#16100e" />
          <circle cx="10" cy="49" r="5.5" fill="#ef4444" stroke="#16100e" strokeWidth="2" />
          <path d="M22 0 L36 2 L31 39 L22 38 Z" fill="#16100e" />
          <circle cx="27" cy="50" r="6" fill="#ef4444" stroke="#16100e" strokeWidth="2" />
        </g>
        <text
          x="114"
          y="58"
          textAnchor="middle"
          fill="#6d28d9"
          fontSize="24"
          fontFamily="var(--font-marker)"
          transform="rotate(-2 114 58)"
        >
          QA / BDD
        </text>
        <rect x="64" y="70" width="96" height="22" rx="4" fill="#16100e" />
        <text x="112" y="85" textAnchor="middle" fill="#4ade80" fontSize="9.5" fontFamily="var(--font-pixel)">
          ZERO BUGS
        </text>
      </svg>
    ),
  },
  {
    id: 'cloud',
    label: 'AWS • GCP • Azure',
    category: 'tech',
    aspect: 'wide',
    renderSvg: () => (
      <svg viewBox="0 0 180 116" aria-hidden="true">
        <path
          d="M12 24 L42 12 L124 10 L168 26 L164 88 L128 104 L36 106 L10 80 Z"
          fill="#0284c7"
          stroke="#f2efe9"
          strokeWidth="3.6"
          strokeLinejoin="round"
        />
        <HalftoneCluster x={18} y={20} cols={5} rows={3} color="#082f49" opacity={0.3} />
        <polygon points="164,88 128,104 142,76" fill="#bae6fd" stroke="#141115" strokeWidth="1.6" />
        {/* Cloud + Bolt */}
        <path
          d="M32 60 C22 60, 18 46, 28 42 C30 30, 48 28, 54 38 C64 38, 66 56, 56 60 Z"
          fill="#f2efe9"
          stroke="#141115"
          strokeWidth="2.6"
        />
        <polygon points="44,44 37,56 44,56 40,68 52,53 45,53" fill="#fbbf24" stroke="#141115" strokeWidth="1.5" />
        <text x="114" y="56" textAnchor="middle" fill="#ffffff" fontSize="22" fontFamily="var(--font-marker)">
          CLOUD
        </text>
        <text x="114" y="78" textAnchor="middle" fill="#fef08a" fontSize="9.5" fontFamily="var(--font-pixel)">
          AWS • GCP • AZURE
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
          d="M18 16 L66 8 L114 20 L120 74 L96 116 L36 118 L10 82 Z"
          fill="#111827"
          stroke="#4ade80"
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
        <HalftoneCluster x={78} y={20} cols={4} rows={3} color="#4ade80" opacity={0.22} />
        <path
          d="M65 22 L96 34 V60 C96 78, 82 90, 65 96 C48 90, 34 78, 34 60 V34 Z"
          fill="#064e3b"
          stroke="#4ade80"
          strokeWidth="2.8"
        />
        <rect x="53" y="54" width="24" height="18" rx="3" fill="#4ade80" stroke="#111827" strokeWidth="2" />
        <path d="M58 54 V46 C58 41, 72 41, 72 46 V54" fill="none" stroke="#4ade80" strokeWidth="3" />
        <text x="65" y="112" textAnchor="middle" fill="#f2efe9" fontSize="13" fontFamily="var(--font-marker)">
          CYBERSEC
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
        {/* Infinity loop */}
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
  {
    id: 'git',
    label: 'Git & Linux',
    category: 'tech',
    aspect: 'square',
    renderSvg: () => (
      <svg viewBox="0 0 130 130" aria-hidden="true">
        <path
          d="M22 14 L82 10 L118 32 L114 96 L80 120 L22 112 L10 62 Z"
          fill="#ea580c"
          stroke="#f2efe9"
          strokeWidth="3.6"
          strokeLinejoin="round"
        />
        <HalftoneCluster x={78} y={20} cols={4} rows={2} color="#431407" opacity={0.3} />
        <g stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="#16100e">
          <line x1="46" y1="30" x2="46" y2="82" />
          <path d="M46 42 C66 42, 76 50, 76 64" fill="none" />
          <circle cx="46" cy="34" r="7" />
          <circle cx="46" cy="78" r="7" />
          <circle cx="76" cy="64" r="7" />
        </g>
        <text x="65" y="109" textAnchor="middle" fill="#ffffff" fontSize="16" fontFamily="var(--font-marker)">
          GIT // CI
        </text>
      </svg>
    ),
  },

  /* ===================== STREET / GRAFFITI & SOLARPUNK STICKERS ===================== */
  {
    id: 'hello-higor',
    label: 'HeLLo HIGOR',
    category: 'street',
    aspect: 'wide',
    renderSvg: () => (
      <svg viewBox="0 0 190 122" aria-hidden="true">
        {/* Direct homage to Ref #1: Crumpled Red/Pink "HeLLo" Name Tag with Curled Corners */}
        <path
          d="M14 26 L36 16 L88 18 L120 8 L156 20 L176 28 L166 64 L178 96 L142 110 L82 108 L26 114 L10 92 L18 56 Z"
          fill="#f1edf5"
          stroke="#141115"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Spray-painted crimson/magenta top banner */}
        <path
          d="M15 27 L36 17 L88 19 L120 9 L156 21 L174 29 L170 49 L17 48 Z"
          fill="#e11d48"
        />
        <HalftoneCluster x={24} y={22} cols={6} rows={2} color="#881337" opacity={0.4} />
        <HalftoneCluster x={120} y={16} cols={5} rows={2} color="#fda4af" opacity={0.35} />
        {/* Inner red border */}
        <path
          d="M18 48 L169 49 L173 94 L140 105 L29 108 L14 89 Z"
          fill="none"
          stroke="#e11d48"
          strokeWidth="2.8"
        />
        {/* Crease fold shadow */}
        <polygon points="120,8 106,108 82,108 98,18" fill="#cbd5e1" opacity="0.34" />
        {/* 3D Curled corners */}
        <polygon points="14,26 32,16 34,33" fill="#94a3b8" stroke="#141115" strokeWidth="1.5" />
        <polygon points="178,96 142,110 154,82" fill="#64748b" stroke="#141115" strokeWidth="1.6" />
        <polygon points="154,82 142,110 166,97" fill="#e2e8f0" />
        <polygon points="10,92 26,114 34,94" fill="#94a3b8" stroke="#141115" strokeWidth="1.5" />
        {/* Dripping White "HeLLo" with little horns/cat-ears on the 'o' */}
        <text
          x="94"
          y="39"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="21"
          fontFamily="var(--font-marker)"
          transform="rotate(-3 94 39)"
        >
          HeLLo
        </text>
        <path d="M121 19 L124 13 L128 19 M131 19 L135 13 L137 19" stroke="#ffffff" strokeWidth="1.8" fill="none" />
        {/* Bold Black Dripping Graffiti "HIGOR" */}
        <text
          x="95"
          y="92"
          textAnchor="middle"
          fill="#140c18"
          fontSize="40"
          fontFamily="var(--font-marker)"
          transform="rotate(-5 95 92)"
        >
          HIGOR
        </text>
        <circle cx="44" cy="98" r="2.2" fill="#140c18" />
        <circle cx="142" cy="58" r="2" fill="#140c18" />
        <path d="M112 91 v10" stroke="#140c18" strokeWidth="2.8" strokeLinecap="round" />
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
        {/* Direct homage to Ref #2: Jagged Chunky Cream Paper Cut with Dark Ink "!!" */}
        <path
          d="M10 38 L28 28 L34 14 L74 6 L96 58 L104 72 L96 106 L52 118 L44 98 L24 94 L18 68 L8 54 Z"
          fill="#f0eee4"
          stroke="#16100e"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Left bold ink ! */}
        <path d="M19 42 L34 38 L46 78 L32 82 Z" fill="#1c0d0d" />
        <circle cx="43" cy="96" r="9.5" fill="#1c0d0d" />
        {/* Right bold ink ! */}
        <path d="M48 22 L68 14 L82 66 L64 72 Z" fill="#1c0d0d" />
        <path d="M68 82 C78 78, 88 85, 86 96 C84 106, 70 108, 64 100 C59 93, 61 84, 68 82 Z" fill="#1c0d0d" />
        {/* White ink highlight scratches */}
        <path d="M24 46 L27 56 M55 26 L59 42 M68 38 L71 48" stroke="#f0eee4" strokeWidth="2.2" strokeLinecap="round" />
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
        <path
          d="M16 32 L26 12 L48 24 L82 24 L104 12 L114 32 L118 86 L92 118 L38 118 L12 86 Z"
          fill="#f0eee4"
          stroke="#16100e"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path
          d="M26 38 L32 20 L48 30 H82 L98 20 L104 38 V80 C104 98, 86 108, 65 108 C44 108, 26 98, 26 80 Z"
          fill="#f59e0b"
          stroke="#16100e"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <rect x="42" y="54" width="12" height="8" rx="2" fill="#16100e" />
        <rect x="76" y="54" width="12" height="8" rx="2" fill="#16100e" />
        <path d="M58 72 L65 78 L72 72" fill="none" stroke="#16100e" strokeWidth="3.2" strokeLinecap="round" />
        <polygon points="34,94 96,92 92,110 38,110" fill="#16100e" />
        <text x="65" y="105" textAnchor="middle" fill="#fbbf24" fontSize="11" fontFamily="var(--font-marker)">
          CAT + CODE
        </text>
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
    id: 'sun-graffiti',
    label: 'Solar Punk',
    category: 'street',
    aspect: 'square',
    renderSvg: () => (
      <svg viewBox="0 0 130 130" aria-hidden="true">
        <path
          d="M24 16 L64 8 L108 20 L122 64 L106 110 L62 120 L18 106 L8 60 Z"
          fill="#facc15"
          stroke="#f0eee4"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <circle cx="65" cy="64" r="24" fill="#fef08a" stroke="#dc2626" strokeWidth="4" />
        <path
          d="M65 22 V32 M65 96 V106 M23 64 H33 M97 64 H107 M35 34 L42 41 M88 87 L95 94 M95 34 L88 41 M42 87 L35 94"
          stroke="#dc2626"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'bio-gear',
    label: 'Bio-Tech',
    category: 'street',
    aspect: 'square',
    renderSvg: () => (
      <svg viewBox="0 0 130 130" aria-hidden="true">
        <path
          d="M16 24 L65 8 L114 24 L120 76 L94 116 L36 116 L10 76 Z"
          fill="#14532d"
          stroke="#f0eee4"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        <circle cx="65" cy="70" r="24" fill="#22c55e" stroke="#16100e" strokeWidth="3.2" />
        <path d="M65 20 C85 24, 92 42, 86 58 C68 60, 54 48, 52 32 C54 25, 58 22, 65 20 Z" fill="#bbf7d0" stroke="#16100e" strokeWidth="2.8" />
        <circle cx="65" cy="70" r="8" fill="#fbbf24" stroke="#16100e" strokeWidth="2.5" />
      </svg>
    ),
  },
  {
    id: 'aqua-fish',
    label: 'Fish-E OS',
    category: 'street',
    aspect: 'square',
    renderSvg: () => (
      <svg viewBox="0 0 130 130" aria-hidden="true">
        <path
          d="M16 20 L74 10 L116 28 L114 96 L76 118 L20 110 L10 56 Z"
          fill="#06b6d4"
          stroke="#f0eee4"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        <rect x="42" y="42" width="46" height="36" rx="4" fill="#fb923c" stroke="#16100e" strokeWidth="3.2" />
        <polygon points="42,60 22,42 22,78" fill="#ef4444" stroke="#16100e" strokeWidth="3" strokeLinejoin="round" />
        <rect x="74" y="52" width="7" height="7" fill="#16100e" />
        <text x="65" y="106" textAnchor="middle" fill="#082f49" fontSize="13" fontFamily="var(--font-marker)">
          FISH-E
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
      <svg viewBox="0 0 180 112" aria-hidden="true">
        <path
          d="M12 20 L66 10 L158 14 L172 48 L160 98 L68 104 L14 94 L8 50 Z"
          fill="#fde047"
          stroke="#f0eee4"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        <polygon points="160,98 128,104 142,78" fill="#facc15" stroke="#16100e" strokeWidth="1.6" />
        <text
          x="90"
          y="66"
          textAnchor="middle"
          fill="#dc2626"
          fontSize="24"
          fontFamily="var(--font-marker)"
          transform="rotate(-3 90 66)"
        >
          SHOW TIME!!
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
        <text
          x="90"
          y="65"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="26"
          fontFamily="var(--font-marker)"
          transform="rotate(-3 90 65)"
        >
          FLOW // DEV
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
      <svg viewBox="0 0 180 112" aria-hidden="true">
        <path
          d="M14 18 L92 10 L168 20 L172 68 L148 102 L36 100 L12 72 Z"
          fill="#6d28d9"
          stroke="#f0eee4"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        <text
          x="90"
          y="64"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="23"
          fontFamily="var(--font-marker)"
          transform="rotate(-2 90 64)"
        >
          ZERO BUGS
        </text>
      </svg>
    ),
  },
];

export const TECH_STICKER_IDS = STICKER_CATALOG.filter((s) => s.category === 'tech').map((s) => s.id);
