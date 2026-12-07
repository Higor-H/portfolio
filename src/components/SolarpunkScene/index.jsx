import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import styles from './style.module.css';

const MOODS = ['classic', 'happy', 'start', 'love'];

function drawCrtScreen(ctx, mood, blink, pulseFrame, isNight) {
  const w = 256;
  const h = 256;

  // Deep phosphor screen background
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, isNight ? '#071c21' : '#0d2226');
  grad.addColorStop(1, isNight ? '#041114' : '#081619');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle CRT grid / scanlines
  ctx.fillStyle = 'rgba(114, 243, 212, 0.045)';
  for (let y = 0; y < h; y += 6) {
    ctx.fillRect(0, y, w, 2);
  }

  // Top pixel HUD bar (inspired by Ref #3 pixel phone)
  ctx.fillStyle = '#5eead4';
  ctx.font = 'bold 16px monospace';
  ctx.fillText('SOLAR-OS', 18, 28);

  // Battery icon
  ctx.strokeStyle = '#ffd23f';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(198, 14, 34, 16);
  ctx.fillStyle = '#7bd63c';
  ctx.fillRect(201, 17, 26, 10);
  ctx.fillStyle = '#ffd23f';
  ctx.fillRect(233, 18, 4, 8);

  ctx.save();
  ctx.shadowColor = mood === 'love' ? '#ff7aa8' : mood === 'start' ? '#ffd23f' : '#a8fff0';
  ctx.shadowBlur = 14;

  if (mood === 'start') {
    // Retro arcade "PRESS START" screen (Ref #7)
    ctx.fillStyle = '#ff6b6b';
    for (let i = 0; i < 7; i++) {
      const bh = 28 + ((i * 19) % 38);
      ctx.fillRect(24 + i * 30, 132 - bh, 24, bh);
    }
    ctx.fillStyle = '#ffd23f';
    ctx.beginPath();
    ctx.arc(128, 76, 22, 0, Math.PI * 2);
    ctx.fill();

    if (Math.floor(pulseFrame / 18) % 2 === 0) {
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 24px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('PRESS START', 128, 172);
    }
    ctx.fillStyle = '#7bd63c';
    ctx.font = 'bold 15px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('HIGOR.DEV // READY', 128, 204);
  } else if (blink) {
    // Blinking eyes: -  -
    ctx.strokeStyle = '#f1fffb';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(64, 112);
    ctx.lineTo(102, 112);
    ctx.moveTo(154, 112);
    ctx.lineTo(192, 112);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(128, 148, 24, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  } else if (mood === 'classic') {
    // Iconic Ref #6 CRT face: X  X  + cute smile!
    ctx.strokeStyle = '#f2fffb';
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';

    const drawX = (cx, cy, r) => {
      ctx.beginPath();
      ctx.moveTo(cx - r, cy - r);
      ctx.lineTo(cx + r, cy + r);
      ctx.moveTo(cx + r, cy - r);
      ctx.lineTo(cx - r, cy + r);
      ctx.stroke();
    };
    drawX(84, 108, 17);
    drawX(172, 108, 17);

    ctx.beginPath();
    ctx.arc(128, 144, 24, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  } else if (mood === 'happy') {
    // ^  ^ joyful sprout face
    ctx.strokeStyle = '#a3ffb8';
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const drawCaret = (cx, cy) => {
      ctx.beginPath();
      ctx.moveTo(cx - 18, cy + 10);
      ctx.lineTo(cx, cy - 12);
      ctx.lineTo(cx + 18, cy + 10);
      ctx.stroke();
    };
    drawCaret(84, 108);
    drawCaret(172, 108);

    ctx.fillStyle = '#ff9ebb';
    ctx.beginPath();
    ctx.arc(56, 134, 10, 0, Math.PI * 2);
    ctx.arc(200, 134, 10, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(128, 142, 26, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
  } else if (mood === 'love') {
    // Pixel hearts + cat smile
    ctx.fillStyle = '#ff6b9d';
    const drawHeart = (cx, cy) => {
      ctx.beginPath();
      ctx.arc(cx - 9, cy - 4, 11, 0, Math.PI * 2);
      ctx.arc(cx + 9, cy - 4, 11, 0, Math.PI * 2);
      ctx.moveTo(cx - 19, cy);
      ctx.lineTo(cx, cy + 22);
      ctx.lineTo(cx + 19, cy);
      ctx.fill();
    };
    drawHeart(84, 106);
    drawHeart(172, 106);

    ctx.strokeStyle = '#ffd23f';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(114, 148, 14, 0.1 * Math.PI, 0.95 * Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(142, 148, 14, 0.05 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
  }

  ctx.restore();

  // Bottom status bar
  ctx.fillStyle = 'rgba(94, 234, 212, 0.14)';
  ctx.fillRect(16, 218, 224, 22);
  ctx.fillStyle = '#95f9c3';
  ctx.font = '14px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('BIO-LINK: ACTIVE // 60Hz', 24, 234);
}

export default function SolarpunkScene({
  moodIndex = 0,
  waterCount = 0,
  theme = 'day',
  onBotClick,
}) {
  const mountRef = useRef(null);
  const stateRef = useRef({
    moodIndex,
    waterCount,
    theme,
    bounceVelocity: 0,
    bounceOffset: 0,
  });

  useEffect(() => {
    const prevWater = stateRef.current.waterCount;
    const prevMood = stateRef.current.moodIndex;
    stateRef.current.moodIndex = moodIndex;
    stateRef.current.waterCount = waterCount;
    stateRef.current.theme = theme;

    if (waterCount !== prevWater || moodIndex !== prevMood) {
      stateRef.current.bounceVelocity = 0.14;
    }
  }, [moodIndex, waterCount, theme]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 480;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0.3, 1.45, 7.6);
    camera.lookAt(0, 0.25, 0);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return undefined;
    }
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lighting (Solarpunk warm sun + sky fill)
    const ambientLight = new THREE.AmbientLight(0xfff8e7, 1.35);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xffe49e, 2.2);
    sunLight.position.set(5, 8, 5);
    scene.add(sunLight);

    const skyRimLight = new THREE.DirectionalLight(0x4deeea, 1.1);
    skyRimLight.position.set(-6, 3, -4);
    scene.add(skyRimLight);

    const crtGlowLight = new THREE.PointLight(0x5eead4, 0.55, 3.8);
    crtGlowLight.position.set(0.05, 0.85, 2.1);
    scene.add(crtGlowLight);

    // Master diorama group
    const worldGroup = new THREE.Group();
    worldGroup.rotation.y = -0.22;
    scene.add(worldGroup);

    // --- 1. LOW-POLY FLOATING MOSS ISLAND ---
    const islandGroup = new THREE.Group();
    worldGroup.add(islandGroup);

    // Faceted rock bottom
    const rockGeo = new THREE.CylinderGeometry(2.25, 0.85, 1.35, 7, 1);
    const posAttr = rockGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const y = posAttr.getY(i);
      if (y < 0) {
        posAttr.setX(i, posAttr.getX(i) + Math.sin(i * 2.1) * 0.18);
        posAttr.setZ(i, posAttr.getZ(i) + Math.cos(i * 1.7) * 0.18);
      }
    }
    rockGeo.computeVertexNormals();
    const rockMat = new THREE.MeshStandardMaterial({
      color: 0x6f5e53,
      roughness: 0.9,
      flatShading: true,
    });
    const rockMesh = new THREE.Mesh(rockGeo, rockMat);
    rockMesh.position.y = -1.05;
    islandGroup.add(rockMesh);

    // Lush emerald moss turf top
    const turfGeo = new THREE.CylinderGeometry(2.42, 2.22, 0.42, 8);
    const turfMat = new THREE.MeshStandardMaterial({
      color: 0x3b9457,
      roughness: 0.78,
      flatShading: true,
    });
    const turfMesh = new THREE.Mesh(turfGeo, turfMat);
    turfMesh.position.y = -0.26;
    islandGroup.add(turfMesh);

    // Mossy pillows & stones around base
    const mossColors = [0x4fb477, 0x2d7a4c, 0x68c96c, 0x3f9e5f];
    const mossPads = [
      [-1.35, -0.02, 0.85, 0.52],
      [1.4, -0.02, 0.7, 0.46],
      [-1.1, -0.04, -1.05, 0.58],
      [1.25, -0.02, -0.85, 0.5],
      [0.15, -0.05, 1.42, 0.38],
    ];
    mossPads.forEach(([x, y, z, s], idx) => {
      const mGeo = new THREE.DodecahedronGeometry(s, 0);
      const mMat = new THREE.MeshStandardMaterial({
        color: mossColors[idx % mossColors.length],
        roughness: 0.82,
        flatShading: true,
      });
      const pad = new THREE.Mesh(mGeo, mMat);
      pad.scale.set(1.2, 0.52, 1.1);
      pad.position.set(x, y, z);
      islandGroup.add(pad);
    });

    // Hanging low-poly vines under the island
    for (let v = 0; v < 5; v++) {
      const angle = (v / 5) * Math.PI * 2 + 0.4;
      const vx = Math.cos(angle) * 1.65;
      const vz = Math.sin(angle) * 1.65;
      const vineLen = 0.7 + (v % 3) * 0.35;
      const vineGeo = new THREE.ConeGeometry(0.12, vineLen, 5);
      const vineMat = new THREE.MeshStandardMaterial({
        color: 0x2d7a4c,
        flatShading: true,
      });
      const vine = new THREE.Mesh(vineGeo, vineMat);
      vine.rotation.x = Math.PI;
      vine.position.set(vx, -0.45 - vineLen / 2, vz);
      islandGroup.add(vine);
    }

    // Miniature Solarpunk Solar Panel on the right of the island!
    const solarGroup = new THREE.Group();
    solarGroup.position.set(1.58, 0.2, -0.35);
    solarGroup.rotation.y = -0.45;
    islandGroup.add(solarGroup);

    const poleMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.07, 0.09, 0.65, 6),
      new THREE.MeshStandardMaterial({ color: 0xd9dce0, flatShading: true })
    );
    poleMesh.position.y = 0.2;
    solarGroup.add(poleMesh);

    const panelFrame = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.08, 0.68),
      new THREE.MeshStandardMaterial({ color: 0xf5b700, flatShading: true })
    );
    panelFrame.position.y = 0.55;
    panelFrame.rotation.x = 0.48;
    solarGroup.add(panelFrame);

    const panelCells = new THREE.Mesh(
      new THREE.BoxGeometry(0.84, 0.09, 0.58),
      new THREE.MeshStandardMaterial({
        color: 0x164e78,
        metalness: 0.35,
        roughness: 0.3,
        flatShading: true,
      })
    );
    panelCells.position.y = 0.56;
    panelCells.rotation.x = 0.48;
    solarGroup.add(panelCells);

    // --- 2. YELLOW RETRO CRT BOT MACHINE (Ref #6) ---
    const botGroup = new THREE.Group();
    botGroup.position.set(-0.1, 0.85, -0.05);
    worldGroup.add(botGroup);

    const yellowChassisMat = new THREE.MeshStandardMaterial({
      color: 0xf5b700,
      roughness: 0.48,
      metalness: 0.08,
      flatShading: true,
    });
    const darkTrimMat = new THREE.MeshStandardMaterial({
      color: 0xc98a00,
      roughness: 0.6,
      flatShading: true,
    });

    // Main CRT cube body
    const mainChassis = new THREE.Mesh(
      new THREE.BoxGeometry(1.92, 1.66, 1.56),
      yellowChassisMat
    );
    botGroup.add(mainChassis);

    // Rear CRT tube hump
    const backTube = new THREE.Mesh(
      new THREE.BoxGeometry(1.32, 1.16, 0.48),
      darkTrimMat
    );
    backTube.position.set(0, 0.02, -0.95);
    botGroup.add(backTube);

    // Top bezel cap
    const topCap = new THREE.Mesh(
      new THREE.BoxGeometry(1.72, 0.12, 1.35),
      darkTrimMat
    );
    topCap.position.set(0, 0.87, 0);
    botGroup.add(topCap);

    // CRT Screen Canvas Texture
    const crtCanvas = document.createElement('canvas');
    crtCanvas.width = 256;
    crtCanvas.height = 256;
    const crtCtx = crtCanvas.getContext('2d');
    const crtTexture = new THREE.CanvasTexture(crtCanvas);
    crtTexture.colorSpace = THREE.SRGBColorSpace;

    const screenMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1.38, 1.16),
      new THREE.MeshBasicMaterial({ map: crtTexture })
    );
    screenMesh.position.set(0.06, 0.06, 0.79);
    botGroup.add(screenMesh);

    // Dark recessed screen frame
    const bezelMat = new THREE.MeshStandardMaterial({
      color: 0x16292b,
      roughness: 0.4,
      flatShading: true,
    });
    const frameTop = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.09, 0.08), bezelMat);
    frameTop.position.set(0.06, 0.67, 0.78);
    const frameBot = frameTop.clone();
    frameBot.position.set(0.06, -0.55, 0.78);
    botGroup.add(frameTop, frameBot);

    // Rabbit-ear antennas on top (Ref #6!)
    const antennaBase = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 7, 5),
      new THREE.MeshStandardMaterial({ color: 0x3b4d54, flatShading: true })
    );
    antennaBase.scale.set(1.2, 0.65, 1);
    antennaBase.position.set(0, 0.96, 0.05);
    botGroup.add(antennaBase);

    const metalRodMat = new THREE.MeshStandardMaterial({
      color: 0xd8e2e6,
      metalness: 0.6,
      roughness: 0.25,
      flatShading: true,
    });
    [-1, 1].forEach((dir) => {
      const rodGroup = new THREE.Group();
      rodGroup.position.set(dir * 0.08, 1.02, 0.05);
      rodGroup.rotation.z = -dir * 0.36;

      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.92, 6), metalRodMat);
      rod.position.y = 0.46;
      rodGroup.add(rod);

      const tip = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.08, 0),
        new THREE.MeshStandardMaterial({
          color: dir < 0 ? 0xef5b38 : 0x5eead4,
          emissive: dir < 0 ? 0x551808 : 0x14554d,
          flatShading: true,
        })
      );
      tip.position.y = 0.94;
      rodGroup.add(tip);

      botGroup.add(rodGroup);
    });

    // Sticky Notes stuck on CRT casing (Ref #6!)
    const postitMatYellow = new THREE.MeshStandardMaterial({
      color: 0xfff07c,
      roughness: 0.85,
      side: THREE.DoubleSide,
    });
    const postitMatPink = new THREE.MeshStandardMaterial({
      color: 0xffb3c6,
      roughness: 0.85,
      side: THREE.DoubleSide,
    });

    const noteFrontTop = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 0.02), postitMatYellow);
    noteFrontTop.position.set(-0.62, 0.62, 0.79);
    noteFrontTop.rotation.z = -0.09;
    botGroup.add(noteFrontTop);

    const noteSide = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.52, 0.42), postitMatYellow);
    noteSide.position.set(-0.97, 0.05, 0.2);
    noteSide.rotation.x = 0.14;
    botGroup.add(noteSide);

    const noteSidePink = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.32, 0.32), postitMatPink);
    noteSidePink.position.set(-0.97, -0.42, -0.25);
    noteSidePink.rotation.x = -0.18;
    botGroup.add(noteSidePink);

    // Blue Port Connector & 3 Patch Cables (Ref #6!)
    const portBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.18, 0.22),
      new THREE.MeshStandardMaterial({ color: 0x2b7cb3, flatShading: true })
    );
    portBox.position.set(0.32, -0.68, 0.84);
    botGroup.add(portBox);

    const cableSpecs = [
      { xOff: 0.14, color: 0x1c2b30, endX: -1.4, endZ: 1.45 },
      { xOff: 0.32, color: 0xef5b38, endX: -0.95, endZ: 1.68 },
      { xOff: 0.5, color: 0x2b7cb3, endX: -0.45, endZ: 1.72 },
    ];
    cableSpecs.forEach(({ xOff, color, endX, endZ }) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(xOff - 0.1, 0.17, 0.88),
        new THREE.Vector3(xOff - 0.15, -0.05, 1.32),
        new THREE.Vector3((xOff + endX) * 0.5, -0.22, 1.48),
        new THREE.Vector3(endX, -0.12, endZ),
      ]);
      const tubeGeo = new THREE.TubeGeometry(curve, 16, 0.036, 6, false);
      const tubeMat = new THREE.MeshStandardMaterial({ color, roughness: 0.55 });
      worldGroup.add(new THREE.Mesh(tubeGeo, tubeMat));
    });

    // Moss & leaves growing directly ON TOP and BESIDE the CRT Bot!
    const botMoss = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.42, 0),
      new THREE.MeshStandardMaterial({ color: 0x4fb477, flatShading: true })
    );
    botMoss.scale.set(1.3, 0.48, 1.1);
    botMoss.position.set(-0.62, 0.92, -0.22);
    botGroup.add(botMoss);

    // --- 3. GROWABLE BOTANICAL FLORA GROUP ---
    const floraGroup = new THREE.Group();
    worldGroup.add(floraGroup);

    const createSproutCluster = (x, y, z, scale = 1, flowerColor = 0xffd23f) => {
      const g = new THREE.Group();
      g.position.set(x, y, z);
      g.scale.setScalar(scale);

      const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.035, 0.05, 0.65, 5),
        new THREE.MeshStandardMaterial({ color: 0x2d7a4c, flatShading: true })
      );
      stem.position.y = 0.32;
      g.add(stem);

      for (let l = 0; l < 3; l++) {
        const leaf = new THREE.Mesh(
          new THREE.ConeGeometry(0.18, 0.44, 4),
          new THREE.MeshStandardMaterial({ color: 0x52b788, flatShading: true })
        );
        leaf.position.set(
          Math.cos(l * 2.1) * 0.18,
          0.28 + l * 0.12,
          Math.sin(l * 2.1) * 0.18
        );
        leaf.rotation.z = (l % 2 === 0 ? 1 : -1) * 0.72;
        leaf.rotation.y = l * 2.1;
        g.add(leaf);
      }

      const blossom = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.14, 0),
        new THREE.MeshStandardMaterial({
          color: flowerColor,
          emissive: flowerColor,
          emissiveIntensity: 0.18,
          flatShading: true,
        })
      );
      blossom.position.y = 0.68;
      g.add(blossom);

      return g;
    };

    const sprouts = [
      createSproutCluster(-1.45, 0.02, 0.15, 1.15, 0xffd23f),
      createSproutCluster(-1.2, 0.02, -0.82, 0.9, 0xff7aa8),
      createSproutCluster(1.18, 0.02, 0.78, 0.95, 0x5eead4),
      createSproutCluster(-0.72, 1.72, -0.25, 0.65, 0xffd23f), // sprouting right off the CRT roof!
      // Bonus sprouts unlocked / scaled when watering!
      createSproutCluster(0.75, 1.72, 0.2, 0.01, 0xff7aa8),
      createSproutCluster(-1.68, 0.02, 0.88, 0.01, 0xffd23f),
      createSproutCluster(1.55, 0.02, -1.05, 0.01, 0x7bd63c),
    ];
    sprouts.forEach((s) => floraGroup.add(s));

    // --- 4. FLOATING MINIATURE GREEN-AND-CREAM SKY-BUS (Ref #5!) ---
    const skyBusOrbit = new THREE.Group();
    worldGroup.add(skyBusOrbit);

    const skyBus = new THREE.Group();
    skyBus.position.set(2.55, 1.85, -1.1);
    skyBus.scale.setScalar(0.55);
    skyBusOrbit.add(skyBus);

    const busLower = new THREE.Mesh(
      new THREE.BoxGeometry(1.35, 0.36, 0.58),
      new THREE.MeshStandardMaterial({ color: 0x2d8a5b, flatShading: true })
    );
    const busUpper = new THREE.Mesh(
      new THREE.BoxGeometry(1.3, 0.34, 0.55),
      new THREE.MeshStandardMaterial({ color: 0xf6f0dc, flatShading: true })
    );
    busUpper.position.y = 0.33;
    const busRoof = new THREE.Mesh(
      new THREE.BoxGeometry(1.2, 0.1, 0.5),
      new THREE.MeshStandardMaterial({ color: 0x3da870, flatShading: true })
    );
    busRoof.position.y = 0.54;

    const windowGlowMat = new THREE.MeshStandardMaterial({
      color: 0xffe28a,
      emissive: 0xffb703,
      emissiveIntensity: 0.75,
    });
    const busWindows = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.2, 0.57), windowGlowMat);
    busWindows.position.y = 0.33;

    skyBus.add(busLower, busUpper, busRoof, busWindows);

    // --- 5. POLLEN / BIOLUMINESCENT FIREFLY PARTICLES ---
    const particleCount = 38;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 6.2;
      particlePositions[i * 3 + 1] = Math.random() * 3.8 - 0.9;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 5.2;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xffe066,
      size: 0.09,
      transparent: true,
      opacity: 0.85,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    worldGroup.add(particles);

    // --- INTERACTION (Drag to orbit + Cursor look + Click) ---
    let isDragging = false;
    let dragMoved = false;
    let prevX = 0;
    let userYaw = -0.22;
    let pointerNormX = 0;
    let pointerNormY = 0;

    const onPointerDown = (e) => {
      isDragging = true;
      dragMoved = false;
      prevX = e.clientX;
    };

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      pointerNormX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNormY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      if (isDragging) {
        const dx = e.clientX - prevX;
        if (Math.abs(dx) > 3) dragMoved = true;
        userYaw += dx * 0.011;
        prevX = e.clientX;
      }
    };

    const onPointerUp = () => {
      if (isDragging && !dragMoved && onBotClick) {
        onBotClick();
      }
      isDragging = false;
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    // Resize observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation loop
    let animId;
    let frame = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      frame += 1;
      const t = frame * 0.02;

      const { moodIndex: mIdx, waterCount: wCount, theme: curTheme } = stateRef.current;
      const isNight = curTheme === 'night';

      // Theme lighting transition
      ambientLight.intensity = isNight ? 0.65 : 1.38;
      sunLight.intensity = isNight ? 0.55 : 2.2;
      sunLight.color.setHex(isNight ? 0x39d2d8 : 0xffe49e);
      crtGlowLight.intensity = isNight ? 1.85 : 0.75;
      particleMat.color.setHex(isNight ? 0x72efdd : 0xffd23f);

      // Update CRT screen every 4 frames for crisp 60fps efficiency
      if (frame % 4 === 0) {
        const isBlinking = frame % 190 > 180;
        const moodName = MOODS[mIdx % MOODS.length];
        drawCrtScreen(crtCtx, moodName, isBlinking, frame, isNight);
        crtTexture.needsUpdate = true;
      }

      // Gentle camera-facing sway + user drag orbit
      const idleSway = isDragging ? 0 : Math.sin(t * 0.6) * 0.22;
      const desiredRotY = userYaw + idleSway;
      worldGroup.rotation.y += (desiredRotY - worldGroup.rotation.y) * 0.08;
      worldGroup.position.y = Math.sin(t * 1.1) * 0.09;

      // Bot bounce physics + subtle cursor gaze
      stateRef.current.bounceOffset += stateRef.current.bounceVelocity;
      stateRef.current.bounceVelocity -= stateRef.current.bounceOffset * 0.18;
      stateRef.current.bounceVelocity *= 0.82;

      botGroup.position.y = 0.85 + Math.max(0, stateRef.current.bounceOffset);
      botGroup.rotation.y = pointerNormX * 0.16;
      botGroup.rotation.x = -pointerNormY * 0.08;

      // Grow bonus sprouts when user clicks "Water Moss"!
      const bonusLevel = Math.min(wCount, 5);
      sprouts.forEach((sp, i) => {
        if (i >= 4) {
          const unlocked = bonusLevel >= i - 3;
          const targetS = unlocked ? 0.75 + bonusLevel * 0.12 : 0.001;
          const curS = sp.scale.x;
          sp.scale.setScalar(curS + (targetS - curS) * 0.08);
        } else {
          const baseS = i === 3 ? 0.65 : 1.0;
          const targetS = baseS + bonusLevel * 0.08;
          const curS = sp.scale.x;
          sp.scale.setScalar(curS + (targetS - curS) * 0.08);
        }
        sp.rotation.z = Math.sin(t * 1.4 + i) * 0.05;
      });

      // Orbit the miniature green Solarpunk bus!
      skyBusOrbit.rotation.y = t * 0.38;
      skyBus.position.y = 1.85 + Math.sin(t * 2.2) * 0.14;
      skyBus.rotation.z = Math.sin(t * 1.8) * 0.07;

      // Drift pollen / fireflies
      const pArr = particleGeo.attributes.position.array;
      for (let i = 0; i < particleCount; i++) {
        pArr[i * 3 + 1] += 0.0045;
        if (pArr[i * 3 + 1] > 2.9) pArr[i * 3 + 1] = -0.9;
      }
      particleGeo.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, [onBotClick]);

  return <div ref={mountRef} className={styles.canvasStage} role="img" aria-label="3D Solarpunk CRT Robot on a Mossy Floating Island" />;
}
