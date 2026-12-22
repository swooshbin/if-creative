/* ==========================================================================
   IF Creative — HD Renaissance AirDrop Engine + Museum Exhibition Gallery
   ========================================================================== */
(() => {
  'use strict';

  // Hero DOM
  const heroView = document.getElementById('heroView');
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

  // Transition & Gallery DOM
  const curtainTransition = document.getElementById('curtainTransition');
  const galleryView = document.getElementById('galleryView');
  const galleryScroll = document.getElementById('galleryScroll');
  const plasterCanvas = document.getElementById('plasterCanvas');
  const curtainLeftCanvas = document.getElementById('curtainLeftCanvas');
  const curtainRightCanvas = document.getElementById('curtainRightCanvas');
  const masonryWall = document.getElementById('masonryWall');
  const btnBackHero = document.getElementById('btnBackHero');

  // Lightbox DOM
  const lightbox = document.getElementById('lightbox');
  const lbImage = document.getElementById('lbImage');
  const lbBrand = document.getElementById('lbBrand');
  const lbTitle = document.getElementById('lbTitle');
  const lbDesc = document.getElementById('lbDesc');
  const lbTags = document.getElementById('lbTags');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');

  // =========================================================================
  // 13 Curated Brand 3D Black Orbs (Cycled Across AirDrops in Sets of 4)
  // =========================================================================
  const BRAND_ORB_SETS = [
    [
      { name: 'CapCut',     src: './assets/orbs/orb-capcut.png' },
      { name: 'NIKE',       src: './assets/orbs/orb-nike.png' },
      { name: '奥迪 Audi',   src: './assets/orbs/orb-audi.png' },
      { name: 'OPPO',       src: './assets/orbs/orb-oppo.png' }
    ],
    [
      { name: '字节跳动',    src: './assets/orbs/orb-bytedance.png' },
      { name: '腾讯元宝',    src: './assets/orbs/orb-yuanbao.png' },
      { name: '微信派',      src: './assets/orbs/orb-wechat.png' },
      { name: '一汽红旗',    src: './assets/orbs/orb-hongqi.png' }
    ],
    [
      { name: '美的集团',    src: './assets/orbs/orb-midea.png' },
      { name: '豆包',        src: './assets/orbs/orb-doubao.png' },
      { name: '追觅科技',    src: './assets/orbs/orb-dreame.png' },
      { name: '美团青山计划', src: './assets/orbs/orb-meituan.png' }
    ],
    [
      { name: 'ima.copilot', src: './assets/orbs/orb-ima.png' },
      { name: 'CapCut',      src: './assets/orbs/orb-capcut.png' },
      { name: '奥迪 Audi',    src: './assets/orbs/orb-audi.png' },
      { name: 'NIKE',        src: './assets/orbs/orb-nike.png' }
    ]
  ];

  // Preload all 3D brand orbs silently so switching sets on AirDrop is instant
  BRAND_ORB_SETS.flat().forEach((b) => {
    const im = new Image();
    im.src = b.src;
  });

  // Exact normalized arc coordinates & size ratios with clean clearance from both titanium phones
  const ORB_SPECS = [
    { id: 0, arcX: 0.398, arcY: 0.256, sizeRatio: 0.055, minPx: 46, maxPx: 82,  phase: 0.0, amp: 4.8 },
    { id: 1, arcX: 0.464, arcY: 0.180, sizeRatio: 0.070, minPx: 56, maxPx: 104, phase: 1.5, amp: 5.5 },
    { id: 2, arcX: 0.556, arcY: 0.174, sizeRatio: 0.090, minPx: 72, maxPx: 136, phase: 2.8, amp: 6.0 },
    { id: 3, arcX: 0.622, arcY: 0.256, sizeRatio: 0.064, minPx: 52, maxPx: 96,  phase: 4.2, amp: 4.8 }
  ];

  // =========================================================================
  // 13 Curated Exhibition Works for the Asymmetric Waterfall Gallery Wall
  // =========================================================================
  const EXHIBITS = [
    {
      brand: '一汽红旗',
      title: 'Crimson Ascension',
      cover: './assets/gallery/cover-hongqi.jpg',
      frame: 'frame-gilt',
      scale: 'scale-xl',
      align: 'align-center',
      year: '2026',
      tags: ['Brand Sculpture', 'Oriental Modernism', 'Spatial Key Visual'],
      desc: '以东方朱漆与香槟金锻造的垂直雕塑视觉，将红旗经典中轴意象凝练为当代美术馆级的空间语言。'
    },
    {
      brand: 'CapCut',
      title: 'Kinetic Cut · Vol. IV',
      cover: './assets/gallery/cover-capcut.jpg',
      frame: 'frame-obsidian-mat',
      scale: 'scale-md',
      align: 'align-right',
      year: '2026',
      tags: ['Motion Identity', '3D Art Direction', 'Global Campaign'],
      desc: '围绕剪辑节奏与立体黑曜石符号重构的 CapCut 视觉实验，探索动态影像在极简画廊中的静止张力。'
    },
    {
      brand: '奥迪 Audi',
      title: 'Monolith of Light',
      cover: './assets/gallery/cover-audi.jpg',
      frame: 'frame-float',
      scale: 'scale-xl',
      align: 'align-center',
      year: '2026',
      tags: ['Automotive Visual', 'AIGC Concept', 'Light Architecture'],
      desc: '粗野主义光影建筑与拉丝钛金属流线雕塑对话，在镜面黑曜水池之上呈现未来德系工业美学。'
    },
    {
      brand: '微信派',
      title: 'Luminous Dialogue',
      cover: './assets/gallery/cover-wechat.jpg',
      frame: 'frame-brass-wide',
      scale: 'scale-sm',
      align: 'align-left',
      year: '2026',
      tags: ['Editorial Photography', 'Glass Craft', 'Brand Story'],
      desc: '两枚吹制玉青与乳白玻璃球体在午后斜阳中投射交织的焦散光斑，以诗意材质隐喻人与人的温和连接。'
    },
    {
      brand: '追觅科技',
      title: 'Aero Vortex',
      cover: './assets/gallery/cover-dreame.jpg',
      frame: 'frame-obsidian-mat',
      scale: 'scale-lg',
      align: 'align-center',
      year: '2026',
      tags: ['Industrial Art', 'CGI Simulation', 'High-Speed Aesthetics'],
      desc: '以高速数字马达涡轮为灵感打造的悬浮镜面钛合金流体雕塑，让不可见的气流轨迹化作精密艺术品。'
    },
    {
      brand: '美团青山计划',
      title: 'Glass Terraces',
      cover: './assets/gallery/cover-meituan.jpg',
      frame: 'frame-walnut',
      scale: 'scale-xl',
      align: 'align-center',
      year: '2026',
      tags: ['Eco Installation', 'Spatial Art', 'Sustainability'],
      desc: '层叠翡翠玻璃筑起微雾青山，在自然天光与石灰岩静水之间演绎环保与未来生态的东方诗学。'
    },
    {
      brand: 'OPPO',
      title: 'Optics in Silence',
      cover: './assets/gallery/cover-oppo.jpg',
      frame: 'frame-brass-wide',
      scale: 'scale-sm',
      align: 'align-right',
      year: '2026',
      tags: ['Optical Craft', 'Minimalist Print', 'Hardware Aesthetic'],
      desc: '精密光学镜环与温和翡翠色散光晕，致敬极简工业设计在光影折射中的克制之美。'
    },
    {
      brand: 'NIKE',
      title: 'Form of Velocity',
      cover: './assets/gallery/cover-nike.jpg',
      frame: 'frame-float',
      scale: 'scale-lg',
      align: 'align-left',
      year: '2026',
      tags: ['Kinetic Poster', 'Sports Innovation', 'Visual System'],
      desc: '暗红建筑光晕与银丝速度弧线共同托起立体黑曜石 Swoosh，在静态画框内封存爆发前的速度势能。'
    },
    {
      brand: 'ima.copilot',
      title: 'Atrium of Light',
      cover: './assets/gallery/cover-ima.jpg',
      frame: 'frame-obsidian-mat',
      scale: 'scale-xl',
      align: 'align-center',
      year: '2026',
      tags: ['AI Spatial Visual', 'Knowledge Architecture', 'AIGC'],
      desc: '悬浮于纯白中庭的透明玻璃知识切片与微光星图，将个人知识库的思考脉络具象为静谧建筑装置。'
    },
    {
      brand: '美的集团',
      title: 'Porcelain Breeze',
      cover: './assets/gallery/cover-midea.jpg',
      frame: 'frame-walnut',
      scale: 'scale-lg',
      align: 'align-right',
      year: '2026',
      tags: ['Spatial Climate', 'Sculptural Ribbon', 'Home Aesthetics'],
      desc: '流动的哑光白瓷飘带横贯日光美术馆，以雕塑化的柔和曲率诠释空气、温度与家的静谧律动。'
    },
    {
      brand: '腾讯元宝',
      title: 'Harmony · AI',
      cover: './assets/gallery/cover-yuanbao.jpg',
      frame: 'frame-gilt',
      scale: 'scale-md',
      align: 'align-left',
      year: '2026',
      tags: ['AI Brand Visual', 'Eastern Futurism', '3D Emblem'],
      desc: '在深邃青玉光晕与极简几何圆弧之中，重新演绎东方太极平衡与 AI 智能伙伴的温度。'
    },
    {
      brand: '字节跳动',
      title: 'Prism Rhythm',
      cover: './assets/gallery/cover-bytedance.jpg',
      frame: 'frame-obsidian-mat',
      scale: 'scale-lg',
      align: 'align-center',
      year: '2026',
      tags: ['Architectural Prism', 'Brand System', 'Spectral Light'],
      desc: '四根斜切二向色玻璃棱柱在日光中庭依次跃升，将品牌律动基因转化为通透的光谱空间装置。'
    },
    {
      brand: '豆包',
      title: 'Playful Intelligence',
      cover: './assets/gallery/cover-doubao.jpg',
      frame: 'frame-brass-wide',
      scale: 'scale-sm',
      align: 'align-center',
      year: '2026',
      tags: ['Character Craft', 'Soft 3D', 'AIGC Campaign'],
      desc: '柔和日光拱门与蔚蓝通透光晕相映，让亲和灵动的 AI 角色符号呈现出当代艺术藏品般的质感。'
    }
  ];

  // =========================================================================
  // Subtle Web Audio API Chime (Unlocked on User Gesture)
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

  function playTone(freq, duration = 0.22, gainPeak = 0.036, type = 'sine', delay = 0) {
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

  function playAirDropStartSound() {
    playTone(587.33, 0.24, 0.032, 'sine', 0);
    playTone(880.0, 0.30, 0.028, 'sine', 0.07);
  }
  function playOrbPopSound(i) {
    playTone([659.25, 783.99, 987.77, 1174.66][i % 4], 0.20, 0.028, 'sine', 0);
  }
  function playOrbReceiveSound(i) {
    playTone([880.0, 1046.5, 1174.66, 1318.51][i % 4], 0.24, 0.034, 'triangle', 0);
  }
  function playCurtainWhooshSound() {
    playTone(220, 0.45, 0.028, 'sine', 0);
    playTone(329.63, 0.55, 0.025, 'sine', 0.14);
    playTone(523.25, 0.70, 0.024, 'sine', 0.32);
  }

  // =========================================================================
  // Subtle Hex/Data Watermark Renderer (Hero Backdrop)
  // =========================================================================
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
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    ctx.font = '500 8.5px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
    ctx.textBaseline = 'middle';

    const colStep = 94;
    const rowStep = 22;
    const cx = rect.width * 0.5;
    const cy = rect.height * 0.46;

    for (let y = 26; y < rect.height - 92; y += rowStep) {
      for (let x = 24; x < rect.width - 60; x += colStep) {
        if (rand() < 0.42) continue;
        const dx = (x - cx) / (rect.width * 0.42);
        const dy = (y - cy) / (rect.height * 0.42);
        const dist = Math.sqrt(dx * dx + dy * dy);
        const alpha = Math.max(0.014, Math.min(0.064, 0.018 + dist * 0.034)) * (0.6 + rand() * 0.7);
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
    view: 'hero',         // 'hero' | 'transitioning' | 'gallery'
    mode: 'intro',        // 'intro' | 'arc' | 'dropping' | 'docked'
    holder: 'left',
    direction: 'L2R',
    brandSetIdx: 0,
    isInteractiveAudio: false,

    leftX: 0,
    leftTargetX: 0,
    leftScaleX: 1,
    leftTargetScaleX: 1,
    leftRot: 0,
    leftTargetRot: 0,
    leftRecoilX: 0,

    rightX: 0,
    rightTargetX: 0,
    rightScaleX: 1,
    rightTargetScaleX: 1,
    rightRot: 0,
    rightTargetRot: 0,
    rightRecoilX: 0,

    mouseNX: 0,
    mouseNY: 0,
    dragSide: null,
    dragStartX: 0,
    dragTriggered: false,

    orbTasks: [],
    waves: [],
    particles: [],
    beamAlpha: 0,
    beamTargetAlpha: 0
  };

  const orbState = ORB_SPECS.map(() => ({
    x: 0, y: 0, size: 80, scale: 0, opacity: 0, rot: 0, zIndex: 18
  }));

  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
  function easeInOutCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function easeOutBack(t) {
    const c1 = 1.65;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  }
  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }

  function applyBrandOrbSet(setIdx) {
    const set = BRAND_ORB_SETS[setIdx % BRAND_ORB_SETS.length];
    orbEls.forEach((el, i) => {
      const img = el.querySelector('img');
      if (img && set[i]) {
        img.src = set[i].src;
        img.alt = `${set[i].name} 3D Sphere`;
        el.setAttribute('aria-label', `${set[i].name} 3D Brand Sphere`);
      }
    });
  }

  function getAnchorPoint(side) {
    const stageRect = heroStage.getBoundingClientRect();
    const el = side === 'left' ? anchorLeftEl : anchorRightEl;
    const r = el.getBoundingClientRect();
    return {
      x: r.left + r.width * 0.5 - stageRect.left,
      y: r.top + r.height * 0.5 - stageRect.top
    };
  }

  function getOrbArcSlot(i) {
    const rect = heroStage.getBoundingClientRect();
    const cardRect = stageCard.getBoundingClientRect();
    const spec = ORB_SPECS[i];
    const size = clamp(cardRect.width * spec.sizeRatio, spec.minPx, spec.maxPx);
    return {
      x: rect.width * spec.arcX,
      y: rect.height * spec.arcY,
      size
    };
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
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - Math.random() * 0.8,
        r: 1.4 + Math.random() * 2.3,
        alpha: 0.65 + Math.random() * 0.25,
        life: 0,
        maxLife: 420 + Math.random() * 420,
        tint
      });
    }
  }

  // Initial subtle one-by-one reveal of the 4 black 3D brand spheres into their resting arc
  function runIntroReveal() {
    state.mode = 'intro';
    state.holder = 'left';
    applyBrandOrbSet(state.brandSetIdx);
    const now = performance.now();
    const startPt = getAnchorPoint('left');

    state.leftTargetX = 8;
    state.leftTargetScaleX = 1.02;
    state.leftTargetRot = -1.0;
    handLeftEl.classList.add('is-sending');
    spawnWave(startPt.x, startPt.y, 'rgba(30, 41, 59, 0.24)', 98, 880);

    state.orbTasks = ORB_SPECS.map((_, i) => {
      const slot = getOrbArcSlot(i);
      return {
        orbIdx: i,
        kind: 'intro',
        startTime: now + 240 + i * 240,
        duration: 780,
        fromX: startPt.x,
        fromY: startPt.y,
        ctrlX: lerp(startPt.x, slot.x, 0.45),
        ctrlY: Math.min(startPt.y, slot.y) - 48,
        popped: false,
        done: false
      };
    });

    setTimeout(() => {
      if (state.mode === 'intro') {
        state.leftTargetX = 0;
        state.leftTargetScaleX = 1;
        state.leftTargetRot = 0;
        handLeftEl.classList.remove('is-sending');
      }
    }, 1480);
  }

  // Pure Clean AirDrop: Sequential One-by-One Drop of 3D Black Brand Spheres (ZERO popup/received hints!)
  function startAirDrop(fromSide, userInitiated = true) {
    if (state.view !== 'hero' || state.mode === 'dropping') return;
    if (userInitiated) state.isInteractiveAudio = true;

    const toSide = fromSide === 'left' ? 'right' : 'left';
    state.direction = fromSide === 'left' ? 'L2R' : 'R2L';

    // Cycle brand orb set cleanly on subsequent drops so visitors see many accurate 3D brand logos!
    if (state.mode === 'docked') {
      state.brandSetIdx = (state.brandSetIdx + 1) % BRAND_ORB_SETS.length;
      applyBrandOrbSet(state.brandSetIdx);
    }

    state.mode = 'dropping';

    // Hands smoothly lean in together (stays strictly within authentic sleeve tuck!)
    const stageW = heroStage.getBoundingClientRect().width;
    const approachPx = clamp(stageW * 0.015, 12, 22);
    state.leftTargetX = approachPx;
    state.leftTargetScaleX = 1.055;
    state.leftTargetRot = -2.2;
    state.rightTargetX = -approachPx;
    state.rightTargetScaleX = 1.055;
    state.rightTargetRot = 2.2;

    const senderEl = fromSide === 'left' ? handLeftEl : handRightEl;
    const receiverEl = toSide === 'left' ? handLeftEl : handRightEl;
    senderEl.classList.add('is-sending');
    receiverEl.classList.remove('is-sending');
    receiverEl.classList.add('is-receiving');
    state.beamTargetAlpha = 1;
    updateSenderCue();

    if (state.isInteractiveAudio) playAirDropStartSound();

    const p0 = getAnchorPoint(fromSide);
    spawnWave(p0.x, p0.y, 'rgba(30, 64, 175, 0.34)', 132, 920);
    setTimeout(() => {
      if (state.view !== 'hero') return;
      const p1 = getAnchorPoint(fromSide);
      spawnWave(p1.x, p1.y, 'rgba(56, 189, 248, 0.28)', 158, 940);
    }, 180);

    // Hide orbs briefly before emerging one by one from the sending phone tip
    orbState.forEach((o) => { o.scale = 0; o.opacity = 0; });

    const order = fromSide === 'left' ? [0, 1, 2, 3] : [3, 2, 1, 0];
    const now = performance.now();
    const launchBaseDelay = 300;
    const staggerMs = 460;
    const flightMs = 1260;

    state.orbTasks = order.map((orbIdx, seqIndex) => ({
      orbIdx,
      seqIndex,
      kind: 'drop',
      fromSide,
      toSide,
      startTime: now + launchBaseDelay + seqIndex * staggerMs,
      duration: flightMs,
      popped: false,
      landed: false,
      done: false
    }));
  }

  // Hand click & inward drag interaction
  function bindHandInteraction(handEl, side) {
    let pointerId = null;
    let moved = false;

    handEl.addEventListener('pointerdown', (e) => {
      if (state.view !== 'hero' || state.mode === 'dropping') return;
      pointerId = e.pointerId;
      moved = false;
      state.dragSide = side;
      state.dragStartX = e.clientX;
      state.dragTriggered = false;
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
        pointerId = null;
        state.dragSide = null;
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
        if (!moved) {
          startAirDrop(side, true);
        } else {
          state.leftTargetX = 0; state.leftTargetScaleX = 1; state.leftTargetRot = 0;
          state.rightTargetX = 0; state.rightTargetScaleX = 1; state.rightTargetRot = 0;
        }
      }
      state.dragSide = null;
    };

    handEl.addEventListener('pointerup', endDrag);
    handEl.addEventListener('pointercancel', endDrag);
    handEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        startAirDrop(side, true);
      }
    });
  }

  bindHandInteraction(handLeftEl, 'left');
  bindHandInteraction(handRightEl, 'right');

  // Clicking any floating 3D brand orb triggers AirDrop across hands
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

  stageCard.addEventListener('pointermove', (e) => {
    const r = stageCard.getBoundingClientRect();
    state.mouseNX = ((e.clientX - r.left) / r.width - 0.5) * 2;
    state.mouseNY = ((e.clientY - r.top) / r.height - 0.5) * 2;
  });
  stageCard.addEventListener('pointerleave', () => { state.mouseNX = 0; state.mouseNY = 0; });

  // =========================================================================
  // CENTER BLACK BUTTON ("Start") -> CINEMATIC CURTAIN-PARTING GALLERY ENTRY
  // =========================================================================
  function enterGallery() {
    if (state.view !== 'hero') return;
    state.view = 'transitioning';
    state.isInteractiveAudio = true;
    playCurtainWhooshSound();

    // 1. Part Renaissance hands gracefully outward like palace gates & softly expand card
    state.leftTargetX = -220;
    state.leftTargetRot = 5;
    state.rightTargetX = 220;
    state.rightTargetRot = -5;
    heroView.classList.add('is-leaving');

    // 2. Sweep crimson vintage satin curtains inward to meet
    curtainTransition.classList.add('is-active');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        curtainTransition.classList.add('phase-close');
      });
    });

    // 3. Momentary exhibition title crest on dark crimson satin
    setTimeout(() => {
      curtainTransition.classList.add('phase-crest');
    }, 340);

    // 4. Swap hero -> pure white textured museum gallery behind closed silk curtains
    setTimeout(() => {
      heroView.classList.add('is-hidden');
      heroView.classList.remove('is-leaving');
      galleryView.classList.add('is-open');
      galleryView.setAttribute('aria-hidden', 'false');
      galleryScroll.scrollTop = 0;
      renderPlasterTexture();
      resizeCurtainCanvases();
      curtainTransition.classList.remove('phase-crest');
      curtainTransition.classList.remove('phase-close');
      curtainTransition.classList.add('phase-open');
      staggerRevealGalleryPieces();
    }, 820);

    // 5. Complete curtain parting, settle into living fluttering satin drapes
    setTimeout(() => {
      curtainTransition.classList.remove('is-active', 'phase-open');
      state.view = 'gallery';
    }, 1680);
  }

  function returnToHero() {
    if (state.view !== 'gallery') return;
    state.view = 'transitioning';
    closeLightbox();
    playCurtainWhooshSound();

    curtainTransition.classList.add('is-active');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        curtainTransition.classList.add('phase-close');
      });
    });

    setTimeout(() => {
      galleryView.classList.remove('is-open');
      galleryView.setAttribute('aria-hidden', 'true');
      document.querySelectorAll('.exhibit-piece').forEach((el) => el.classList.remove('is-revealed'));

      // Reset hands cleanly and reveal hero
      state.leftX = -120; state.leftTargetX = 0; state.leftTargetScaleX = 1; state.leftTargetRot = 0;
      state.rightX = 120; state.rightTargetX = 0; state.rightTargetScaleX = 1; state.rightTargetRot = 0;
      heroView.classList.remove('is-hidden');
      resizeHeroCanvases();

      curtainTransition.classList.remove('phase-close');
      curtainTransition.classList.add('phase-open');
    }, 640);

    setTimeout(() => {
      curtainTransition.classList.remove('is-active', 'phase-open');
      state.view = 'hero';
      runIntroReveal();
    }, 1420);
  }

  btnStart.addEventListener('click', enterGallery);
  btnBackHero.addEventListener('click', returnToHero);

  // =========================================================================
  // FX Canvas Renderer (Hero AirDrop Ripples & Connecting Energy Arc)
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

    // Subtle dashed silver-ice arc during active AirDrop
    state.beamAlpha = lerp(state.beamAlpha, state.beamTargetAlpha, 0.08);
    if (state.beamAlpha > 0.01) {
      const pL = getAnchorPoint('left');
      const pR = getAnchorPoint('right');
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

    // Concentric AirDrop ripples
    for (let i = state.waves.length - 1; i >= 0; i--) {
      const w = state.waves[i];
      const p = (now - w.start) / w.duration;
      if (p >= 1) { state.waves.splice(i, 1); continue; }
      const ep = easeOutCubic(p);
      const radius = 10 + ep * w.maxR;
      const alpha = (1 - p) * (1 - p);

      ctx.save();
      ctx.beginPath();
      ctx.arc(w.x, w.y, radius, 0, Math.PI * 2);
      ctx.strokeStyle = w.color;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = Math.max(0.9, 2.6 * (1 - p));
      ctx.stroke();

      const rg = ctx.createRadialGradient(w.x, w.y, radius * 0.68, w.x, w.y, radius);
      rg.addColorStop(0, 'rgba(120, 175, 240, 0)');
      rg.addColorStop(1, `rgba(120, 175, 240, ${(0.12 * alpha).toFixed(3)})`);
      ctx.fillStyle = rg;
      ctx.fill();
      ctx.restore();
    }

    // Subtle shimmer particles
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const pt = state.particles[i];
      pt.life += 16.6;
      if (pt.life >= pt.maxLife) { state.particles.splice(i, 1); continue; }
      pt.x += pt.vx;
      pt.y += pt.vy;
      pt.vx *= 0.96;
      pt.vy *= 0.96;
      const a = (1 - pt.life / pt.maxLife) * pt.alpha;

      ctx.save();
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      ctx.fillStyle = pt.tint === 'warm'
        ? `rgba(165, 138, 108, ${a.toFixed(3)})`
        : `rgba(82, 128, 185, ${a.toFixed(3)})`;
      ctx.fill();
      ctx.restore();
    }
  }

  // =========================================================================
  // VIEW 2: PROCEDURAL WHITE VENETIAN PLASTER WALL + BILLOWING SATIN CURTAINS
  // =========================================================================
  function renderPlasterTexture() {
    const W = window.innerWidth;
    const H = window.innerHeight;
    plasterCanvas.width = W;
    plasterCanvas.height = H;
    const ctx = plasterCanvas.getContext('2d');

    // Warm gallery archival plaster base
    ctx.fillStyle = '#faf9f6';
    ctx.fillRect(0, 0, W, H);

    // Soft organic lime-plaster trowel clouds (ultra-delicate tonal variation)
    let seed = 91827;
    const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

    for (let i = 0; i < 42; i++) {
      const cx = rand() * W;
      const cy = rand() * H;
      const rx = 140 + rand() * 340;
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rx);
      const tone = rand() > 0.5 ? '234, 229, 221' : '255, 255, 253';
      const op = (0.08 + rand() * 0.14).toFixed(3);
      g.addColorStop(0, `rgba(${tone}, ${op})`);
      g.addColorStop(1, `rgba(${tone}, 0)`);
      ctx.fillStyle = g;
      ctx.fillRect(cx - rx, cy - rx, rx * 2, rx * 2);
    }

    // Crisp micro-grain mineral stucco tooth tiled via fast offscreen pattern
    const tile = document.createElement('canvas');
    tile.width = 160;
    tile.height = 160;
    const tctx = tile.getContext('2d');
    const imgData = tctx.createImageData(160, 160);
    const d = imgData.data;
    for (let i = 0; i < d.length; i += 4) {
      const n = (rand() - 0.5) * 26;
      const base = 238 + n;
      d[i] = clamp(base + 2, 0, 255);
      d[i + 1] = clamp(base, 0, 255);
      d[i + 2] = clamp(base - 4, 0, 255);
      d[i + 3] = 28; // Delicate museum plaster tactility without looking dirty!
    }
    tctx.putImageData(imgData, 0, 0);
    ctx.fillStyle = ctx.createPattern(tile, 'repeat');
    ctx.fillRect(0, 0, W, H);
  }

  // Real-time Photorealistic Dark-Crimson Satin Curtain Cloth-Wave Renderer
  const curtainImg = new Image();
  curtainImg.src = './assets/curtain-satin.png';

  function resizeCurtainCanvases() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    [curtainLeftCanvas, curtainRightCanvas].forEach((cv) => {
      const r = cv.getBoundingClientRect();
      cv.width = Math.max(1, Math.floor(r.width * dpr));
      cv.height = Math.max(1, Math.floor(r.height * dpr));
    });
  }

  function renderBillowingCurtain(cv, side, now) {
    if (!curtainImg.complete || !curtainImg.naturalWidth) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = cv.width / dpr;
    const h = cv.height / dpr;
    if (w < 2 || h < 2) return;

    const ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const t = now * 0.001;
    const isRight = side === 'right';
    const phaseOff = isRight ? 2.15 : 0.0;

    // 1. Soft swaying shadow cast onto the white textured plaster wall behind the satin edge
    ctx.save();
    if (isRight) {
      ctx.translate(w, 0);
      ctx.scale(-1, 1);
    }
    const baseDrapeW = w * 0.80;
    const strips = 68;
    const stripH = h / strips;
    const srcW = curtainImg.naturalWidth;
    const srcH = curtainImg.naturalHeight;

    // Draw soft wall shadow following the swaying inner edge
    ctx.beginPath();
    ctx.moveTo(0, 0);
    for (let i = 0; i <= strips; i++) {
      const fracY = i / strips;
      const hangFactor = Math.pow(fracY, 1.35); // Pinned at top rail, gentle billow increases downward
      const sway =
        Math.sin(t * 0.85 - fracY * 3.1 + phaseOff) * (w * 0.075) * hangFactor +
        Math.sin(t * 1.48 - fracY * 5.8 + phaseOff * 1.4) * (w * 0.028) * hangFactor;
      // Natural graceful slight drapery gather curve
      const gatherCurve = Math.sin(fracY * Math.PI) * (w * 0.045);
      const edgeX = baseDrapeW + sway - gatherCurve + 14;
      ctx.lineTo(edgeX, fracY * h);
    }
    ctx.lineTo(0, h);
    ctx.closePath();
    const shGrad = ctx.createLinearGradient(baseDrapeW * 0.55, 0, w, 0);
    shGrad.addColorStop(0, 'rgba(38, 12, 16, 0.22)');
    shGrad.addColorStop(0.55, 'rgba(38, 12, 16, 0.09)');
    shGrad.addColorStop(1, 'rgba(38, 12, 16, 0)');
    ctx.fillStyle = shGrad;
    ctx.fill();

    // 2. Draw photorealistic crimson satin drapery sliced into 68 supple horizontal strips
    for (let i = 0; i < strips; i++) {
      const fracY = i / strips;
      const hangFactor = Math.pow(fracY, 1.35);
      const sway =
        Math.sin(t * 0.85 - fracY * 3.1 + phaseOff) * (w * 0.075) * hangFactor +
        Math.sin(t * 1.48 - fracY * 5.8 + phaseOff * 1.4) * (w * 0.028) * hangFactor;
      const gatherCurve = Math.sin(fracY * Math.PI) * (w * 0.045);

      const drawW = Math.max(w * 0.45, baseDrapeW + sway - gatherCurve);
      const sy = (i / strips) * srcH;
      const sh = (srcH / strips) + 1.2;
      const dy = i * stripH;

      // Slight horizontal fold breathing stretch anchored flush at x=0
      ctx.drawImage(curtainImg, 0, sy, srcW, sh, -2, dy, drawW + 2, stripH + 1.1);

      // Subtle traveling silk-satin specular light ripple across moving folds
      const glint = Math.max(0, Math.sin(t * 0.85 - fracY * 3.1 + phaseOff + 0.9)) * hangFactor;
      if (glint > 0.05) {
        ctx.fillStyle = `rgba(255, 196, 206, ${(glint * 0.055).toFixed(4)})`;
        ctx.fillRect(0, dy, drawW * 0.82, stripH + 0.8);
      }
    }
    ctx.restore();
  }

  // =========================================================================
  // BUILD ASYMMETRIC WATERFALL MASONRY WALL & MUSEUM LIGHTBOX
  // =========================================================================
  function buildMasonryGallery() {
    masonryWall.innerHTML = '';
    EXHIBITS.forEach((item, idx) => {
      const figure = document.createElement('figure');
      figure.className = `exhibit-piece ${item.scale} ${item.align}`;
      figure.style.transitionDelay = `${Math.min(idx * 55, 550)}ms`;

      figure.innerHTML = `
        <button type="button" class="frame-outer ${item.frame}" data-exhibit="${idx}" aria-label="${item.brand} — ${item.title}">
          <div class="frame-mat">
            <div class="frame-window">
              <img src="${item.cover}" alt="${item.brand} — ${item.title}" loading="eager" decoding="async" />
            </div>
          </div>
        </button>
        <figcaption class="wall-placard">
          <span class="placard-brand">${item.brand}</span>
          <span class="placard-sep">/</span>
          <span class="placard-work">${item.title}</span>
        </figcaption>
      `;

      figure.querySelector('.frame-outer').addEventListener('click', () => openLightbox(idx));
      masonryWall.appendChild(figure);
    });
  }

  function staggerRevealGalleryPieces() {
    const pieces = masonryWall.querySelectorAll('.exhibit-piece');
    pieces.forEach((el, idx) => {
      setTimeout(() => {
        el.classList.add('is-revealed');
      }, 120 + idx * 55);
    });
  }

  let activeLightboxIdx = 0;

  function populateLightbox(idx) {
    activeLightboxIdx = (idx + EXHIBITS.length) % EXHIBITS.length;
    const item = EXHIBITS[activeLightboxIdx];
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
  // MAIN 60FPS ANIMATION LOOP (Living HD Hands + 3D Black Orbs + Silk Drapes)
  // =========================================================================
  function tick(now) {
    // A. HERO STAGE UPDATES
    if (state.view === 'hero' || state.view === 'transitioning') {
      // Richer organic living micro-motion on BOTH HD Renaissance hands!
      // Multi-frequency slow harmonic breathing + delicate wrist sway + horizontal poise
      const breatheY_L = Math.sin(now * 0.00145) * 4.4 + Math.sin(now * 0.00072) * 1.8;
      const swayX_L    = Math.cos(now * 0.00095) * 2.4;
      const tiltR_L    = Math.sin(now * 0.00115 + 0.6) * 0.85;

      const breatheY_R = Math.sin(now * 0.00138 + 2.1) * 4.2 + Math.cos(now * 0.00068) * 1.8;
      const swayX_R    = Math.cos(now * 0.00092 + 1.8) * 2.4;
      const tiltR_R    = Math.sin(now * 0.00108 + 2.6) * 0.85;

      state.leftRecoilX = lerp(state.leftRecoilX, 0, 0.14);
      state.rightRecoilX = lerp(state.rightRecoilX, 0, 0.14);

      state.leftX = lerp(state.leftX, state.leftTargetX, 0.105);
      state.leftScaleX = lerp(state.leftScaleX, state.leftTargetScaleX, 0.105);
      state.leftRot = lerp(state.leftRot, state.leftTargetRot, 0.105);

      state.rightX = lerp(state.rightX, state.rightTargetX, 0.105);
      state.rightScaleX = lerp(state.rightScaleX, state.rightTargetScaleX, 0.105);
      state.rightRot = lerp(state.rightRot, state.rightTargetRot, 0.105);

      const pX = state.mouseNX * 3.8;
      const pY = state.mouseNY * 2.8;

      handLeftEl.style.transform =
        `translate3d(${(state.leftX + state.leftRecoilX + swayX_L + pX * 0.4).toFixed(2)}px, ${(breatheY_L + pY * 0.4).toFixed(2)}px, 0) scaleX(${state.leftScaleX.toFixed(4)}) rotate(${(state.leftRot + tiltR_L).toFixed(2)}deg)`;
      handRightEl.style.transform =
        `translate3d(${(state.rightX + state.rightRecoilX + swayX_R + pX * 0.4).toFixed(2)}px, ${(breatheY_R + pY * 0.4).toFixed(2)}px, 0) scaleX(${state.rightScaleX.toFixed(4)}) rotate(${(state.rightRot + tiltR_R).toFixed(2)}deg)`;

      // Orbs physics
      if (state.view === 'transitioning') {
        // Gracefully float orbs upward & dissolve as gallery doors open
        for (let i = 0; i < orbState.length; i++) {
          orbState[i].y -= 2.2;
          orbState[i].opacity = lerp(orbState[i].opacity, 0, 0.16);
          orbState[i].scale = lerp(orbState[i].scale, 0.72, 0.12);
        }
      } else if (state.mode === 'intro') {
        let allDone = true;
        for (const task of state.orbTasks) {
          const slot = getOrbArcSlot(task.orbIdx);
          const o = orbState[task.orbIdx];
          o.size = slot.size;

          if (now < task.startTime) {
            allDone = false;
            o.opacity = 0; o.scale = 0.08; o.x = task.fromX; o.y = task.fromY;
            continue;
          }
          if (!task.popped) {
            task.popped = true;
            const pt = getAnchorPoint('left');
            spawnWave(pt.x, pt.y, 'rgba(30, 41, 59, 0.22)', 66, 560);
            spawnParticles(pt.x, pt.y, 7, 1, 'silver');
          }
          const rawT = clamp((now - task.startTime) / task.duration, 0, 1);
          const t = easeOutCubic(rawT);
          const u = 1 - t;
          o.x = u * u * task.fromX + 2 * u * t * task.ctrlX + t * t * slot.x;
          o.y = u * u * task.fromY + 2 * u * t * task.ctrlY + t * t * slot.y;
          o.scale = easeOutBack(clamp(rawT * 1.15, 0, 1));
          o.opacity = clamp(rawT * 3.2, 0, 1);
          o.rot = (1 - t) * -16;

          if (rawT < 1) allDone = false;
          else task.done = true;
        }
        if (allDone) {
          state.mode = 'arc';
          updateSenderCue();
        }
      } else if (state.mode === 'arc') {
        for (let i = 0; i < ORB_SPECS.length; i++) {
          const spec = ORB_SPECS[i];
          const slot = getOrbArcSlot(i);
          const o = orbState[i];
          const floatY = Math.sin(now * 0.0019 + spec.phase) * spec.amp;
          const floatX = Math.cos(now * 0.0013 + spec.phase) * (spec.amp * 0.36);
          const depth = 0.7 + i * 0.26;
          o.size = slot.size;
          o.x = slot.x + floatX + state.mouseNX * 7 * depth;
          o.y = slot.y + floatY + state.mouseNY * 5 * depth;
          o.scale = lerp(o.scale, 1, 0.14);
          o.opacity = lerp(o.opacity, 1, 0.14);
          o.rot = Math.sin(now * 0.0013 + spec.phase) * 3.2;
        }
      } else if (state.mode === 'dropping') {
        const fromSide = state.direction === 'L2R' ? 'left' : 'right';
        const toSide = fromSide === 'left' ? 'right' : 'left';
        const startPt = getAnchorPoint(fromSide);
        const endPt = getAnchorPoint(toSide);
        const dirSign = fromSide === 'left' ? 1 : -1;
        const stageRect = heroStage.getBoundingClientRect();

        let allFinished = true;
        for (const task of state.orbTasks) {
          const slot = getOrbArcSlot(task.orbIdx);
          const o = orbState[task.orbIdx];
          o.size = slot.size;

          if (now < task.startTime) {
            allFinished = false;
            o.opacity = 0; o.scale = 0.08; o.x = startPt.x; o.y = startPt.y;
            continue;
          }
          if (!task.popped) {
            task.popped = true;
            if (fromSide === 'left') state.leftRecoilX = -6;
            else state.rightRecoilX = 6;
            spawnWave(startPt.x, startPt.y, 'rgba(30, 64, 175, 0.34)', 88, 620);
            spawnParticles(startPt.x, startPt.y, 11, dirSign, 'silver');
            if (state.isInteractiveAudio) playOrbPopSound(task.seqIndex);
          }

          const rawT = clamp((now - task.startTime) / task.duration, 0, 1);
          const t = easeInOutCubic(rawT);
          const peakX = slot.x;
          const peakY = slot.y + stageRect.height * 0.012;

          let bx, by;
          if (t <= 0.52) {
            const st = t / 0.52;
            const u = 1 - st;
            const cX = lerp(startPt.x, peakX, 0.4);
            const cY = Math.min(startPt.y, peakY) - stageRect.height * 0.036;
            bx = u * u * startPt.x + 2 * u * st * cX + st * st * peakX;
            by = u * u * startPt.y + 2 * u * st * cY + st * st * peakY;
          } else {
            const st = (t - 0.52) / 0.48;
            const u = 1 - st;
            const cX = lerp(peakX, endPt.x, 0.6);
            const cY = Math.min(endPt.y, peakY) - stageRect.height * 0.036;
            bx = u * u * peakX + 2 * u * st * cX + st * st * endPt.x;
            by = u * u * peakY + 2 * u * st * cY + st * st * endPt.y;
          }

          o.x = bx;
          o.y = by;

          if (rawT < 0.24) {
            const st = rawT / 0.24;
            o.scale = lerp(0.12, 1.04, easeOutBack(st));
            o.opacity = clamp(st * 2.2, 0, 1);
          } else if (rawT > 0.78) {
            const st = (rawT - 0.78) / 0.22;
            o.scale = lerp(1.0, 0.14, easeInOutCubic(st));
            o.opacity = clamp(1 - st * 1.15, 0, 1);
          } else {
            o.scale = 1.0 + Math.sin(((rawT - 0.24) / 0.54) * Math.PI) * 0.08;
            o.opacity = 1;
          }

          o.rot = dirSign * (rawT * 26 - 13);
          o.zIndex = 19 + task.seqIndex;

          if (rawT > 0.12 && rawT < 0.86 && Math.random() < 0.24) {
            state.particles.push({
              x: bx + (Math.random() - 0.5) * 14,
              y: by + (Math.random() - 0.5) * 14,
              vx: -dirSign * (0.25 + Math.random() * 0.45),
              vy: (Math.random() - 0.5) * 0.4,
              r: 1.3 + Math.random() * 1.7,
              alpha: 0.42,
              life: 0,
              maxLife: 320,
              tint: 'silver'
            });
          }

          if (rawT >= 1 && !task.landed) {
            task.landed = true;
            task.done = true;
            if (toSide === 'right') state.rightRecoilX = 8;
            else state.leftRecoilX = -8;
            spawnWave(endPt.x, endPt.y, 'rgba(30, 64, 175, 0.36)', 104, 700);
            spawnParticles(endPt.x, endPt.y, 13, -dirSign, 'warm');
            if (state.isInteractiveAudio) playOrbReceiveSound(task.seqIndex);
          }
          if (rawT < 1) allFinished = false;
        }

        if (allFinished) {
          // Clean, silent completion — ZERO floating "received / click back" badges!
          state.mode = 'docked';
          state.holder = toSide;
          state.beamTargetAlpha = 0;

          state.leftTargetX = 0; state.leftTargetScaleX = 1; state.leftTargetRot = 0;
          state.rightTargetX = 0; state.rightTargetScaleX = 1; state.rightTargetRot = 0;
          handLeftEl.classList.remove('is-sending', 'is-receiving');
          handRightEl.classList.remove('is-sending', 'is-receiving');

          const finalEnd = getAnchorPoint(toSide);
          spawnWave(finalEnd.x, finalEnd.y, 'rgba(30, 41, 59, 0.3)', 142, 920);
          updateSenderCue();
        }
      } else if (state.mode === 'docked') {
        const pt = getAnchorPoint(state.holder);
        for (let i = 0; i < ORB_SPECS.length; i++) {
          orbState[i].x = pt.x;
          orbState[i].y = pt.y;
          orbState[i].scale = 0.08;
          orbState[i].opacity = 0;
        }
      }

      for (let i = 0; i < orbEls.length; i++) {
        const el = orbEls[i];
        const o = orbState[i];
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

    // B. GALLERY VIEW UPDATES (Continuous Gently Billowing Dark-Crimson Satin Curtains)
    if (state.view === 'gallery' || galleryView.classList.contains('is-open')) {
      renderBillowingCurtain(curtainLeftCanvas, 'left', now);
      renderBillowingCurtain(curtainRightCanvas, 'right', now);
    }

    requestAnimationFrame(tick);
  }

  // =========================================================================
  // BOOT
  // =========================================================================
  window.addEventListener('resize', () => {
    resizeHeroCanvases();
    if (galleryView.classList.contains('is-open')) {
      renderPlasterTexture();
      resizeCurtainCanvases();
    }
  });

  buildMasonryGallery();
  resizeHeroCanvases();

  const boot = () => {
    resizeHeroCanvases();
    runIntroReveal();
    requestAnimationFrame(tick);
  };

  if (document.readyState === 'complete') boot();
  else window.addEventListener('load', boot, { once: true });
})();
