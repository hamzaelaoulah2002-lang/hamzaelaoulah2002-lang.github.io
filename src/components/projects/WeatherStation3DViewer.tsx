import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Box, Eye, Layers, Move3d, Pause, Play, RotateCcw } from 'lucide-react';

type CameraPreset = 'iso' | 'front' | 'top' | 'side';

function createLcdCanvasTexture(): {
  texture: THREE.CanvasTexture;
  update: (tick: number) => void;
} {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  const update = (tick: number) => {
    if (!ctx) return;
    // Authentic blue 16x2 backlit LCD appearance
    const grad = ctx.createLinearGradient(0, 0, 512, 192);
    grad.addColorStop(0, '#0d47a1');
    grad.addColorStop(0.5, '#1565c0');
    grad.addColorStop(1, '#0b3d91');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 192);

    // Subtle LCD character grid cells (16x2)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.055)';
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 16; col++) {
        ctx.fillRect(20 + col * 29.5, 28 + row * 74, 24, 56);
      }
    }

    const sec = (39 + Math.floor(tick)) % 60;
    const secStr = String(sec).padStart(2, '0');
    const temp = (24.6 + Math.sin(tick * 0.25) * 0.1).toFixed(1);
    const hum = (62.5 + Math.cos(tick * 0.2) * 0.2).toFixed(1);

    ctx.fillStyle = '#e0f2fe';
    ctx.shadowColor = '#7dd3fc';
    ctx.shadowBlur = 8;
    ctx.font = 'bold 34px "JetBrains Mono", monospace';
    ctx.fillText(`12/01/25 17:33:${secStr}`, 24, 70);
    ctx.fillText(`T:${temp}C  H:${hum}%`, 24, 144);
    ctx.shadowBlur = 0;
    texture.needsUpdate = true;
  };

  update(0);
  return { texture, update };
}

function createDht22GrilleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 128, 160);
    // Top mounting tab hole
    ctx.fillStyle = '#cbd5e1';
    ctx.beginPath();
    ctx.arc(64, 20, 11, 0, Math.PI * 2);
    ctx.fill();
    // Ventilated grid perforations
    ctx.fillStyle = '#94a3b8';
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 4; c++) {
        ctx.fillRect(22 + c * 22, 48 + r * 19, 14, 12);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function WeatherStation3DViewer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const lidGroupRef = useRef<THREE.Group | null>(null);

  const [autoRotate, setAutoRotate] = useState(true);
  const [lidOpen, setLidOpen] = useState(false);
  const [activePreset, setActivePreset] = useState<CameraPreset>('iso');
  const [webglError, setWebglError] = useState(false);

  const autoRotateRef = useRef(autoRotate);
  const lidOpenRef = useRef(lidOpen);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  useEffect(() => {
    lidOpenRef.current = lidOpen;
  }, [lidOpen]);

  const setPreset = (preset: CameraPreset) => {
    setActivePreset(preset);
    const cam = cameraRef.current;
    const controls = controlsRef.current;
    if (!cam || !controls) return;

    const positions: Record<CameraPreset, [number, number, number]> = {
      iso: [4.8, 3.2, 5.4],
      front: [0, 0.9, 6.2],
      top: [0.2, 6.8, 1.8],
      side: [6.4, 1.8, 0.6],
    };
    const [x, y, z] = positions[preset];
    cam.position.set(x, y, z);
    controls.target.set(0, 0.35, 0);
    controls.update();
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 420;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(4.8, 3.2, 5.4);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 3.2;
    controls.maxDistance = 12;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.target.set(0, 0.35, 0);
    controls.autoRotate = autoRotateRef.current;
    controls.autoRotateSpeed = 1.4;
    controlsRef.current = controls;

    // Stop auto-rotate when the user drags manually
    const onControlStart = () => {
      if (autoRotateRef.current) {
        setAutoRotate(false);
      }
    };
    controls.addEventListener('start', onControlStart);

    // Studio engineering lighting
    const hemiLight = new THREE.HemisphereLight(0xf0f7ff, 0x1e293b, 1.15);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.6);
    keyLight.position.set(6, 9, 7);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 0.75);
    rimLight.position.set(-6, 4, -5);
    scene.add(rimLight);

    // Technical workbench shadow plane & subtle grid
    const grid = new THREE.GridHelper(14, 24, 0x3b82f6, 0x94a3b8);
    grid.position.y = -0.92;
    const gridMats = Array.isArray(grid.material) ? grid.material : [grid.material];
    gridMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.22;
    });
    scene.add(grid);

    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(16, 16),
      new THREE.ShadowMaterial({ opacity: 0.16 })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -0.91;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    // =========================================================================
    // WEATHER STATION HARDWARE MODEL (Faithful to Hamza's physical prototype)
    // =========================================================================
    const stationRoot = new THREE.Group();
    scene.add(stationRoot);

    // 1. Translucent frosted polypropylene enclosure body (tapered box)
    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: 0xe2e8f0,
      roughness: 0.38,
      metalness: 0.02,
      transparent: true,
      opacity: 0.42,
      transmission: 0.28,
      side: THREE.DoubleSide,
    });

    const boxW = 3.5;
    const boxH = 1.65;
    const boxD = 2.15;

    // Base floor plate
    const floorMesh = new THREE.Mesh(
      new THREE.BoxGeometry(boxW - 0.18, 0.08, boxD - 0.18),
      new THREE.MeshStandardMaterial({ color: 0xdbe2ea, roughness: 0.55, transparent: true, opacity: 0.72 })
    );
    floorMesh.position.y = -0.82;
    floorMesh.castShadow = true;
    floorMesh.receiveShadow = true;
    stationRoot.add(floorMesh);

    // Four translucent walls
    const frontWall = new THREE.Mesh(new THREE.BoxGeometry(boxW, boxH, 0.06), bodyMat);
    frontWall.position.set(0, 0, boxD / 2);
    stationRoot.add(frontWall);

    const backWall = new THREE.Mesh(new THREE.BoxGeometry(boxW, boxH, 0.06), bodyMat);
    backWall.position.set(0, 0, -boxD / 2);
    stationRoot.add(backWall);

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.06, boxH, boxD), bodyMat);
    leftWall.position.set(-boxW / 2, 0, 0);
    stationRoot.add(leftWall);

    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.06, boxH, boxD), bodyMat);
    rightWall.position.set(boxW / 2, 0, 0);
    stationRoot.add(rightWall);

    // Subtle crisp wireframe edges on the translucent box
    const edgeGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(boxW, boxH, boxD));
    const edgeLines = new THREE.LineSegments(
      edgeGeo,
      new THREE.LineBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.45 })
    );
    stationRoot.add(edgeLines);

    // 2. Front-mounted 16x2 Green PCB + Blue Backlit LCD Display
    const lcdGroup = new THREE.Group();
    lcdGroup.position.set(0.16, 0.02, boxD / 2 - 0.16);
    stationRoot.add(lcdGroup);

    const lcdPcb = new THREE.Mesh(
      new THREE.BoxGeometry(1.92, 0.92, 0.06),
      new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.45, metalness: 0.15 })
    );
    lcdGroup.add(lcdPcb);

    // 16 gold solder pins along top of LCD PCB
    const pinMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.85, roughness: 0.2 });
    for (let i = 0; i < 16; i++) {
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.08, 8), pinMat);
      pin.rotation.x = Math.PI / 2;
      pin.position.set(-0.78 + i * 0.085, 0.39, 0.03);
      lcdGroup.add(pin);
    }

    const lcdBezel = new THREE.Mesh(
      new THREE.BoxGeometry(1.72, 0.64, 0.1),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.35 })
    );
    lcdBezel.position.set(0, -0.02, 0.05);
    lcdGroup.add(lcdBezel);

    const { texture: lcdTexture, update: updateLcd } = createLcdCanvasTexture();
    const lcdScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.56, 0.5),
      new THREE.MeshBasicMaterial({ map: lcdTexture })
    );
    lcdScreen.position.set(0, -0.02, 0.105);
    lcdGroup.add(lcdScreen);

    // 3. Front-left LED Status Bracket (Green LED top, Red LED bottom — exact real layout)
    const ledBracket = new THREE.Mesh(
      new THREE.BoxGeometry(0.38, 0.72, 0.08),
      new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.5 })
    );
    ledBracket.position.set(-1.18, -0.04, boxD / 2 - 0.14);
    stationRoot.add(ledBracket);

    const greenLedMat = new THREE.MeshStandardMaterial({
      color: 0x22c55e,
      emissive: 0x22c55e,
      emissiveIntensity: 1.6,
      roughness: 0.2,
    });
    const greenLed = new THREE.Mesh(new THREE.SphereGeometry(0.085, 16, 16), greenLedMat);
    greenLed.position.set(-1.18, 0.12, boxD / 2 - 0.06);
    stationRoot.add(greenLed);

    const redLedMat = new THREE.MeshStandardMaterial({
      color: 0xef4444,
      emissive: 0xef4444,
      emissiveIntensity: 1.4,
      roughness: 0.2,
    });
    const redLed = new THREE.Mesh(new THREE.SphereGeometry(0.085, 16, 16), redLedMat);
    redLed.position.set(-1.18, -0.18, boxD / 2 - 0.06);
    stationRoot.add(redLed);

    // 4. Internal Electronics Assembly (visible through translucent shell & open lid)
    const internalGroup = new THREE.Group();
    internalGroup.position.y = -0.68;
    stationRoot.add(internalGroup);

    // Breadboard
    const breadboard = new THREE.Mesh(
      new THREE.BoxGeometry(1.65, 0.14, 1.05),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.65 })
    );
    breadboard.position.set(-0.35, 0.04, -0.18);
    internalGroup.add(breadboard);

    // ESP32 DevKit V1 module
    const espPcb = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 0.06, 0.58),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4, metalness: 0.2 })
    );
    espPcb.position.set(-0.35, 0.18, -0.18);
    internalGroup.add(espPcb);

    // ESP-WROOM-32 metallic RF shield
    const espShield = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.08, 0.36),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.25, metalness: 0.85 })
    );
    espShield.position.set(-0.56, 0.24, -0.18);
    internalGroup.add(espShield);

    // USB port on ESP32
    const usbPort = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.06, 0.18),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8, roughness: 0.3 })
    );
    usbPort.position.set(0.16, 0.23, -0.18);
    internalGroup.add(usbPort);

    // DS3231 RTC module (blue PCB + CR2032 silver battery)
    const rtcPcb = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 0.06, 0.44),
      new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.4 })
    );
    rtcPcb.position.set(0.95, 0.06, -0.35);
    internalGroup.add(rtcPcb);

    const rtcBattery = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.16, 0.07, 20),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.2 })
    );
    rtcBattery.position.set(0.95, 0.12, -0.35);
    internalGroup.add(rtcBattery);

    // MicroSD Card SPI Logger module
    const sdPcb = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.06, 0.46),
      new THREE.MeshStandardMaterial({ color: 0x1e40af, roughness: 0.4 })
    );
    sdPcb.position.set(0.95, 0.06, 0.28);
    internalGroup.add(sdPcb);

    const sdSlot = new THREE.Mesh(
      new THREE.BoxGeometry(0.38, 0.07, 0.34),
      new THREE.MeshStandardMaterial({ color: 0xd1d5db, metalness: 0.85, roughness: 0.25 })
    );
    sdSlot.position.set(1.02, 0.12, 0.28);
    internalGroup.add(sdSlot);

    // Colored jumper wires linking ESP32 to LCD / RTC / SD
    const wireColors = [0xef4444, 0x3b82f6, 0xeab308, 0x22c55e];
    wireColors.forEach((col, i) => {
      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(-0.1 + i * 0.12, 0.2, -0.05),
        new THREE.Vector3(0.35, 0.65 + i * 0.04, 0.25),
        new THREE.Vector3(0.15 + i * 0.14, 0.52, 0.82)
      );
      const wire = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 16, 0.018, 6, false),
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.5 })
      );
      internalGroup.add(wire);
    });

    // 5. White Snap-On Lid + Latches + Top Sensors (DHT22 + BH1750) — animated lid group!
    const lidGroup = new THREE.Group();
    lidGroupRef.current = lidGroup;
    stationRoot.add(lidGroup);

    const whitePlasticMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.36,
      metalness: 0.04,
    });

    // Main white lid cap
    const lidBase = new THREE.Mesh(
      new THREE.BoxGeometry(boxW + 0.24, 0.18, boxD + 0.22),
      whitePlasticMat
    );
    lidBase.position.y = boxH / 2 + 0.07;
    lidBase.castShadow = true;
    lidBase.receiveShadow = true;
    lidGroup.add(lidBase);

    // Molded raised top rim on lid
    const lidTopDeck = new THREE.Mesh(
      new THREE.BoxGeometry(boxW - 0.16, 0.1, boxD - 0.22),
      new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.42 })
    );
    lidTopDeck.position.y = boxH / 2 + 0.19;
    lidGroup.add(lidTopDeck);

    // Recessed side handles on left & right of lid
    [-1, 1].forEach((dir) => {
      const handle = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.14, 0.82),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.45 })
      );
      handle.position.set(dir * (boxW / 2 - 0.18), boxH / 2 + 0.24, 0);
      lidGroup.add(handle);
    });

    // Two white front snap latch clips (exact match to Figure 21)
    [-1.08, 1.08].forEach((xPos) => {
      const latch = new THREE.Mesh(
        new THREE.BoxGeometry(0.46, 0.36, 0.14),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.4 })
      );
      latch.position.set(xPos, boxH / 2 - 0.08, boxD / 2 + 0.09);
      lidGroup.add(latch);
    });

    // Top Sensor 1: White DHT22 Temperature & Humidity Module standing vertically
    const dhtTex = createDht22GrilleTexture();
    const dhtBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.52, 0.16),
      [
        whitePlasticMat,
        whitePlasticMat,
        whitePlasticMat,
        whitePlasticMat,
        new THREE.MeshStandardMaterial({ map: dhtTex, roughness: 0.4 }),
        new THREE.MeshStandardMaterial({ map: dhtTex, roughness: 0.4 }),
      ]
    );
    dhtBody.position.set(0.12, boxH / 2 + 0.49, -0.05);
    dhtBody.castShadow = true;
    lidGroup.add(dhtBody);

    // Top Sensor 2: Blue GY-30 / BH1750 Ambient Light Sensor mounted beside DHT22
    const bhPcb = new THREE.Mesh(
      new THREE.BoxGeometry(0.34, 0.05, 0.28),
      new THREE.MeshStandardMaterial({ color: 0x1e40af, roughness: 0.35, metalness: 0.2 })
    );
    bhPcb.position.set(-0.32, boxH / 2 + 0.27, 0.12);
    lidGroup.add(bhPcb);

    const bhDome = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.05, 0.12),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.2, metalness: 0.5 })
    );
    bhDome.position.set(-0.32, boxH / 2 + 0.31, 0.12);
    lidGroup.add(bhDome);

    // Animation loop
    let animId = 0;
    const clock = new THREE.Clock();
    let lastSec = -1;

    const animate = () => {
      animId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Smoothly animate lid open/closed position
      const targetLidY = lidOpenRef.current ? 1.15 : 0;
      if (lidGroupRef.current) {
        lidGroupRef.current.position.y += (targetLidY - lidGroupRef.current.position.y) * 0.09;
      }

      // Subtle LED activity pulse
      greenLedMat.emissiveIntensity = 1.3 + Math.sin(elapsed * 3.0) * 0.4;
      redLedMat.emissiveIntensity = 1.0 + Math.cos(elapsed * 1.8) * 0.25;

      // Update live LCD seconds once per second
      const curSec = Math.floor(elapsed);
      if (curSec !== lastSec) {
        lastSec = curSec;
        updateLcd(elapsed);
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // Responsive resize observer
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    return () => {
      window.cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      lcdTexture.dispose();
      dhtTex.dispose();
      renderer.dispose();
    };
  }, []);

  if (webglError) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-600 dark:border-slate-800 dark:bg-navy-900 dark:text-slate-300">
        La prévisualisation 3D WebGL n&apos;est pas disponible sur ce navigateur. Consultez la photo réelle du prototype dans la galerie ci-dessous.
      </div>
    );
  }

  return (
    <section
      aria-label="Maquette 3D interactive du boîtier Station Météo ESP32"
      className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card dark:border-slate-800 dark:bg-navy-900"
    >
      {/* Header toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/90 px-5 py-3.5 dark:border-slate-800 dark:bg-navy-950/90">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm">
            <Box className="h-4 w-4" />
          </span>
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Maquette 3D Dynamique — Boîtier Prototype ESP32
            </h2>
            <p className="flex items-center gap-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
              <Move3d className="h-3 w-3 text-brand-600 dark:text-brand-400" />
              Faites glisser pour orienter à 360° · Molette pour zoomer
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setLidOpen((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
              lidOpen
                ? 'bg-brand-600 text-white shadow-sm'
                : 'border border-slate-300 bg-white text-slate-700 hover:border-brand-600 hover:text-brand-600 dark:border-slate-700 dark:bg-navy-800 dark:text-slate-200'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            {lidOpen ? 'Fermer le boîtier' : 'Ouvrir (vue interne)'}
          </button>

          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-brand-600 hover:text-brand-600 dark:border-slate-700 dark:bg-navy-800 dark:text-slate-200"
          >
            {autoRotate ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {autoRotate ? 'Pause' : 'Rotation'}
          </button>

          <button
            type="button"
            onClick={() => {
              setLidOpen(false);
              setPreset('iso');
            }}
            aria-label="Réinitialiser la vue 3D"
            className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-brand-600 hover:text-brand-600 dark:border-slate-700 dark:bg-navy-800 dark:text-slate-200"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Interactive 3D WebGL Canvas */}
      <div className="relative bg-gradient-to-b from-slate-100 via-slate-50 to-white dark:from-navy-950 dark:via-navy-900 dark:to-navy-950">
        <div
          ref={containerRef}
          className="h-[390px] w-full cursor-grab active:cursor-grabbing sm:h-[460px]"
        />

        {/* Bottom-left camera angle presets */}
        <div className="pointer-events-auto absolute bottom-3 left-3 flex flex-wrap gap-1.5">
          {(
            [
              { id: 'iso', label: '3/4 Iso' },
              { id: 'front', label: 'Face LCD' },
              { id: 'top', label: 'Capteurs (dessus)' },
              { id: 'side', label: 'Profil' },
            ] as Array<{ id: CameraPreset; label: string }>
          ).map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPreset(p.id)}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold backdrop-blur-md transition ${
                activePreset === p.id
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'border border-slate-300/80 bg-white/85 text-slate-700 hover:border-brand-500 dark:border-slate-700 dark:bg-navy-900/85 dark:text-slate-200'
              }`}
            >
              <Eye className="h-3 w-3" />
              {p.label}
            </button>
          ))}
        </div>

        {/* Bottom-right component legend */}
        <div className="pointer-events-none absolute bottom-3 right-3 hidden rounded-xl border border-slate-200/80 bg-white/85 px-3 py-2 font-mono text-[10px] text-slate-600 backdrop-blur-md sm:block dark:border-slate-700/80 dark:bg-navy-900/85 dark:text-slate-300">
          <p className="font-bold text-slate-900 dark:text-white">Composants modélisés :</p>
          <p>DHT22 + BH1750 · LCD 16×2 I2C · LEDs · ESP32 · DS3231 · MicroSD</p>
        </div>
      </div>
    </section>
  );
}
