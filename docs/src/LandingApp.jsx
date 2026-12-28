import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import * as THREE from 'three';
import {
  ArrowRight,
  Bell,
  Car,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Fingerprint,
  Github,
  Lock,
  Moon,
  Plane,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sun,
  Utensils,
  Wallet,
  Zap,
} from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1];

const SIM_ALERTS = [
  {
    bank: 'Meridian Bank',
    card: 'Card 4219',
    merchant: 'Metro Cab',
    category: 'Travel',
    amount: '₹840.00',
    balance: '₹24,110.50',
    time: 'Just now',
  },
  {
    bank: 'Axis UPI',
    card: 'UPI · 9912',
    merchant: 'Blue Tokai Coffee',
    category: 'Meals',
    amount: '₹420.00',
    balance: '₹23,690.50',
    time: '2m ago',
  },
  {
    bank: 'HDFC Corporate',
    card: 'Card 8804',
    merchant: 'IndiGo Airlines',
    category: 'Trip · BLR',
    amount: '₹6,450.00',
    balance: '₹17,240.50',
    time: '5m ago',
  },
];

const PHONE_MODULES = {
  expenses: {
    label: 'Expenses',
    cardGroup: 'money',
    summaryLabel: 'CLAIMABLE THIS MONTH',
    summaryValue: '₹12,480',
    claimable: true,
    barLabel: 'Travel 76% · Meals 17% · Other 7%',
    bars: [
      { pct: 76, color: 'var(--accent)' },
      { pct: 17, color: 'var(--emerald)' },
      { pct: 7, color: 'var(--gold)' },
    ],
    footerTip: 'PDF claim sheet ready with UPI QR',
    rows: [
      { title: 'Metro Cab', sub: 'Travel · Receipt attached', val: '₹840' },
      { title: 'Northside Bistro', sub: 'Team Lunch · Receipt', val: '₹2,150' },
      { title: 'Harbor Inn', sub: 'Lodging · 2 nights', val: '₹9,490' },
    ],
  },
  splits: {
    label: 'Splits',
    cardGroup: 'shared',
    summaryLabel: 'OWED TO YOU',
    summaryValue: '₹1,640',
    claimable: true,
    barLabel: 'Settled 64% · Pending 36%',
    bars: [
      { pct: 64, color: 'var(--emerald)' },
      { pct: 36, color: 'var(--accent)' },
    ],
    footerTip: '2 friends have open balances',
    rows: [
      { title: 'Rohan', sub: 'Dinner split · 2 items', val: '+₹920' },
      { title: 'Meera', sub: 'Cab share · Airport', val: '+₹720' },
    ],
  },
  trips: {
    label: 'Trips',
    cardGroup: 'shared',
    summaryLabel: 'BENGALURU · 3 DAYS',
    summaryValue: '₹18,200',
    claimable: false,
    barLabel: 'Budget ₹25,000 · 73% used',
    bars: [
      { pct: 73, color: 'var(--accent)' },
    ],
    footerTip: '9 entries grouped in 1 itinerary',
    rows: [
      { title: 'Day 1 · Flights & Cab', sub: '4 entries', val: '₹7,400' },
      { title: 'Day 2 · Hotel & Meals', sub: '5 entries', val: '₹10,800' },
    ],
  },
  garage: {
    label: 'Garage',
    cardGroup: 'automation',
    summaryLabel: 'FUEL & SERVICE',
    summaryValue: '16.4 km/L',
    claimable: false,
    barLabel: 'Service interval · 82% remaining',
    bars: [
      { pct: 82, color: 'var(--emerald)' },
    ],
    footerTip: 'Next oil service in 1,820 km',
    rows: [
      { title: 'Highway Fuel Stop', sub: '28.5 L · 42,180 km', val: '₹2,940' },
      { title: 'Periodic Service', sub: 'Oil & filter', val: '₹3,600' },
    ],
  },
  life: {
    label: 'Life',
    cardGroup: 'life',
    summaryLabel: 'DAILY UTILITIES',
    summaryValue: '3 Modules',
    claimable: false,
    barLabel: 'Dining · Watchlist · Gym',
    bars: [
      { pct: 40, color: 'var(--accent)' },
      { pct: 30, color: 'var(--gold)' },
      { pct: 30, color: 'var(--emerald)' },
    ],
    footerTip: 'All synced locally in SQLite',
    rows: [
      { title: 'Dining Log', sub: '12 saved spots', val: 'Map' },
      { title: 'Watchlist', sub: '8 queued', val: 'OMDb' },
      { title: 'Gym Tracker', sub: 'Push Day', val: '5 sets' },
    ],
  },
};

const MODULE_CARDS = [
  {
    id: 'money',
    targetTab: 'expenses',
    icon: Wallet,
    title: 'Money & Claims',
    badge: 'PDF + UPI QR',
    desc: 'Categorized expense feed, receipt photo wallet, and one-click PDF/CSV reimbursement sheets.',
    items: ['Receipt photo wallet', 'UPI QR on claim sheets'],
  },
  {
    id: 'automation',
    targetTab: 'garage',
    icon: Sparkles,
    title: 'Automation & Garage',
    badge: 'On-device AI',
    desc: 'Bank SMS & notification overlay, on-device receipt OCR, voice entry, plus Garage Pro fuel logs.',
    items: ['One-tap floating overlay', 'Fuel & mileage tracking'],
  },
  {
    id: 'shared',
    targetTab: 'splits',
    icon: Plane,
    title: 'Shared & Trips',
    badge: 'Offline-ready',
    desc: 'Split bills with contact balances and organize multi-day trip itineraries and budgets.',
    items: ['Contact debt tallies', 'Multi-day trip budgets'],
  },
  {
    id: 'life',
    targetTab: 'life',
    icon: Utensils,
    title: 'Life Utilities',
    badge: 'Biometric lock',
    desc: 'Dining & dish notes with Leaflet map view, OMDb movie watchlist, and gym workout logger.',
    items: ['Dining map & dish notes', 'Watchlist & gym sets'],
  },
];

const FAQ_ITEMS = [
  {
    q: 'Do I have to grant SMS or Notification access?',
    a: 'No. You can log expenses manually, by voice, or by scanning a receipt photo without enabling bank alert detection.',
  },
  {
    q: 'How do I back up my data if I switch phones?',
    a: 'You can connect your own Google Drive account in Settings to back up and restore your database, or export CSV/PDF files anytime.',
  },
  {
    q: 'Is Buxman free and open source?',
    a: 'Yes. Buxman is released under the MIT License and the full source code is available on GitHub.',
  },
];

/* ---------- Three.js Spatial 3D Hero Canvas ---------- */
function HeroScene3D() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0.2, 9.2);

    scene.add(new THREE.AmbientLight(0xffffff, 0.85));

    const keyLight = new THREE.DirectionalLight(0x6d70f5, 2.2);
    keyLight.position.set(5, 6, 7);
    scene.add(keyLight);

    const goldLight = new THREE.PointLight(0xffc857, 2.4, 18);
    goldLight.position.set(2.5, 2.4, 4);
    scene.add(goldLight);

    const emeraldLight = new THREE.PointLight(0x34d399, 1.5, 16);
    emeraldLight.position.set(-3, -2, 3);
    scene.add(emeraldLight);

    const rig = new THREE.Group();
    scene.add(rig);

    const gridHelper = new THREE.GridHelper(26, 26, 0x5659e8, 0x5659e8);
    gridHelper.position.set(0, -3.4, -2);
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.14;
    scene.add(gridHelper);

    const cardConfigs = [
      { w: 3.6, h: 2.2, d: 0.08, x: 0.1, y: 0.35, z: 0.0, rx: -0.22, ry: -0.38, color: 0x5659e8, op: 0.26 },
      { w: 3.1, h: 1.9, d: 0.07, x: -0.65, y: -0.65, z: 0.85, rx: -0.14, ry: -0.2, color: 0x34d399, op: 0.22 },
      { w: 2.5, h: 1.55, d: 0.06, x: 0.9, y: -1.15, z: -0.6, rx: -0.25, ry: -0.45, color: 0x6d70f5, op: 0.18 },
    ];

    const cards = cardConfigs.map((cfg, i) => {
      const g = new THREE.Group();
      const box = new THREE.BoxGeometry(cfg.w, cfg.h, cfg.d);
      const mat = new THREE.MeshPhysicalMaterial({
        color: cfg.color,
        transparent: true,
        opacity: cfg.op,
        roughness: 0.18,
        metalness: 0.15,
        clearcoat: 0.8,
      });
      const mesh = new THREE.Mesh(box, mat);
      const edges = new THREE.EdgesGeometry(box);
      const line = new THREE.LineSegments(
        edges,
        new THREE.LineBasicMaterial({ color: cfg.color, transparent: true, opacity: 0.72 })
      );

      g.add(mesh);
      g.add(line);
      g.position.set(cfg.x, cfg.y, cfg.z);
      g.rotation.set(cfg.rx, cfg.ry, 0);
      g.userData = { baseY: cfg.y, phase: i * 1.4 };
      rig.add(g);
      return g;
    });

    const coinGroup = new THREE.Group();
    const coinGeo = new THREE.CylinderGeometry(0.55, 0.55, 0.12, 48);
    const coinMat = new THREE.MeshStandardMaterial({
      color: 0xffc857,
      metalness: 0.65,
      roughness: 0.22,
      emissive: 0x7a4e00,
      emissiveIntensity: 0.2,
    });
    const coinMesh = new THREE.Mesh(coinGeo, coinMat);
    coinMesh.rotation.x = Math.PI / 2;

    const ringGeo = new THREE.TorusGeometry(0.82, 0.025, 16, 64);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x6d70f5, transparent: true, opacity: 0.65 });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);

    coinGroup.add(coinMesh);
    coinGroup.add(ringMesh);
    coinGroup.position.set(1.65, 1.55, 1.15);
    rig.add(coinGroup);

    const count = 140;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.4) * 14;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 9;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 7 - 1;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x6d70f5,
      size: 0.065,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
      rig.position.x = w < 960 ? 0.0 : 2.1;
      rig.position.y = w < 960 ? -0.4 : 0.1;
    };
    resize();
    window.addEventListener('resize', resize);

    let px = 0;
    let py = 0;
    const onPointer = (e) => {
      px = (e.clientX / window.innerWidth - 0.5) * 2;
      py = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    let raf = 0;
    const clock = new THREE.Clock();

    const tick = () => {
      const t = clock.getElapsedTime();
      if (!reducedMotion) {
        const scrollFactor = Math.min(window.scrollY / 600, 1);
        rig.rotation.y += (px * 0.22 - rig.rotation.y) * 0.05;
        rig.rotation.x += (-py * 0.14 - rig.rotation.x) * 0.05;
        rig.position.z = -scrollFactor * 1.4;

        cards.forEach((c, idx) => {
          c.position.y = c.userData.baseY + Math.sin(t * 1.1 + c.userData.phase) * 0.14;
          c.rotation.z = Math.sin(t * 0.7 + idx) * 0.04;
        });

        coinGroup.position.y = 1.55 + Math.sin(t * 1.5) * 0.18;
        coinMesh.rotation.z = t * 0.9;
        ringMesh.rotation.x = t * 0.4;
        ringMesh.rotation.y = t * 0.6;
        particles.rotation.y = t * 0.04;
      }

      renderer.render(scene, camera);
      if (!reducedMotion) raf = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointer);
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />;
}

/* ---------- Reactive Bux Mascot ---------- */
function BuxMascot({ size = 48, mood = 'peek' }) {
  // mood: 'peek' | 'alert' | 'ready' | 'celebrate'
  const [bounced, setBounced] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={() => setBounced((b) => !b)}
      whileHover={{ scale: 1.08, rotate: -4 }}
      whileTap={{ scale: 0.92, rotate: 4 }}
      animate={
        mood === 'alert'
          ? { y: [0, -5, 0], rotate: [0, -4, 4, 0] }
          : mood === 'celebrate'
            ? { y: [0, -8, 0], scale: [1, 1.08, 1] }
            : bounced
              ? { y: [0, -8, 0] }
              : { y: 0 }
      }
      transition={{ type: 'spring', stiffness: 360, damping: 16 }}
      className="bux-mascot-btn"
      aria-label="Bux mascot"
      title="Bux the Wallet"
    >
      <svg width={size} height={size} viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="88" fill="var(--accent-soft)" />

        {/* Gold coin floating in 'ready' state */}
        {mood === 'ready' && (
          <motion.g
            initial={{ y: -14, opacity: 0 }}
            animate={{ y: [-14, -4, -14], opacity: 1 }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <circle cx="100" cy="40" r="16" fill="#FFC857" stroke="#E09F1F" strokeWidth="3" />
            <text
              x="100"
              y="46"
              textAnchor="middle"
              fontFamily="Inter, sans-serif"
              fontWeight="800"
              fontSize="16"
              fill="#996108"
            >
              ₹
            </text>
          </motion.g>
        )}

        {mood === 'celebrate' && (
          <circle cx="100" cy="46" r="17" fill="#FFC857" stroke="#E09F1F" strokeWidth="3" />
        )}

        {/* Wallet Body */}
        <rect x="48" y="72" width="104" height="80" rx="22" fill="#FFFFFF" stroke="#D7D7E0" strokeWidth="4" />
        {/* Clasp */}
        <rect x="120" y="98" width="38" height="24" rx="10" fill="#5659E8" />
        <circle cx="132" cy="110" r="4" fill="#FFFFFF" />

        {/* Eyes & expressions */}
        {mood === 'celebrate' ? (
          <>
            <path d="M74 100 Q80 92 86 100" fill="none" stroke="#14141B" strokeWidth="5" strokeLinecap="round" />
            <path d="M100 100 Q106 92 112 100" fill="none" stroke="#14141B" strokeWidth="5" strokeLinecap="round" />
            <circle cx="72" cy="112" r="6" fill="#FFB3C1" opacity="0.75" />
            <circle cx="144" cy="64" r="16" fill="#059669" />
            <path d="M137 64 l5 5 9-10" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </>
        ) : mood === 'alert' ? (
          <>
            <circle cx="80" cy="100" r="7.5" fill="#14141B" />
            <circle cx="106" cy="100" r="7.5" fill="#14141B" />
            <circle cx="82" cy="97" r="2.5" fill="#FFFFFF" />
            <circle cx="108" cy="97" r="2.5" fill="#FFFFFF" />
            <circle cx="146" cy="58" r="15" fill="#5659E8" />
            <text
              x="146"
              y="64"
              textAnchor="middle"
              fontFamily="Inter, sans-serif"
              fontWeight="800"
              fontSize="18"
              fill="#FFFFFF"
            >
              !
            </text>
          </>
        ) : (
          <>
            <circle cx="80" cy="100" r="6" fill="#14141B" />
            <circle cx="106" cy="100" r="6" fill="#14141B" />
            <ellipse cx="76" cy="72" rx="14" ry="10" fill="#FFFFFF" stroke="#D7D7E0" strokeWidth="4" />
            <ellipse cx="114" cy="72" rx="14" ry="10" fill="#FFFFFF" stroke="#D7D7E0" strokeWidth="4" />
          </>
        )}
      </svg>
    </motion.button>
  );
}

/* ---------- 3D-Tilted Interactive Ledger Simulator with Bux ---------- */
function LedgerSimulator() {
  const [stage, setStage] = useState(0);
  const [alertIdx, setAlertIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), { stiffness: 260, damping: 24 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), { stiffness: 260, damping: 24 });

  const current = SIM_ALERTS[alertIdx];

  useEffect(() => {
    if (!autoPlay) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      setStage((prev) => (prev + 1) % 3);
    }, 3200);
    return () => clearInterval(id);
  }, [autoPlay]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const selectStage = (idx) => {
    setAutoPlay(false);
    setStage(idx);
  };

  const simulateNew = () => {
    setAutoPlay(false);
    setAlertIdx((i) => (i + 1) % SIM_ALERTS.length);
    setStage(0);
  };

  const buxMood = stage === 0 ? 'alert' : stage === 1 ? 'ready' : 'celebrate';
  const buxCaption =
    stage === 0
      ? 'Bux spotted a new bank alert'
      : stage === 1
        ? 'Bux is ready — tap to catch it'
        : 'Saved in your ledger';

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
      className="ledger-shell"
      aria-label="Interactive bank alert to PDF claim simulator"
    >
      <div className="ledger-shell-head">
        <div className="ledger-tabs" role="tablist" aria-label="One-tap logging stages">
          {['1. Bank alert', '2. Overlay', '3. Logged'].map((label, idx) => {
            const active = stage === idx;
            return (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={active}
                className="ledger-tab"
                onClick={() => selectStage(idx)}
              >
                {active && (
                  <motion.span
                    layoutId="ledger-tab-pill"
                    className="ledger-tab-pill"
                    transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                  />
                )}
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bux Companion Strip complementing the messages */}
      <div className="bux-companion-bar">
        <BuxMascot size={42} mood={buxMood} />
        <AnimatePresence mode="wait">
          <motion.div
            key={buxCaption}
            initial={{ opacity: 0, x: 6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -6 }}
            transition={{ duration: 0.18, ease: EASE }}
            className="bux-companion-text"
          >
            <span className="bux-companion-name">Bux</span>
            <span className="bux-companion-msg">{buxCaption}</span>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="ledger-stage-box">
        <AnimatePresence mode="wait">
          {stage === 0 && (
            <motion.div
              key={`s0-${alertIdx}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <div className="stage-head">
                <span>01 · Bank alert arrives</span>
                <span className="stage-badge">{current.bank} · {current.time}</span>
              </div>
              <p className="sms-bubble">
                "Spent <strong>{current.amount}</strong> at <strong>{current.merchant}</strong> on {current.card}.{' '}
                <span className="sms-strike">Avl Bal: {current.balance}</span>"
              </p>
              <div className="overlay-actions">
                <span className="entry-meta">Parsed on-device · 0 bytes sent</span>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => selectStage(1)}>
                  Trigger overlay <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          )}

          {stage === 1 && (
            <motion.div
              key={`s1-${alertIdx}`}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <div className="stage-head">
                <span>02 · One-tap floating overlay</span>
                <span className="stage-badge is-accent">Over any app</span>
              </div>
              <div className="entry-row">
                <div>
                  <strong>{current.merchant}</strong>
                  <div className="entry-meta">{current.category} · Tap once to save</div>
                </div>
                <span className="mono" style={{ fontWeight: 700, fontSize: 16 }}>
                  {current.amount}
                </span>
              </div>
              <div className="overlay-actions">
                <span className="entry-meta">Auto-categorized</span>
                <button type="button" className="btn btn-primary btn-sm" onClick={() => selectStage(2)}>
                  Log in 1 tap
                </button>
              </div>
            </motion.div>
          )}

          {stage === 2 && (
            <motion.div
              key={`s2-${alertIdx}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <div className="stage-head">
                <span>03 · Saved in local ledger</span>
                <span className="stage-badge is-settled">
                  <Check size={12} /> Claimable PDF
                </span>
              </div>
              <div className="entry-row">
                <div>
                  <strong>{current.merchant} · {current.category}</strong>
                  <div className="entry-meta">Ready to track, split, or export with UPI QR</div>
                </div>
                <span className="mono" style={{ fontWeight: 700, color: 'var(--emerald)' }}>
                  {current.amount}
                </span>
              </div>
              <div className="overlay-actions">
                <span className="entry-meta">Stored in SQLite on phone</span>
                <button type="button" className="btn btn-secondary btn-sm" onClick={simulateNew}>
                  Next sample alert
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="sim-footer">
        <span className="mono">Local-first · On-device parser</span>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          style={{ height: 28, padding: '0 10px', fontSize: 12 }}
          onClick={simulateNew}
        >
          Simulate bank SMS
        </button>
      </div>
    </motion.div>
  );
}

/* ---------- Interactive Phone Preview ---------- */
function PhonePreview({ activeTab, onSelectTab }) {
  const mod = PHONE_MODULES[activeTab];

  return (
    <div className="phone-frame" aria-label="Interactive Buxman app preview">
      <div className="phone-status-bar mono" aria-hidden="true">
        <span>9:41</span>
        <div className="phone-notch" />
        <span>100%</span>
      </div>

      <div className="phone-tabs" role="tablist" aria-label="App modules">
        {Object.entries(PHONE_MODULES).map(([key, item]) => {
          const selected = activeTab === key;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={selected}
              className="phone-tab"
              onClick={() => onSelectTab(key)}
            >
              {selected && (
                <motion.span
                  layoutId="phone-tab-pill"
                  className="phone-tab-pill"
                  transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                />
              )}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="phone-panel">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: EASE }}
          >
            <div className="phone-summary">
              <div className="phone-summary-label mono">{mod.summaryLabel}</div>
              <div className={`phone-summary-val mono ${mod.claimable ? 'is-claimable' : ''}`}>
                {mod.summaryValue}
              </div>

              {/* Animated proportional breakdown bar */}
              <div className="phone-bar-track" aria-hidden="true">
                {mod.bars.map((bar, i) => (
                  <motion.div
                    key={`${activeTab}-bar-${i}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${bar.pct}%` }}
                    transition={{ duration: 0.45, delay: i * 0.08, ease: EASE }}
                    style={{ background: bar.color, height: '100%' }}
                  />
                ))}
              </div>
              <div className="phone-bar-caption mono">{mod.barLabel}</div>
            </div>

            <div>
              {mod.rows.map((row, i) => (
                <motion.div
                  className="phone-row"
                  key={row.title}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: i * 0.05, ease: EASE }}
                >
                  <div>
                    <strong>{row.title}</strong>
                    <div className="phone-row-sub">{row.sub}</div>
                  </div>
                  <span className="mono" style={{ fontWeight: 600 }}>
                    {row.val}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="phone-footer-tip">
              <Check size={13} style={{ color: 'var(--emerald)', flexShrink: 0 }} />
              <span>{mod.footerTip}</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------- Interactive Modules Section ---------- */
function ModulesSection() {
  const [activeTab, setActiveTab] = useState('expenses');
  const activeCardGroup = PHONE_MODULES[activeTab].cardGroup;

  return (
    <section className="section section-alt" id="features">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <span className="section-eyebrow">02 · Modules</span>
          <h2>Everything in one local app</h2>
          <p>Select any module card or tap through the phone preview to explore how Buxman handles money, automation, trips, and daily life.</p>
        </motion.div>

        <div className="features-layout">
          <div className="feature-groups">
            {MODULE_CARDS.map((card, idx) => {
              const Icon = card.icon;
              const isSelected = activeCardGroup === card.id;
              return (
                <motion.button
                  key={card.id}
                  type="button"
                  onClick={() => setActiveTab(card.targetTab)}
                  className={`card module-card ${isSelected ? 'is-selected' : ''}`}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                  aria-pressed={isSelected}
                >
                  <div className="module-card-top">
                    <div className="feature-card-head" style={{ marginBottom: 0 }}>
                      <div className={`feature-card-icon ${isSelected ? 'is-selected' : ''}`}>
                        <Icon size={17} strokeWidth={1.6} />
                      </div>
                      <h3>{card.title}</h3>
                    </div>
                    <span className="module-badge mono">{card.badge}</span>
                  </div>
                  <p className="module-desc">{card.desc}</p>
                  <ul className="feature-list">
                    {card.items.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                </motion.button>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            <PhonePreview activeTab={activeTab} onSelectTab={setActiveTab} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const APP_SCREENS = [
  {
    id: 'home',
    label: 'Home',
    src: './screenshots/screen1.jpeg',
    title: 'Home Dashboard',
    subtitle: 'Monthly spend, safe-to-spend, biometric-locked account balances, and Ask Bux.',
  },
  {
    id: 'money',
    label: 'Money',
    src: './screenshots/screen2.jpeg',
    title: 'Money & Trends',
    subtitle: 'Period spend comparisons, next-month forecast, and spending vs. pending claims.',
  },
  {
    id: 'quick-add',
    label: 'Quick Add',
    src: './screenshots/screen3.jpeg',
    title: 'Quick Add Sheet',
    subtitle: 'One-tap bottom sheet to log an Expense, Fuel fill-up, Dining, Watchlist, or Workout.',
  },
  {
    id: 'garage',
    label: 'Garage',
    src: './screenshots/screen4.jpeg',
    title: 'Garage Pro',
    subtitle: 'Track average mileage, cost per km, odometer, service health, and insurance.',
  },
  {
    id: 'dining',
    label: 'Dining',
    src: './screenshots/screen5.jpeg',
    title: 'Dining & Culinary Map',
    subtitle: 'Log restaurants and dishes, snap bills, and explore every visit on an interactive map.',
  },
  {
    id: 'watchlist',
    label: 'Watchlist',
    src: './screenshots/screen6.jpeg',
    title: 'Watchlist',
    subtitle: 'Organize movies, shows, and books across custom lists with ratings and notes.',
  },
];

/* ---------- Mobile App Screens Showcase (Interactive Swipeable Stage) ---------- */
function MobileScreensShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const total = APP_SCREENS.length;
  const current = APP_SCREENS[activeIdx];
  const prevIdx = (activeIdx - 1 + total) % total;
  const nextIdx = (activeIdx + 1) % total;

  const goPrev = () => setActiveIdx((i) => (i - 1 + total) % total);
  const goNext = () => setActiveIdx((i) => (i + 1) % total);

  const handleDragEnd = (_event, info) => {
    if (info.offset.x < -50 || info.velocity.x < -300) {
      goNext();
    } else if (info.offset.x > 50 || info.velocity.x > 300) {
      goPrev();
    }
  };

  return (
    <section className="section" id="screens">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <span className="section-eyebrow">02.5 · Inside the App</span>
          <h2>See the Android experience up close</h2>
          <p>Swipe or tap through real screens from Buxman—from the home dashboard and spending trends to Garage Pro, Dining map, and Watchlist.</p>
        </motion.div>

        {/* Screen selector pills */}
        <div className="screen-pills-wrap">
          <div className="screen-pills" role="tablist" aria-label="App screenshots">
            {APP_SCREENS.map((item, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className="screen-pill-btn"
                  onClick={() => setActiveIdx(idx)}
                >
                  {selected && (
                    <motion.span
                      layoutId="screen-pill-bg"
                      className="screen-pill-bg"
                      transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                    />
                  )}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive 3-phone Coverflow Stage */}
        <div
          className="mobile-stage"
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') goPrev();
            if (e.key === 'ArrowRight') goNext();
          }}
        >
          <button
            type="button"
            className="stage-nav-btn"
            onClick={goPrev}
            aria-label="Previous screen"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="stage-phones">
            <motion.button
              type="button"
              className="stage-peek is-left"
              onClick={goPrev}
              whileHover={{ scale: 0.88, opacity: 0.82 }}
              transition={{ duration: 0.2 }}
              aria-label={`View ${APP_SCREENS[prevIdx].title}`}
            >
              <div className="device-frame is-peek">
                <img src={APP_SCREENS[prevIdx].src} alt={APP_SCREENS[prevIdx].title} />
              </div>
            </motion.button>

            <motion.div
              key={current.id}
              className="stage-center"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.22}
              onDragEnd={handleDragEnd}
              initial={{ opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <div
                className="device-frame is-active"
                onClick={() => setLightboxOpen(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxOpen(true);
                  }
                }}
                aria-label={`Expand ${current.title} screenshot`}
              >
                <div className="device-camera" aria-hidden="true" />
                <img src={current.src} alt={current.title} draggable="false" />
              </div>
            </motion.div>

            <motion.button
              type="button"
              className="stage-peek is-right"
              onClick={goNext}
              whileHover={{ scale: 0.88, opacity: 0.82 }}
              transition={{ duration: 0.2 }}
              aria-label={`View ${APP_SCREENS[nextIdx].title}`}
            >
              <div className="device-frame is-peek">
                <img src={APP_SCREENS[nextIdx].src} alt={APP_SCREENS[nextIdx].title} />
              </div>
            </motion.button>
          </div>

          <button
            type="button"
            className="stage-nav-btn"
            onClick={goNext}
            aria-label="Next screen"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            className="stage-caption"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE }}
          >
            <span className="mono stage-counter">{activeIdx + 1} / {total}</span>
            <h3>{current.title}</h3>
            <p>{current.subtitle}</p>
            <span className="stage-hint">Swipe phone or tap to inspect full size</span>
          </motion.div>
        </AnimatePresence>

        <div className="screen-thumbs">
          {APP_SCREENS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`screen-thumb ${idx === activeIdx ? 'is-active' : ''}`}
              onClick={() => setActiveIdx(idx)}
              aria-label={`Select ${item.title}`}
            >
              <img src={item.src} alt="" />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            className="screen-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
          >
            <motion.div
              className="screen-lightbox-inner"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={current.src} alt={current.title} />
              <div className="screen-lightbox-bar">
                <div>
                  <strong>{current.title}</strong>
                  <span>{current.subtitle}</span>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setLightboxOpen(false)}
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ---------- Animated FAQ Accordion ---------- */
function FaqList() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="faq-list">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div className="faq-card" key={item.q}>
            <button
              type="button"
              className="faq-trigger"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
            >
              <span>{item.q}</span>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                style={{ display: 'inline-flex', color: 'var(--text-muted)' }}
              >
                <ChevronDown size={18} />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: EASE }}
                  style={{ overflow: 'hidden' }}
                >
                  <p className="faq-answer">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Main Landing Page ---------- */
function LandingApp() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('color-scheme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {}
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 30, restDelta: 0.001 });

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.content = next;
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('color-scheme', next);
    } catch {}
  };

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <div className="container nav-inner">
          <a href="./index.html" className="brand">
            <img src="./logo.png" alt="" width="28" height="28" style={{ borderRadius: 7, display: 'block' }} />
            <span>Buxman</span>
          </a>
          <nav className="nav-links" aria-label="Main navigation">
            <a href="#story">How it works</a>
            <a href="#features">Features</a>
            <a href="#privacy">Privacy</a>
            <a href="#install">Install</a>
          </nav>
          <div className="nav-actions">
            <button
              className="btn btn-secondary btn-sm"
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
              <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>
            <a href="https://github.com/Athish2503/buxman/releases/tag/1.1.0" className="btn btn-primary btn-sm">
              <Download size={14} />
              <span>Download</span>
            </a>
          </div>
        </div>
      </header>

      <main id="main">
        <div className="hero-wrap">
          <HeroScene3D />
          <div className="hero-scrim" aria-hidden="true" />

          <section className="container hero">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
            >
              <div className="hero-badge">
                <span className="hero-badge-dot" aria-hidden="true" />
                <span>v1.1.0 for Android · Local-first</span>
              </div>
              <h1>One-tap expense logging from every bank alert</h1>
              <p className="hero-sub">
                A bank message arrives, Buxman pops up a compact overlay over any app, and one tap logs the spend.
                Track daily money, split bills, or export PDF reimbursement claims.
              </p>
              <div className="hero-cta">
                <a href="https://github.com/Athish2503/buxman/releases/tag/1.1.0" className="btn btn-primary">
                  <Download size={16} />
                  <span>Download for Android</span>
                </a>
                <a
                  href="https://github.com/Athish2503/pixel-reimburse"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <Github size={16} />
                  <span>View on GitHub</span>
                </a>
                <BuxMascot size={46} mood="peek" />
              </div>
              <div className="hero-meta mono">
                <span className="hero-meta-item">Android APK</span>
                <span aria-hidden="true">·</span>
                <span className="hero-meta-item">Zero servers</span>
                <span aria-hidden="true">·</span>
                <span className="hero-meta-item">MIT License</span>
              </div>
            </motion.div>

            <LedgerSimulator />
          </section>
        </div>

        <section className="section" id="story">
          <div className="container">
            <motion.div
              className="section-head"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <span className="section-eyebrow">01 · How it works</span>
              <h2>From bank alert to logged expense in one tap</h2>
              <p>No opening the app, no typing amounts—just tap the overlay and move on.</p>
            </motion.div>

            <div className="story-grid">
              {[
                {
                  num: '01',
                  icon: Bell,
                  title: 'Alert arrives',
                  desc: 'Buxman detects bank SMS and payment notifications on your phone the moment you spend.',
                },
                {
                  num: '02',
                  icon: Zap,
                  title: 'One-tap overlay',
                  desc: 'A quick card pops up over whatever app you are using. Tap once to log the amount and merchant.',
                },
                {
                  num: '03',
                  icon: FileText,
                  title: 'Track, split, or claim',
                  desc: 'Keep it in your daily ledger, split it with friends, or export it later in a PDF reimbursement claim.',
                },
              ].map((step, idx) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.num}
                    className="card"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE }}
                  >
                    <div className="step-header">
                      <span className="step-num mono">{step.num}</span>
                      <Icon size={18} strokeWidth={1.6} className="step-icon" />
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <ModulesSection />

        <MobileScreensShowcase />

        <section className="section" id="privacy">
          <div className="container">
            <motion.div
              className="section-head"
              style={{ display: 'flex', alignItems: 'center', gap: 18 }}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <BuxMascot size={58} mood="peek" />
              <div>
                <span className="section-eyebrow">03 · Architecture</span>
                <h2>Privacy in plain words</h2>
                <p>Your financial records live on your phone. Nothing is sent to our servers because we do not run any.</p>
              </div>
            </motion.div>

            <div className="two-col">
              <motion.div
                className="card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <div className="feature-card-head">
                  <div className="feature-card-icon">
                    <ShieldCheck size={17} strokeWidth={1.6} />
                  </div>
                  <h3>On-device by default</h3>
                </div>
                <p>
                  Expenses, receipt photos, splits, and trip logs are stored locally on your device. Bank alerts and
                  receipt text are parsed on your phone.
                </p>
              </motion.div>

              <motion.div
                className="card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.08, ease: EASE }}
              >
                <div className="feature-card-head">
                  <div className="feature-card-icon">
                    <Lock size={17} strokeWidth={1.6} />
                  </div>
                  <h3>Optional cloud &amp; third-party features</h3>
                </div>
                <p>
                  Google Drive backup, movie lookups (OMDb), and Spotify playback only connect when you turn them on.{' '}
                  <a href="./privacy.html" style={{ color: 'var(--accent)', fontWeight: 600 }}>
                    Read the full privacy policy
                  </a>
                  .
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="section section-alt" id="install">
          <div className="container">
            <motion.div
              className="section-head"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <span className="section-eyebrow">04 · Setup</span>
              <h2>Install the Android APK</h2>
              <p>Buxman is distributed as a direct Android APK while in active release.</p>
            </motion.div>

            <div className="two-col">
              <div className="card">
                <div className="feature-card-head">
                  <div className="feature-card-icon">
                    <Smartphone size={17} strokeWidth={1.6} />
                  </div>
                  <h3>4-step install</h3>
                </div>
                <ol className="steps-list">
                  <li>
                    <strong>Temporarily pause Play Protect:</strong> In the Play Store, open Play Protect settings and
                    turn it off—local APK builds with notification access trigger a warning.
                  </li>
                  <li>
                    <strong>Download the APK</strong> using the button above or below.
                  </li>
                  <li>
                    <strong>Allow install from browser</strong> when Android prompts you, then open Buxman.
                  </li>
                  <li>
                    <strong>Turn Play Protect back on</strong> right after installation is complete.
                  </li>
                </ol>
              </div>

              <div className="card">
                <div className="feature-card-head">
                  <div className="feature-card-icon">
                    <Fingerprint size={17} strokeWidth={1.6} />
                  </div>
                  <h3>Permissions explained</h3>
                </div>
                <ol className="steps-list">
                  <li>
                    <strong>Notifications &amp; SMS:</strong> Optional, to detect bank spend alerts automatically.
                  </li>
                  <li>
                    <strong>Camera &amp; Photos:</strong> To snap and attach receipt images.
                  </li>
                  <li>
                    <strong>Biometrics:</strong> Optional, to lock the app with your fingerprint or face.
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="faq">
          <div className="container">
            <div className="section-head">
              <span className="section-eyebrow">05 · Questions</span>
              <h2>Honest FAQ</h2>
            </div>
            <FaqList />
          </div>
        </section>

        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <motion.div
              className="cta-box"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                <BuxMascot size={62} mood="celebrate" />
                <div>
                  <h2 style={{ fontSize: 24, marginBottom: 6 }}>Ready to log expenses in one tap?</h2>
                  <p style={{ color: 'var(--text-secondary)' }}>
                    Download Buxman for Android and let bank alerts log themselves.
                  </p>
                </div>
              </div>
              <a href="https://github.com/Athish2503/buxman/releases/tag/1.1.0" className="btn btn-primary">
                <Download size={16} />
                <span>Download for Android</span>
              </a>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>Buxman · MIT License · Built by Athish</div>
          <div className="footer-links">
            <a href="./privacy.html">Privacy</a>
            <a href="./terms.html">Terms</a>
            <a href="https://github.com/Athish2503/pixel-reimburse" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href="mailto:hathish113@gmail.com">hathish113@gmail.com</a>
          </div>
        </div>
      </footer>
    </MotionConfig>
  );
}

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(<LandingApp />);
}
