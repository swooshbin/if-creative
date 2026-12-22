/* ==========================================================================
   IF Creative — Exact Reference Hero + Portal Push-In + 4-Column Salon Wall
   ========================================================================== */
(() => {
  'use strict';

  // Hero DOM
  const heroView = document.getElementById('heroView');
  const frescoMotionBg = document.getElementById('frescoMotionBg');
  const frescoMotesCanvas = document.getElementById('frescoMotesCanvas');
  const stageCard = document.getElementById('stageCard');
  const heroStage = document.getElementById('heroStage');
  const watermarkCanvas = document.getElementById('watermarkCanvas');
  const fxCanvas = document.getElementById('fxCanvas');
  const handLeftEl = document.getElementById('handLeft');
  const handRightEl = document.getElementById('handRight');
  const anchorLeftEl = document.getElementById('anchorLeft');
  const anchorRightEl = document.getElementById('anchorRight');
  const btnStart = document.getElementById('btnStart');
  const orbEls = [
    document.getElementById('orb0'),
    document.getElementById('orb1'),
    document.getElementById('orb2'),
    document.getElementById('orb3')
  ];

  // Portal & Gallery DOM
  const portalVeil = document.getElementById('portalVeil');
  const galleryView = document.getElementById('galleryView');
  const galleryScroll = document.getElementById('galleryScroll');
  const velvetLeftEl = document.getElementById('velvetLeft');
  const velvetRightEl = document.getElementById('velvetRight');
  const salonWall = document.getElementById('salonWall');
  const btnBackHero = document.getElementById('btnBackHero');

  // Lightbox DOM
  const lightbox = document.getElementById('lightbox');
  const lbFrameBox = document.getElementById('lbFrameBox');
  const lbArtAperture = document.getElementById('lbArtAperture');
  const lbImage = document.getElementById('lbImage');
  const lbFrameOverlay = document.getElementById('lbFrameOverlay');
  const lbBrand = document.getElementById('lbBrand');
  const lbTitle = document.getElementById('lbTitle');
  const lbDesc = document.getElementById('lbDesc');
  const lbTags = document.getElementById('lbTags');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');

  const ORB_SPECS = [
    { id: 0, arcX: 0.398, arcY: 0.256, sizeRatio: 0.054, minPx: 42, maxPx: 80,  phase: 0.0, amp: 4.5 },
    { id: 1, arcX: 0.464, arcY: 0.178, sizeRatio: 0.069, minPx: 52, maxPx: 102, phase: 1.5, amp: 5.2 },
    { id: 2, arcX: 0.556, arcY: 0.172, sizeRatio: 0.089, minPx: 68, maxPx: 132, phase: 2.8, amp: 5.8 },
    { id: 3, arcX: 0.622, arcY: 0.256, sizeRatio: 0.063, minPx: 48, maxPx: 94,  phase: 4.2, amp: 4.5 }
  ];

  // =========================================================================
  // 11 DISTINCT REAL CARVED BAROQUE / ROCOCO / ANTIQUE MUSEUM FRAMES
  // =========================================================================
  const FRAMES = {
    antGoldLand:    { src: './assets/frames/frame-ant-1.png',          w: 355, h: 266, l: 11.2, r: 11.2, t: 14.6, b: 14.6 },
    antBrassTall:   { src: './assets/frames/frame-ant-2.png',          w: 386, h: 524, l: 11.6, r: 11.6, t: 8.1,  b: 8.9  },
    antBronzeSq:    { src: './assets/frames/frame-ant-3.png',          w: 358, h: 352, l: 14.2, r: 14.8, t: 14.4, b: 14.4 },
    antMiniJewel:   { src: './assets/frames/frame-ant-4.png',          w: 224, h: 160, l: 10.4, r: 10.4, t: 13.4, b: 14.6 },
    antRosetteSq:   { src: './assets/frames/frame-ant-5.png',          w: 246, h: 224, l: 19.0, r: 19.0, t: 21.8, b: 18.4 },
    antFiligree:    { src: './assets/frames/frame-ant-6.png',          w: 386, h: 506, l: 19.3, r: 19.3, t: 15.0, b: 14.6 },
    antScrollWide:  { src: './assets/frames/frame-ant-7.png',          w: 556, h: 480, l: 13.0, r: 13.0, t: 16.3, b: 16.7 },
    rococoWhite:    { src: './assets/frames/frame-rococo-white.png',   w: 640, h: 741, l: 18.5, r: 18.8, t: 15.2, b: 16.0 },
    rococoGold:     { src: './assets/frames/frame-rococo-gold.png',    w: 640, h: 741, l: 18.5, r: 18.8, t: 15.2, b: 16.0 },
    rococoObsidian: { src: './assets/frames/frame-rococo-obsidian.png',w: 640, h: 741, l: 18.5, r: 18.8, t: 15.2, b: 16.0 },
    rococoBronze:   { src: './assets/frames/frame-rococo-bronze.png',  w: 640, h: 741, l: 18.5, r: 18.8, t: 15.2, b: 16.0 }
  };

  // =========================================================================
  // 13 BRAND EXHIBITS SPREAD ACROSS FULL-WIDTH 4-COLUMN SALON WALL
  // Outer columns (Col 0 & Col 3) tuck organically beneath the upper velvet curve!
  // Balanced heights across all 4 columns; ZERO clipped frames!
  // =========================================================================
  const EXHIBITS = [
    // --- COL 0 (Outer Left — hugs left velvet curtain!) ---
    {
      id: 0, col: 0, order: 2, frameKey: 'antGoldLand', sizeClass: '',
      brand: '奥迪 Audi', title: 'Monolith of Light', year: '2026',
      cover: './assets/gallery/cover-audi.jpg',
      tags: ['Automotive Visual', 'AIGC Concept', 'Light Architecture'],
      desc: '粗野主义光影建筑与拉丝钛金属流线雕塑对话，在镜面黑曜水池之上呈现未来德系工业美学。'
    },
    {
      id: 1, col: 0, order: 4, frameKey: 'antFiligree', sizeClass: '',
      brand: '一汽红旗', title: 'Crimson Ascension', year: '2026',
      cover: './assets/gallery/cover-hongqi.jpg',
      tags: ['Brand Sculpture', 'Oriental Modernism', 'Spatial Key Visual'],
      desc: '以东方朱漆与香槟金锻造的垂直雕塑视觉，将红旗经典中轴意象凝练为当代美术馆级的空间语言。'
    },
    {
      id: 2, col: 0, order: 7, frameKey: 'rococoWhite', sizeClass: 'is-compact',
      brand: '微信派', title: 'Luminous Dialogue', year: '2026',
      cover: './assets/gallery/cover-wechat.jpg',
      tags: ['Editorial Photography', 'Glass Craft', 'Brand Story'],
      desc: '两枚吹制玉青与乳白玻璃球体在午后斜阳中投射交织的焦散光斑，以诗意材质隐喻人与人的温和连接。'
    },

    // --- COL 1 (Inner Left — rises right to top!) ---
    {
      id: 3, col: 1, order: 0, frameKey: 'antBrassTall', sizeClass: '',
      brand: 'ima.copilot', title: 'Atrium of Light', year: '2026',
      cover: './assets/gallery/cover-ima.jpg',
      tags: ['AI Spatial Visual', 'Knowledge Architecture', 'AIGC'],
      desc: '悬浮于纯白中庭的透明玻璃知识切片与微光星图，将个人知识库的思考脉络具象为静谧建筑装置。'
    },
    {
      id: 4, col: 1, order: 3, frameKey: 'antBronzeSq', sizeClass: 'is-compact',
      brand: 'OPPO', title: 'Optics in Silence', year: '2026',
      cover: './assets/gallery/cover-oppo.jpg',
      tags: ['Optical Craft', 'Minimalist Print', 'Hardware Aesthetic'],
      desc: '精密光学镜环与温和翡翠色散光晕，致敬极简工业设计在光影折射中的克制之美。'
    },
    {
      id: 5, col: 1, order: 6, frameKey: 'rococoObsidian', sizeClass: '',
      brand: 'CapCut', title: 'Kinetic Cut · Vol. IV', year: '2026',
      cover: './assets/gallery/cover-capcut.jpg',
      tags: ['Motion Identity', '3D Art Direction', 'Global Campaign'],
      desc: '围绕剪辑节奏与立体黑曜石符号重构的 CapCut 视觉实验，探索动态影像在极简画廊中的静止张力。'
    },

    // --- COL 2 (Inner Right — rises right to top!) ---
    {
      id: 6, col: 2, order: 1, frameKey: 'rococoGold', sizeClass: '',
      brand: '追觅科技', title: 'Aero Vortex', year: '2026',
      cover: './assets/gallery/cover-dreame.jpg',
      tags: ['Industrial Art', 'CGI Simulation', 'High-Speed Aesthetics'],
      desc: '以高速数字马达涡轮为灵感打造的悬浮镜面钛合金流体雕塑，让不可见的气流轨迹化作精密艺术品。'
    },
    {
      id: 7, col: 2, order: 3, frameKey: 'antMiniJewel', sizeClass: 'is-jewel',
      brand: '字节跳动', title: 'Prism Rhythm', year: '2026',
      cover: './assets/gallery/cover-bytedance.jpg',
      tags: ['Architectural Prism', 'Brand System', 'Spectral Light'],
      desc: '四根斜切二向色玻璃棱柱在日光中庭依次跃升，将品牌律动基因转化为通透的光谱空间装置。'
    },
    {
      id: 8, col: 2, order: 5, frameKey: 'antScrollWide', sizeClass: '',
      brand: '美团青山计划', title: 'Glass Terraces', year: '2026',
      cover: './assets/gallery/cover-meituan.jpg',
      tags: ['Eco Installation', 'Spatial Art', 'Sustainability'],
      desc: '层叠翡翠玻璃筑起微雾青山，在自然天光与石灰岩静水之间演绎环保与未来生态的东方诗学。'
    },
    {
      id: 9, col: 2, order: 8, frameKey: 'antRosetteSq', sizeClass: 'is-jewel',
      brand: '豆包', title: 'Playful Intelligence', year: '2026',
      cover: './assets/gallery/cover-doubao.jpg',
      tags: ['Character Craft', 'Soft 3D', 'AIGC Campaign'],
      desc: '柔和日光拱门与蔚蓝通透光晕相映，让亲和灵动的 AI 角色符号呈现出当代艺术藏品般的质感。'
    },

    // --- COL 3 (Outer Right — hugs right velvet curtain!) ---
    {
      id: 10, col: 3, order: 2, frameKey: 'antGoldLand', sizeClass: '',
      brand: '美的集团', title: 'Porcelain Breeze', year: '2026',
      cover: './assets/gallery/cover-midea.jpg',
      tags: ['Spatial Climate', 'Sculptural Ribbon', 'Home Aesthetics'],
      desc: '流动的哑光白瓷飘带横贯日光美术馆，以雕塑化的柔和曲率诠释空气、温度与家的静谧律动。'
    },
    {
      id: 11, col: 3, order: 5, frameKey: 'rococoBronze', sizeClass: '',
      brand: 'NIKE', title: 'Form of Velocity', year: '2026',
      cover: './assets/gallery/cover-nike.jpg',
      tags: ['Kinetic Poster', 'Sports Innovation', 'Visual System'],
      desc: '暗红建筑光晕与银丝速度弧线共同托起立体黑曜石 Swoosh，在静态画框内封存爆发前的速度势能。'
    },
    {
      id: 12, col: 3, order: 7, frameKey: 'rococoWhite', sizeClass: 'is-compact',
      brand: '腾讯元宝', title: 'Harmony · AI', year: '2026',
      cover: './assets/gallery/cover-yuanbao.jpg',
      tags: ['AI Brand Visual', 'Eastern Futurism', '3D Emblem'],
      desc: '在深邃青玉光晕与极简几何圆弧之中，重新演绎东方太极平衡与 AI 智能伙伴的温度。'
    }
  ];

  // =========================================================================
  // Subtle Web Audio API Harmonic Chime
  // =========================================================================
  let audioCtx = null;
  function getAudio() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function playTone(freq, duration = 0.22, gainPeak = 0.034, type = 'sine', delay = 0) {
    try {
      const ctx = getAudio();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.012, now + duration);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (_) {}
  }

  function playAirDropStartSound() { playTone(587.33, 0.24, 0.032, 'sine', 0); playTone(880, 0.30, 0.028, 'sine', 0.07); }
  function playOrbPopSound(i) { playTone([659.25, 783.99, 987.77, 1174.66][i % 4], 0.20, 0.028, 'sine', 0); }
  function playOrbReceiveSound(i) { playTone([880, 1046.5, 1174.66, 1318.51][i % 4], 0.24, 0.034, 'triangle', 0); }
  function playPortalChord() {
    playTone(392.0, 0.52, 0.024, 'sine', 0);
    playTone(587.33, 0.62, 0.022, 'sine', 0.12);
    playTone(783.99, 0.78, 0.020, 'sine', 0.26);
  }

  // =========================================================================
  // Dynamic Outer Renaissance Fresco Motes & Watermark
  // =========================================================================
  const frescoMotes = Array.from({ length: 48 }, (_, i) => ({
    x: (i * 0.073 + 0.11) % 1,
    y: (i * 0.137 + 0.05) % 1,
    vx: ((i % 7) - 3) * 0.000045 + 0.00003,
    vy: -0.00004 - (i % 5) * 0.000018,
    r: 1.0 + (i % 4) * 0.65,
    phase: i * 1.13
  }));

  function renderFrescoMotes(now) {
    const w = window.innerWidth, h = window.innerHeight;
    if (frescoMotesCanvas.width !== w || frescoMotesCanvas.height !== h) {
      frescoMotesCanvas.width = w; frescoMotesCanvas.height = h;
    }
    const ctx = frescoMotesCanvas.getContext('2d');
    ctx.clearRect(0, 0, w, h);
    for (const m of frescoMotes) {
      m.x = (m.x + m.vx + 1) % 1;
      m.y = (m.y + m.vy + 1) % 1;
      const pulse = 0.45 + 0.55 * Math.sin(now * 0.002 + m.phase);
      const px = m.x * w, py = m.y * h;
      const grad = ctx.createRadialGradient(px, py, 0, px, py, m.r * 3.2);
      grad.addColorStop(0, `rgba(255, 224, 152, ${(0.82 * pulse).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(255, 210, 120, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(px, py, m.r * 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const WATERMARK_TOKENS = [
    '0x9F2A18D4', '0xA01B44C9', '0x77E0F21B', '0x4C8190E2', '0xD2A05F11',
    'CREATIVE_NODE', 'VISUAL_PIPE', 'AIGC_RENDER', 'AIRDROP_SYNC', 'TX_0.0024',
    '0.0018', '0.0241', '1.4092', '98.42', '4096x2160', 'FRAME_60', 'SEED_8821',
    'LATENCY_4MS', 'MESH_04', 'SHADER_V2', 'VECTOR_ARC', 'DIFFUSION_OK',
    '0x18C4E9', '0x5B02FA', '0xE3190C', '0x04A9B8', 'IF_CORE_01', 'STUDIO_NET'
  ];

  function renderWatermark() {
    const rect = stageCard.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    watermarkCanvas.width = Math.max(1, Math.floor(rect.width * dpr));
    watermarkCanvas.height = Math.max(1, Math.floor(rect.height * dpr));
    const ctx = watermarkCanvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, rect.width, rect.height);

    let seed = 42197;
    const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

    ctx.font = '500 8.5px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
    ctx.textBaseline = 'middle';
    const cx = rect.width * 0.5, cy = rect.height * 0.46;

    for (let y = 24; y < rect.height - 82; y += 22) {
      for (let x = 22; x < rect.width - 54; x += 92) {
        if (rand() < 0.42) continue;
        const dx = (x - cx) / (rect.width * 0.42);
        const dy = (y - cy) / (rect.height * 0.42);
        const dist = Math.sqrt(dx * dx + dy * dy);
        const alpha = Math.max(0.014, Math.min(0.062, 0.018 + dist * 0.032)) * (0.6 + rand() * 0.7);
        const token = WATERMARK_TOKENS[Math.floor(rand() * WATERMARK_TOKENS.length)];
        ctx.fillStyle = `rgba(28, 28, 32, ${alpha.toFixed(4)})`;
        ctx.fillText(token, x + (rand() - 0.5) * 28, y + (rand() - 0.5) * 8);
      }
    }
  }

  // =========================================================================
  // Core AirDrop & Living HD Hands State Machine
  // =========================================================================
  const state = {
    view: 'hero',
    mode: 'intro',
    holder: 'left',
    direction: 'L2R',
    isInteractiveAudio: false,

    leftX: 0, leftTargetX: 0, leftScaleX: 1, leftTargetScaleX: 1, leftRot: 0, leftTargetRot: 0, leftRecoilX: 0,
    rightX: 0, rightTargetX: 0, rightScaleX: 1, rightTargetScaleX: 1, rightRot: 0, rightTargetRot: 0, rightRecoilX: 0,

    mouseNX: 0, mouseNY: 0,
    dragSide: null, dragStartX: 0, dragTriggered: false,

    orbTasks: [], waves: [], particles: [],
    beamAlpha: 0, beamTargetAlpha: 0
  };

  const orbState = ORB_SPECS.map(() => ({ x: 0, y: 0, size: 80, scale: 0, opacity: 0, rot: 0, zIndex: 18 }));

  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
  function easeInOutCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function easeOutBack(t) { const c1 = 1.65, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); }
  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }

  function getAnchorPoint(side) {
    const stageRect = heroStage.getBoundingClientRect();
    const el = side === 'left' ? anchorLeftEl : anchorRightEl;
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width * 0.5 - stageRect.left, y: r.top + r.height * 0.5 - stageRect.top };
  }

  function getOrbArcSlot(i) {
    const rect = heroStage.getBoundingClientRect();
    const cardRect = stageCard.getBoundingClientRect();
    const spec = ORB_SPECS[i];
    const size = clamp(cardRect.width * spec.sizeRatio, spec.minPx, spec.maxPx);
    return { x: rect.width * spec.arcX, y: rect.height * spec.arcY, size };
  }

  function updateSenderCue() {
    const canCueLeft = state.mode !== 'dropping' && (state.mode === 'arc' || state.holder === 'left');
    const canCueRight = state.mode !== 'dropping' && state.holder === 'right';
    handLeftEl.classList.toggle('is-ready-sender', canCueLeft);
    handRightEl.classList.toggle('is-ready-sender', canCueRight);
  }

  function spawnWave(x, y, color = 'rgba(30, 41, 59, 0.28)', maxR = 122, duration = 840) {
    state.waves.push({ x, y, color, maxR, start: performance.now(), duration });
  }

  function spawnParticles(x, y, count = 11, dirX = 1, tint = 'silver') {
    for (let i = 0; i < count; i++) {
      const angle = (Math.random() - 0.5) * Math.PI * 1.4 + (dirX >= 0 ? -0.35 : Math.PI + 0.35);
      const speed = 1.0 + Math.random() * 2.5;
      state.particles.push({
        x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - Math.random() * 0.8,
        r: 1.4 + Math.random() * 2.3, alpha: 0.65 + Math.random() * 0.25, life: 0, maxLife: 420 + Math.random() * 420, tint
      });
    }
  }

  function runIntroReveal() {
    state.mode = 'intro';
    state.holder = 'left';
    const now = performance.now();
    const startPt = getAnchorPoint('left');

    state.leftTargetX = 8; state.leftTargetScaleX = 1.02; state.leftTargetRot = -1.0;
    handLeftEl.classList.add('is-sending');
    spawnWave(startPt.x, startPt.y, 'rgba(30, 41, 59, 0.24)', 94, 860);

    state.orbTasks = ORB_SPECS.map((_, i) => {
      const slot = getOrbArcSlot(i);
      return {
        orbIdx: i, kind: 'intro', startTime: now + 240 + i * 240, duration: 780,
        fromX: startPt.x, fromY: startPt.y,
        ctrlX: lerp(startPt.x, slot.x, 0.45), ctrlY: Math.min(startPt.y, slot.y) - 46,
        popped: false, done: false
      };
    });

    setTimeout(() => {
      if (state.mode === 'intro') {
        state.leftTargetX = 0; state.leftTargetScaleX = 1; state.leftTargetRot = 0;
        handLeftEl.classList.remove('is-sending');
      }
    }, 1480);
  }

  function startAirDrop(fromSide, userInitiated = true) {
    if (state.view !== 'hero' || state.mode === 'dropping') return;
    if (userInitiated) state.isInteractiveAudio = true;

    const toSide = fromSide === 'left' ? 'right' : 'left';
    state.direction = fromSide === 'left' ? 'L2R' : 'R2L';
    state.mode = 'dropping';

    const stageW = heroStage.getBoundingClientRect().width;
    const approachPx = clamp(stageW * 0.015, 12, 22);
    state.leftTargetX = approachPx; state.leftTargetScaleX = 1.055; state.leftTargetRot = -2.2;
    state.rightTargetX = -approachPx; state.rightTargetScaleX = 1.055; state.rightTargetRot = 2.2;

    const senderEl = fromSide === 'left' ? handLeftEl : handRightEl;
    const receiverEl = toSide === 'left' ? handLeftEl : handRightEl;
    senderEl.classList.add('is-sending');
    receiverEl.classList.remove('is-sending');
    receiverEl.classList.add('is-receiving');
    state.beamTargetAlpha = 1;
    updateSenderCue();

    if (state.isInteractiveAudio) playAirDropStartSound();

    const p0 = getAnchorPoint(fromSide);
    spawnWave(p0.x, p0.y, 'rgba(30, 64, 175, 0.34)', 128, 900);
    setTimeout(() => {
      if (state.view !== 'hero') return;
      const p1 = getAnchorPoint(fromSide);
      spawnWave(p1.x, p1.y, 'rgba(56, 189, 248, 0.28)', 152, 920);
    }, 180);

    orbState.forEach((o) => { o.scale = 0; o.opacity = 0; });

    const order = fromSide === 'left' ? [0, 1, 2, 3] : [3, 2, 1, 0];
    const now = performance.now();
    state.orbTasks = order.map((orbIdx, seqIndex) => ({
      orbIdx, seqIndex, kind: 'drop', fromSide, toSide,
      startTime: now + 300 + seqIndex * 460, duration: 1260,
      popped: false, landed: false, done: false
    }));
  }

  function bindHandInteraction(handEl, side) {
    let pointerId = null, moved = false;

    handEl.addEventListener('pointerdown', (e) => {
      if (state.view !== 'hero' || state.mode === 'dropping') return;
      pointerId = e.pointerId; moved = false;
      state.dragSide = side; state.dragStartX = e.clientX; state.dragTriggered = false;
      handEl.classList.add('is-dragging');
      handEl.setPointerCapture(pointerId);
    });

    handEl.addEventListener('pointermove', (e) => {
      if (pointerId !== e.pointerId || state.dragSide !== side) return;
      const rawDx = e.clientX - state.dragStartX;
      if (Math.abs(rawDx) > 6) moved = true;

      const rawInward = side === 'left' ? clamp(rawDx, -10, 88) : clamp(rawDx, -88, 10);
      const frac = clamp(Math.abs(rawInward) / 88, 0, 1);
      const shiftPx = (side === 'left' ? 1 : -1) * Math.min(Math.abs(rawInward) * 0.24, 20);

      if (side === 'left') {
        state.leftTargetX = rawInward >= 0 ? shiftPx : rawInward * 0.3;
        state.leftTargetScaleX = rawInward >= 0 ? 1 + frac * 0.068 : 1;
        state.leftTargetRot = rawInward >= 0 ? -frac * 2.6 : 0;
      } else {
        state.rightTargetX = rawInward <= 0 ? shiftPx : rawInward * 0.3;
        state.rightTargetScaleX = rawInward <= 0 ? 1 + frac * 0.068 : 1;
        state.rightTargetRot = rawInward <= 0 ? frac * 2.6 : 0;
      }

      const proximity = Math.abs(rawInward) / 54;
      handEl.classList.toggle('is-near', proximity > 0.45);
      const otherEl = side === 'left' ? handRightEl : handLeftEl;
      otherEl.classList.toggle('is-near', proximity > 0.65);

      if (proximity >= 1.0 && !state.dragTriggered) {
        state.dragTriggered = true;
        handEl.classList.remove('is-dragging', 'is-near');
        otherEl.classList.remove('is-near');
        try { handEl.releasePointerCapture(pointerId); } catch (_) {}
        pointerId = null; state.dragSide = null;
        startAirDrop(side, true);
      }
    });

    const endDrag = (e) => {
      if (pointerId !== e.pointerId) return;
      try { handEl.releasePointerCapture(pointerId); } catch (_) {}
      pointerId = null;
      handEl.classList.remove('is-dragging', 'is-near');
      handLeftEl.classList.remove('is-near');
      handRightEl.classList.remove('is-near');

      if (!state.dragTriggered) {
        if (!moved) startAirDrop(side, true);
        else {
          state.leftTargetX = 0; state.leftTargetScaleX = 1; state.leftTargetRot = 0;
          state.rightTargetX = 0; state.rightTargetScaleX = 1; state.rightTargetRot = 0;
        }
      }
      state.dragSide = null;
    };

    handEl.addEventListener('pointerup', endDrag);
    handEl.addEventListener('pointercancel', endDrag);
    handEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); startAirDrop(side, true); }
    });
  }

  bindHandInteraction(handLeftEl, 'left');
  bindHandInteraction(handRightEl, 'right');

  orbEls.forEach((el, idx) => {
    el.addEventListener('click', () => {
      if (state.view === 'hero' && state.mode === 'arc') {
        const pt = orbState[idx];
        spawnWave(pt.x, pt.y, 'rgba(30, 41, 59, 0.28)', 72, 600);
        state.isInteractiveAudio = true;
        playOrbPopSound(idx);
        startAirDrop(state.holder, true);
      }
    });
  });

  window.addEventListener('pointermove', (e) => {
    state.mouseNX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
    state.mouseNY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
  });

  // =========================================================================
  // SEAMLESS ARCHITECTURAL PORTAL PUSH-IN -> REAL VELVET OPERA CURTAINS UNVEIL
  // Zero clunky fake striped transition curtain! Pure gallery luxury!
  // =========================================================================
  function enterGallery() {
    if (state.view !== 'hero') return;
    state.view = 'transitioning';
    state.isInteractiveAudio = true;
    playPortalChord();

    // 1. Part Renaissance hands gracefully outward & smoothly expand white card to 100vw x 100vh pure white!
    state.leftTargetX = -260; state.leftTargetRot = 4;
    state.rightTargetX = 260; state.rightTargetRot = -4;
    heroView.classList.add('is-portal-open');

    // 2. Soft luminous architectural portal sheen + crisp quiet wordmark breath
    setTimeout(() => {
      portalVeil.classList.add('is-active');
      requestAnimationFrame(() => portalVeil.classList.add('show-wordmark'));
    }, 260);

    // 3. Reveal pure-white 4-column Salon Wall & unfurl REAL tied-back dark-crimson velvet curtains!
    setTimeout(() => {
      heroView.classList.add('is-hidden');
      heroView.classList.remove('is-portal-open');
      galleryView.classList.add('is-open');
      galleryView.setAttribute('aria-hidden', 'false');
      galleryScroll.scrollTop = 0;
      staggerRevealSalonPieces();

      portalVeil.classList.remove('show-wordmark');
      setTimeout(() => portalVeil.classList.remove('is-active'), 180);
    }, 740);

    setTimeout(() => {
      state.view = 'gallery';
    }, 1360);
  }

  function returnToHero() {
    if (state.view !== 'gallery') return;
    state.view = 'transitioning';
    closeLightbox();
    playPortalChord();

    portalVeil.classList.add('is-active');

    setTimeout(() => {
      galleryView.classList.remove('is-open');
      galleryView.setAttribute('aria-hidden', 'true');
      document.querySelectorAll('.salon-piece').forEach((el) => el.classList.remove('is-revealed'));

      // Reset hands & contract white portal back into exact 82.6% x 75.6% Hero card
      state.leftX = -140; state.leftTargetX = 0; state.leftTargetScaleX = 1; state.leftTargetRot = 0;
      state.rightX = 140; state.rightTargetX = 0; state.rightTargetScaleX = 1; state.rightTargetRot = 0;
      heroView.classList.add('is-portal-open');
      heroView.classList.remove('is-hidden');

      requestAnimationFrame(() => {
        portalVeil.classList.remove('is-active');
        heroView.classList.remove('is-portal-open');
      });
    }, 340);

    setTimeout(() => {
      resizeHeroCanvases();
      state.view = 'hero';
      runIntroReveal();
    }, 960);
  }

  btnStart.addEventListener('click', enterGallery);
  btnBackHero.addEventListener('click', returnToHero);

  // =========================================================================
  // BUILD FULL-WIDTH 4-COLUMN INTERLOCKING BAROQUE SALON WALL
  // =========================================================================
  function buildSalonWall() {
    salonWall.innerHTML = '';
    const cols = [0, 1, 2, 3].map((ci) => {
      const c = document.createElement('div');
      c.className = (ci === 0 || ci === 3) ? 'salon-col salon-col-outer' : 'salon-col';
      salonWall.appendChild(c);
      return c;
    });

    EXHIBITS.forEach((item) => {
      const f = FRAMES[item.frameKey];
      const fig = document.createElement('figure');
      fig.className = `salon-piece ${item.sizeClass || ''}`.trim();
      fig.dataset.order = String(item.order);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ornate-frame-btn';
      btn.style.aspectRatio = `${f.w} / ${f.h}`;
      btn.setAttribute('aria-label', `${item.brand} — ${item.title}`);

      btn.innerHTML = `
        <div class="art-aperture" style="left:${f.l}%;right:${f.r}%;top:${f.t}%;bottom:${f.b}%;">
          <img src="${item.cover}" alt="${item.brand} — ${item.title}" loading="eager" decoding="async" />
        </div>
        <img class="frame-png" src="${f.src}" alt="" aria-hidden="true" draggable="false" />
        <span class="frame-hover-label">${item.brand} · ${item.title}</span>
      `;

      btn.addEventListener('click', () => openLightbox(item.id));
      fig.appendChild(btn);
      cols[item.col].appendChild(fig);
    });
  }

  function staggerRevealSalonPieces() {
    const pieces = salonWall.querySelectorAll('.salon-piece');
    pieces.forEach((el) => {
      const ord = Number(el.dataset.order || 0);
      setTimeout(() => el.classList.add('is-revealed'), 140 + ord * 65);
    });
  }

  // Lightbox showing the real carved frame
  let activeLightboxIdx = 0;

  function populateLightbox(idx) {
    activeLightboxIdx = (idx + EXHIBITS.length) % EXHIBITS.length;
    const item = EXHIBITS[activeLightboxIdx];
    const f = FRAMES[item.frameKey];
    const ratio = f.w / f.h;

    const maxH = Math.min(window.innerHeight * 0.74, 620);
    const maxW = Math.min(window.innerWidth * 0.48, 540);
    let boxW = maxW, boxH = boxW / ratio;
    if (boxH > maxH) { boxH = maxH; boxW = boxH * ratio; }

    lbFrameBox.style.width = `${Math.round(boxW)}px`;
    lbFrameBox.style.height = `${Math.round(boxH)}px`;
    lbArtAperture.style.left = `${f.l}%`;
    lbArtAperture.style.right = `${f.r}%`;
    lbArtAperture.style.top = `${f.t}%`;
    lbArtAperture.style.bottom = `${f.b}%`;
    lbFrameOverlay.src = f.src;

    lbImage.src = item.cover;
    lbImage.alt = `${item.brand} — ${item.title}`;
    lbBrand.textContent = `${item.brand} · ${item.year}`;
    lbTitle.textContent = item.title;
    lbDesc.textContent = item.desc;
    lbTags.innerHTML = item.tags.map((t) => `<span class="lb-tag">${t}</span>`).join('');
  }

  function openLightbox(idx) {
    populateLightbox(idx);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
  }

  lbClose.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', () => populateLightbox(activeLightboxIdx - 1));
  lbNext.addEventListener('click', () => populateLightbox(activeLightboxIdx + 1));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  window.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('is-open')) {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') populateLightbox(activeLightboxIdx - 1);
      else if (e.key === 'ArrowRight') populateLightbox(activeLightboxIdx + 1);
    } else if (e.key === 'Escape' && state.view === 'gallery') {
      returnToHero();
    }
  });

  // =========================================================================
  // FX CANVAS & MAIN 60FPS ANIMATION LOOP
  // =========================================================================
  function resizeHeroCanvases() {
    renderWatermark();
    const r = heroStage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    fxCanvas.width = Math.max(1, Math.floor(r.width * dpr));
    fxCanvas.height = Math.max(1, Math.floor(r.height * dpr));
  }

  function renderFx(now) {
    const r = heroStage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const ctx = fxCanvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, r.width, r.height);

    state.beamAlpha = lerp(state.beamAlpha, state.beamTargetAlpha, 0.08);
    if (state.beamAlpha > 0.01) {
      const pL = getAnchorPoint('left'), pR = getAnchorPoint('right');
      const midX = (pL.x + pR.x) * 0.5;
      const midY = Math.min(pL.y, pR.y) - r.height * 0.18;
      const grad = ctx.createLinearGradient(pL.x, pL.y, pR.x, pR.y);
      grad.addColorStop(0, `rgba(20, 24, 34, ${(0.04 * state.beamAlpha).toFixed(3)})`);
      grad.addColorStop(0.5, `rgba(72, 130, 198, ${(0.24 * state.beamAlpha).toFixed(3)})`);
      grad.addColorStop(1, `rgba(20, 24, 34, ${(0.04 * state.beamAlpha).toFixed(3)})`);
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(pL.x, pL.y);
      ctx.quadraticCurveTo(midX, midY, pR.x, pR.y);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 8]);
      ctx.lineDashOffset = (state.direction === 'L2R' ? -1 : 1) * (now * 0.042);
      ctx.stroke();
      ctx.restore();
    }

    for (let i = state.waves.length - 1; i >= 0; i--) {
      const w = state.waves[i], p = (now - w.start) / w.duration;
      if (p >= 1) { state.waves.splice(i, 1); continue; }
      const radius = 10 + easeOutCubic(p) * w.maxR;
      const alpha = (1 - p) * (1 - p);
      ctx.save();
      ctx.beginPath();
      ctx.arc(w.x, w.y, radius, 0, Math.PI * 2);
      ctx.strokeStyle = w.color;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = Math.max(0.9, 2.6 * (1 - p));
      ctx.stroke();
      ctx.restore();
    }

    for (let i = state.particles.length - 1; i >= 0; i--) {
      const pt = state.particles[i];
      pt.life += 16.6;
      if (pt.life >= pt.maxLife) { state.particles.splice(i, 1); continue; }
      pt.x += pt.vx; pt.y += pt.vy; pt.vx *= 0.96; pt.vy *= 0.96;
      const a = (1 - pt.life / pt.maxLife) * pt.alpha;
      ctx.save();
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      ctx.fillStyle = pt.tint === 'warm' ? `rgba(165, 138, 108, ${a.toFixed(3)})` : `rgba(82, 128, 185, ${a.toFixed(3)})`;
      ctx.fill();
      ctx.restore();
    }
  }

  function tick(now) {
    if (state.view === 'hero' || state.view === 'transitioning') {
      // 1. Dynamic living Renaissance fresco motion
      const bgPanX = Math.sin(now * 0.0003) * 32 - state.mouseNX * 18;
      const bgPanY = Math.cos(now * 0.00024) * 22 - state.mouseNY * 14;
      const bgScale = 1.09 + Math.sin(now * 0.00038) * 0.036;
      const bgWarmth = 0.96 + Math.sin(now * 0.00052) * 0.08;
      frescoMotionBg.style.transform = `translate3d(${bgPanX.toFixed(2)}px, ${bgPanY.toFixed(2)}px, 0) scale(${bgScale.toFixed(4)})`;
      frescoMotionBg.style.filter = `brightness(${bgWarmth.toFixed(3)}) saturate(1.06)`;
      renderFrescoMotes(now);

      // 2. Living HD Hands organic micro-motion
      const breatheY_L = Math.sin(now * 0.00145) * 4.2 + Math.sin(now * 0.00072) * 1.6;
      const swayX_L    = Math.cos(now * 0.00095) * 2.2;
      const tiltR_L    = Math.sin(now * 0.00115 + 0.6) * 0.8;

      const breatheY_R = Math.sin(now * 0.00138 + 2.1) * 4.0 + Math.cos(now * 0.00068) * 1.6;
      const swayX_R    = Math.cos(now * 0.00092 + 1.8) * 2.2;
      const tiltR_R    = Math.sin(now * 0.00108 + 2.6) * 0.8;

      state.leftRecoilX = lerp(state.leftRecoilX, 0, 0.14);
      state.rightRecoilX = lerp(state.rightRecoilX, 0, 0.14);
      state.leftX = lerp(state.leftX, state.leftTargetX, 0.105);
      state.leftScaleX = lerp(state.leftScaleX, state.leftTargetScaleX, 0.105);
      state.leftRot = lerp(state.leftRot, state.leftTargetRot, 0.105);
      state.rightX = lerp(state.rightX, state.rightTargetX, 0.105);
      state.rightScaleX = lerp(state.rightScaleX, state.rightTargetScaleX, 0.105);
      state.rightRot = lerp(state.rightRot, state.rightTargetRot, 0.105);

      const pX = state.mouseNX * 3.5, pY = state.mouseNY * 2.6;
      handLeftEl.style.transform =
        `translate3d(${(state.leftX + state.leftRecoilX + swayX_L + pX * 0.4).toFixed(2)}px, ${(breatheY_L + pY * 0.4).toFixed(2)}px, 0) scaleX(${state.leftScaleX.toFixed(4)}) rotate(${(state.leftRot + tiltR_L).toFixed(2)}deg)`;
      handRightEl.style.transform =
        `translate3d(${(state.rightX + state.rightRecoilX + swayX_R + pX * 0.4).toFixed(2)}px, ${(breatheY_R + pY * 0.4).toFixed(2)}px, 0) scaleX(${state.rightScaleX.toFixed(4)}) rotate(${(state.rightRot + tiltR_R).toFixed(2)}deg)`;

      // 3. Orbs AirDrop & Floating Physics
      if (state.view === 'transitioning') {
        for (let i = 0; i < orbState.length; i++) {
          orbState[i].y -= 2.4;
          orbState[i].opacity = lerp(orbState[i].opacity, 0, 0.16);
          orbState[i].scale = lerp(orbState[i].scale, 0.72, 0.12);
        }
      } else if (state.mode === 'intro') {
        let allDone = true;
        for (const task of state.orbTasks) {
          const slot = getOrbArcSlot(task.orbIdx), o = orbState[task.orbIdx];
          o.size = slot.size;
          if (now < task.startTime) { allDone = false; o.opacity = 0; o.scale = 0.08; o.x = task.fromX; o.y = task.fromY; continue; }
          if (!task.popped) {
            task.popped = true;
            const pt = getAnchorPoint('left');
            spawnWave(pt.x, pt.y, 'rgba(30, 41, 59, 0.22)', 62, 540);
            spawnParticles(pt.x, pt.y, 7, 1, 'silver');
          }
          const rawT = clamp((now - task.startTime) / task.duration, 0, 1);
          const t = easeOutCubic(rawT), u = 1 - t;
          o.x = u * u * task.fromX + 2 * u * t * task.ctrlX + t * t * slot.x;
          o.y = u * u * task.fromY + 2 * u * t * task.ctrlY + t * t * slot.y;
          o.scale = easeOutBack(clamp(rawT * 1.15, 0, 1));
          o.opacity = clamp(rawT * 3.2, 0, 1);
          o.rot = (1 - t) * -16;
          if (rawT < 1) allDone = false; else task.done = true;
        }
        if (allDone) { state.mode = 'arc'; updateSenderCue(); }
      } else if (state.mode === 'arc') {
        for (let i = 0; i < ORB_SPECS.length; i++) {
          const spec = ORB_SPECS[i], slot = getOrbArcSlot(i), o = orbState[i];
          const floatY = Math.sin(now * 0.0019 + spec.phase) * spec.amp;
          const floatX = Math.cos(now * 0.0013 + spec.phase) * (spec.amp * 0.36);
          const depth = 0.7 + i * 0.26;
          o.size = slot.size;
          o.x = slot.x + floatX + state.mouseNX * 6.5 * depth;
          o.y = slot.y + floatY + state.mouseNY * 4.5 * depth;
          o.scale = lerp(o.scale, 1, 0.14);
          o.opacity = lerp(o.opacity, 1, 0.14);
          o.rot = Math.sin(now * 0.0013 + spec.phase) * 3.0;
        }
      } else if (state.mode === 'dropping') {
        const fromSide = state.direction === 'L2R' ? 'left' : 'right';
        const toSide = fromSide === 'left' ? 'right' : 'left';
        const startPt = getAnchorPoint(fromSide), endPt = getAnchorPoint(toSide);
        const dirSign = fromSide === 'left' ? 1 : -1;
        const stageRect = heroStage.getBoundingClientRect();

        let allFinished = true;
        for (const task of state.orbTasks) {
          const slot = getOrbArcSlot(task.orbIdx), o = orbState[task.orbIdx];
          o.size = slot.size;
          if (now < task.startTime) { allFinished = false; o.opacity = 0; o.scale = 0.08; o.x = startPt.x; o.y = startPt.y; continue; }
          if (!task.popped) {
            task.popped = true;
            if (fromSide === 'left') state.leftRecoilX = -6; else state.rightRecoilX = 6;
            spawnWave(startPt.x, startPt.y, 'rgba(30, 64, 175, 0.34)', 84, 600);
            spawnParticles(startPt.x, startPt.y, 11, dirSign, 'silver');
            if (state.isInteractiveAudio) playOrbPopSound(task.seqIndex);
          }

          const rawT = clamp((now - task.startTime) / task.duration, 0, 1);
          const t = easeInOutCubic(rawT);
          const peakX = slot.x, peakY = slot.y + stageRect.height * 0.012;
          let bx, by;
          if (t <= 0.52) {
            const st = t / 0.52, u = 1 - st;
            const cX = lerp(startPt.x, peakX, 0.4), cY = Math.min(startPt.y, peakY) - stageRect.height * 0.034;
            bx = u * u * startPt.x + 2 * u * st * cX + st * st * peakX;
            by = u * u * startPt.y + 2 * u * st * cY + st * st * peakY;
          } else {
            const st = (t - 0.52) / 0.48, u = 1 - st;
            const cX = lerp(peakX, endPt.x, 0.6), cY = Math.min(endPt.y, peakY) - stageRect.height * 0.034;
            bx = u * u * peakX + 2 * u * st * cX + st * st * endPt.x;
            by = u * u * peakY + 2 * u * st * cY + st * st * endPt.y;
          }
          o.x = bx; o.y = by;
          if (rawT < 0.24) {
            const st = rawT / 0.24;
            o.scale = lerp(0.12, 1.04, easeOutBack(st)); o.opacity = clamp(st * 2.2, 0, 1);
          } else if (rawT > 0.78) {
            const st = (rawT - 0.78) / 0.22;
            o.scale = lerp(1.0, 0.14, easeInOutCubic(st)); o.opacity = clamp(1 - st * 1.15, 0, 1);
          } else {
            o.scale = 1.0 + Math.sin(((rawT - 0.24) / 0.54) * Math.PI) * 0.08; o.opacity = 1;
          }
          o.rot = dirSign * (rawT * 26 - 13);
          o.zIndex = 19 + task.seqIndex;

          if (rawT >= 1 && !task.landed) {
            task.landed = true; task.done = true;
            if (toSide === 'right') state.rightRecoilX = 8; else state.leftRecoilX = -8;
            spawnWave(endPt.x, endPt.y, 'rgba(30, 64, 175, 0.36)', 100, 680);
            spawnParticles(endPt.x, endPt.y, 13, -dirSign, 'warm');
            if (state.isInteractiveAudio) playOrbReceiveSound(task.seqIndex);
          }
          if (rawT < 1) allFinished = false;
        }
        if (allFinished) {
          state.mode = 'docked'; state.holder = toSide; state.beamTargetAlpha = 0;
          state.leftTargetX = 0; state.leftTargetScaleX = 1; state.leftTargetRot = 0;
          state.rightTargetX = 0; state.rightTargetScaleX = 1; state.rightTargetRot = 0;
          handLeftEl.classList.remove('is-sending', 'is-receiving');
          handRightEl.classList.remove('is-sending', 'is-receiving');
          const finalEnd = getAnchorPoint(toSide);
          spawnWave(finalEnd.x, finalEnd.y, 'rgba(30, 41, 59, 0.3)', 138, 900);
          updateSenderCue();
        }
      } else if (state.mode === 'docked') {
        const pt = getAnchorPoint(state.holder);
        for (let i = 0; i < ORB_SPECS.length; i++) {
          orbState[i].x = pt.x; orbState[i].y = pt.y; orbState[i].scale = 0.08; orbState[i].opacity = 0;
        }
      }

      for (let i = 0; i < orbEls.length; i++) {
        const el = orbEls[i], o = orbState[i];
        el.style.width = `${o.size.toFixed(1)}px`;
        el.style.height = `${o.size.toFixed(1)}px`;
        el.style.opacity = o.opacity.toFixed(3);
        el.style.zIndex = String(o.zIndex);
        el.style.pointerEvents = o.opacity > 0.5 && state.view === 'hero' ? 'auto' : 'none';
        el.style.transform =
          `translate3d(${(o.x - o.size * 0.5).toFixed(2)}px, ${(o.y - o.size * 0.5).toFixed(2)}px, 0) scale(${o.scale.toFixed(4)}) rotate(${o.rot.toFixed(2)}deg)`;
      }
      renderFx(now);
    }

    // GALLERY VIEW: Ultra-Delicate Natural Velvet Breathing Sway (Zero Skew Distortion!)
    if (state.view === 'gallery') {
      const t = now * 0.001;
      const rotL   = Math.sin(t * 0.65) * 0.42 + Math.sin(t * 1.18 + 0.6) * 0.16;
      const scaleL = 1 + Math.sin(t * 0.56 + 0.5) * 0.011;
      const rotR   = -(Math.sin(t * 0.61 + 1.9) * 0.42 + Math.sin(t * 1.12 + 2.3) * 0.16);
      const scaleR = 1 + Math.sin(t * 0.52 + 2.2) * 0.011;

      velvetLeftEl.style.transform  = `rotate(${rotL.toFixed(3)}deg) scaleX(${scaleL.toFixed(4)})`;
      velvetRightEl.style.transform = `rotate(${rotR.toFixed(3)}deg) scaleX(${scaleR.toFixed(4)})`;
    }

    requestAnimationFrame(tick);
  }

  // =========================================================================
  // BOOT
  // =========================================================================
  window.addEventListener('resize', () => {
    resizeHeroCanvases();
    if (lightbox.classList.contains('is-open')) populateLightbox(activeLightboxIdx);
  });

  buildSalonWall();
  resizeHeroCanvases();

  const boot = () => {
    resizeHeroCanvases();
    runIntroReveal();
    requestAnimationFrame(tick);
  };

  if (document.readyState === 'complete') boot();
  else window.addEventListener('load', boot, { once: true });
})();
