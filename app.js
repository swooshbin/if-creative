/* ==========================================================================
   IF Creative — Interactive AirDrop Physics & Visual Engine
   ========================================================================== */
(() => {
  'use strict';

  const stageCard = document.getElementById('stageCard');
  const heroStage = document.getElementById('heroStage');
  const watermarkCanvas = document.getElementById('watermarkCanvas');
  const fxCanvas = document.getElementById('fxCanvas');
  const handLeftEl = document.getElementById('handLeft');
  const handRightEl = document.getElementById('handRight');
  const anchorLeftEl = document.getElementById('anchorLeft');
  const anchorRightEl = document.getElementById('anchorRight');
  const dockLeftEl = document.getElementById('dockLeft');
  const dockRightEl = document.getElementById('dockRight');
  const btnStart = document.getElementById('btnStart');
  const btnStartLabel = document.getElementById('btnStartLabel');
  const heroMicroHint = document.getElementById('heroMicroHint');
  const airdropPill = document.getElementById('airdropPill');
  const airdropPillText = document.getElementById('airdropPillText');
  const airdropRingFill = document.getElementById('airdropRingFill');

  const orbEls = [
    document.getElementById('orb0'),
    document.getElementById('orb1'),
    document.getElementById('orb2'),
    document.getElementById('orb3')
  ];

  // Exact normalized arc coordinates & size ratios measured from reference screenshot (1568x1005 card)
  const ORB_SPECS = [
    { id: 0, label: 'CapCut',        arcX: 0.388, arcY: 0.285, sizeRatio: 0.054, minPx: 44, maxPx: 82,  phase: 0.0, amp: 5.0 },
    { id: 1, label: 'Creator Story', arcX: 0.461, arcY: 0.205, sizeRatio: 0.070, minPx: 56, maxPx: 106, phase: 1.4, amp: 6.0 },
    { id: 2, label: 'CapCut World',  arcX: 0.561, arcY: 0.202, sizeRatio: 0.092, minPx: 72, maxPx: 140, phase: 2.6, amp: 6.5 },
    { id: 3, label: 'AIGC 3D',       arcX: 0.642, arcY: 0.295, sizeRatio: 0.066, minPx: 54, maxPx: 100, phase: 4.1, amp: 5.2 }
  ];

  // =========================================================================
  // Subtle Web Audio API Harmonic Chime (unlocked strictly on user gesture)
  // =========================================================================
  let audioCtx = null;
  function getAudio() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration = 0.22, gainPeak = 0.045, type = 'sine', delay = 0) {
    try {
      const ctx = getAudio();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.015, now + duration);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.022);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (_) {
      // Ignore audio errors when autoplay/audio blocked
    }
  }

  function playAirDropStartSound() {
    playTone(587.33, 0.26, 0.04, 'sine', 0);
    playTone(880.0, 0.34, 0.035, 'sine', 0.07);
  }

  function playOrbPopSound(stepIndex) {
    const notes = [659.25, 783.99, 987.77, 1174.66];
    playTone(notes[stepIndex % notes.length], 0.22, 0.035, 'sine', 0);
  }

  function playOrbReceiveSound(stepIndex) {
    const notes = [880.0, 1046.5, 1174.66, 1318.51];
    playTone(notes[stepIndex % notes.length], 0.28, 0.042, 'triangle', 0);
  }

  function playAirDropCompleteSound() {
    playTone(1046.5, 0.42, 0.045, 'sine', 0);
    playTone(1318.51, 0.48, 0.04, 'sine', 0.08);
    playTone(1567.98, 0.62, 0.038, 'sine', 0.16);
  }

  // =========================================================================
  // Ambient Faint Hex / Tech Data Watermark Canvas (Matches Reference Texture)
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

    // Deterministic seeded PRNG so texture looks consistent across resizes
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
    const cy = rect.height * 0.48;

    for (let y = 78; y < rect.height - 96; y += rowStep) {
      for (let x = 24; x < rect.width - 60; x += colStep) {
        if (rand() < 0.42) continue;
        const dx = (x - cx) / (rect.width * 0.42);
        const dy = (y - cy) / (rect.height * 0.42);
        const dist = Math.sqrt(dx * dx + dy * dy);
        // Very faint in center, slightly clearer toward mid-field, soft near borders
        const alpha = Math.max(0.015, Math.min(0.068, 0.02 + dist * 0.036)) * (0.6 + rand() * 0.7);
        const token = WATERMARK_TOKENS[Math.floor(rand() * WATERMARK_TOKENS.length)];
        const jitterX = (rand() - 0.5) * 28;
        const jitterY = (rand() - 0.5) * 8;
        ctx.fillStyle = `rgba(28, 28, 32, ${alpha.toFixed(4)})`;
        ctx.fillText(token, x + jitterX, y + jitterY);
      }
    }
  }

  // =========================================================================
  // Core State Machine for AirDrop Simulation
  // =========================================================================
  const state = {
    mode: 'intro',        // 'intro' | 'arc' | 'dropping' | 'docked'
    holder: 'left',       // Which side currently holds or last sent ('left' | 'right')
    direction: 'L2R',     // 'L2R' | 'R2L'
    isInteractiveAudio: false,

    // Hands physics (smooth spring targets for anatomical reach: X + reach scale + natural tilt)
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

    // Pointer parallax & drag state
    mouseNX: 0,
    mouseNY: 0,
    dragSide: null,
    dragStartX: 0,
    dragDeltaX: 0,
    dragTriggered: false,

    // Active transfer data
    transferStart: 0,
    receivedCount: 0,
    orbTasks: [],         // Per-orb animation keyframes
    waves: [],            // Concentric AirDrop ripple waves on fxCanvas
    particles: [],        // Luminous AirDrop stardust particles
    beamAlpha: 0,
    beamTargetAlpha: 0,
    pillHideTimer: null
  };

  // Live orb render states (for smooth transitions & cursor parallax)
  const orbState = ORB_SPECS.map(() => ({
    x: 0,
    y: 0,
    size: 80,
    scale: 0,
    opacity: 0,
    rot: 0,
    zIndex: 18
  }));

  // Helper easing functions
  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
  function easeInOutCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function easeOutBack(t) {
    const c1 = 1.65;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  }
  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }

  // Compute exact anchor position in heroStage coordinates
  function getAnchorPoint(side) {
    const stageRect = heroStage.getBoundingClientRect();
    const el = side === 'left' ? anchorLeftEl : anchorRightEl;
    const r = el.getBoundingClientRect();
    return {
      x: r.left + r.width * 0.5 - stageRect.left,
      y: r.top + r.height * 0.5 - stageRect.top
    };
  }

  // Compute target arc position & diameter of orb i in heroStage coordinates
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

  // =========================================================================
  // UI Feedback Helpers (AirDrop Pill, Progress Ring, Phone Glows, Docks)
  // =========================================================================
  const RING_CIRC = 47.12;

  function showPill(text, progress = 0, isDone = false, autoHideMs = 0) {
    if (state.pillHideTimer) {
      clearTimeout(state.pillHideTimer);
      state.pillHideTimer = null;
    }
    airdropPillText.textContent = text;
    airdropRingFill.style.strokeDashoffset = String(RING_CIRC * (1 - clamp(progress, 0, 1)));
    airdropPill.classList.add('is-visible');
    airdropPill.classList.toggle('is-done', isDone);

    if (autoHideMs > 0) {
      state.pillHideTimer = setTimeout(() => {
        airdropPill.classList.remove('is-visible');
      }, autoHideMs);
    }
  }

  function updateSenderCue() {
    const canCueLeft = state.mode !== 'dropping' && (state.mode === 'arc' || state.holder === 'left');
    const canCueRight = state.mode !== 'dropping' && state.holder === 'right';
    handLeftEl.classList.toggle('is-ready-sender', canCueLeft);
    handRightEl.classList.toggle('is-ready-sender', canCueRight);

    dockLeftEl.classList.toggle('is-visible', state.mode === 'docked' && state.holder === 'left');
    dockRightEl.classList.toggle('is-visible', state.mode === 'docked' && state.holder === 'right');

    if (state.mode === 'dropping') {
      btnStart.classList.add('is-dropping');
    } else {
      btnStart.classList.remove('is-dropping');
      if (state.mode === 'docked') {
        btnStartLabel.textContent = state.holder === 'right' ? '← AirDrop' : 'AirDrop →';
        heroMicroHint.textContent = state.holder === 'right'
          ? '4 个创意小球已传至右侧手机 · 点击按钮或手机回传至左侧'
          : '4 个创意小球已传至左侧手机 · 点击按钮或手机再次传至右侧';
      } else {
        btnStartLabel.textContent = 'Start';
        heroMicroHint.textContent = '点击 Start、轻触任一手机或将双手拖近，即可触发 AirDrop 逐个传球';
      }
    }
  }

  function spawnWave(x, y, color = 'rgba(0, 122, 255, 0.42)', maxR = 128, duration = 820) {
    state.waves.push({
      x,
      y,
      color,
      maxR,
      start: performance.now(),
      duration
    });
  }

  function spawnParticles(x, y, count = 12, dirX = 1, tint = 'blue') {
    for (let i = 0; i < count; i++) {
      const angle = (Math.random() - 0.5) * Math.PI * 1.4 + (dirX >= 0 ? -0.35 : Math.PI + 0.35);
      const speed = 1.0 + Math.random() * 2.8;
      state.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - Math.random() * 0.9,
        r: 1.5 + Math.random() * 2.6,
        alpha: 0.78 + Math.random() * 0.22,
        life: 0,
        maxLife: 420 + Math.random() * 440,
        tint
      });
    }
  }

  // =========================================================================
  // Intro Sequence: Orbs Appear One-by-One from Left Phone Into Iconic Arc
  // =========================================================================
  function runIntroReveal() {
    state.mode = 'intro';
    state.holder = 'left';
    const now = performance.now();
    const startPt = getAnchorPoint('left');

    // Subtle initial lean-in from left hand (stays strictly within authentic tucked sleeve margin)
    state.leftTargetX = 10;
    state.leftTargetScaleX = 1.025;
    state.leftTargetRot = -1.1;
    handLeftEl.classList.add('is-sending');
    spawnWave(startPt.x, startPt.y, 'rgba(0, 122, 255, 0.34)', 105, 900);

    state.orbTasks = ORB_SPECS.map((_, i) => {
      const slot = getOrbArcSlot(i);
      return {
        orbIdx: i,
        kind: 'intro',
        startTime: now + 260 + i * 240,
        duration: 780,
        fromX: startPt.x,
        fromY: startPt.y,
        toX: slot.x,
        toY: slot.y,
        ctrlX: lerp(startPt.x, slot.x, 0.45),
        ctrlY: Math.min(startPt.y, slot.y) - 54,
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
    }, 1500);
  }

  // =========================================================================
  // Main AirDrop Simulation: Drop 4 Orbs Sequentially One-by-One Across Hands
  // =========================================================================
  function startAirDrop(fromSide, userInitiated = true) {
    if (state.mode === 'dropping') return;
    if (userInitiated) state.isInteractiveAudio = true;

    const toSide = fromSide === 'left' ? 'right' : 'left';
    const dir = fromSide === 'left' ? 'L2R' : 'R2L';
    state.mode = 'dropping';
    state.direction = dir;
    state.receivedCount = 0;
    state.transferStart = performance.now();

    // Hide docks while mid-air
    dockLeftEl.classList.remove('is-visible');
    dockRightEl.classList.remove('is-visible');

    // Move both hands closer together using anatomical shoulder reach (keeps real sleeve flush to edge!)
    const stageW = heroStage.getBoundingClientRect().width;
    const approachPx = clamp(stageW * 0.017, 14, 24);
    state.leftTargetX = approachPx;
    state.leftTargetScaleX = 1.062;
    state.leftTargetRot = -2.1;
    state.rightTargetX = -approachPx;
    state.rightTargetScaleX = 1.062;
    state.rightTargetRot = 2.1;

    const senderEl = fromSide === 'left' ? handLeftEl : handRightEl;
    const receiverEl = toSide === 'left' ? handLeftEl : handRightEl;
    senderEl.classList.add('is-sending');
    receiverEl.classList.remove('is-sending');
    receiverEl.classList.add('is-receiving');
    state.beamTargetAlpha = 1;

    updateSenderCue();
    btnStartLabel.textContent = 'Dropping 0/4';
    showPill(
      fromSide === 'left' ? 'AirDrop · 向右侧传输 0/4' : 'AirDrop · 向左侧传输 0/4',
      0.06,
      false
    );

    if (state.isInteractiveAudio) {
      playAirDropStartSound();
    }

    // Immediate AirDrop proximity ripple burst from sending phone
    const initialSenderPt = getAnchorPoint(fromSide);
    spawnWave(initialSenderPt.x, initialSenderPt.y, 'rgba(0, 122, 255, 0.5)', 145, 920);
    setTimeout(() => {
      const pt = getAnchorPoint(fromSide);
      spawnWave(pt.x, pt.y, 'rgba(56, 189, 248, 0.36)', 170, 960);
    }, 180);

    // Order of orbs: Left->Right launches 0,1,2,3; Right->Left launches 3,2,1,0
    const order = fromSide === 'left' ? [0, 1, 2, 3] : [3, 2, 1, 0];

    // If orbs were visible in the arc, smoothly hide them first so they emerge fresh ONE BY ONE from the sender phone!
    orbState.forEach((o) => {
      o.scale = 0;
      o.opacity = 0;
    });

    const now = performance.now();
    // Staggered by 460ms so each orb clearly appears one by one ("drop时 小球逐个出现")!
    const launchBaseDelay = 340;
    const staggerMs = 460;
    const flightMs = 1280;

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

  // =========================================================================
  // Pointer Dragging Interaction (Drag Either Hand Closer to Trigger AirDrop)
  // =========================================================================
  function bindHandInteraction(handEl, side) {
    let pointerId = null;
    let moved = false;

    handEl.addEventListener('pointerdown', (e) => {
      if (state.mode === 'dropping') return;
      if (e.target.closest('.received-dock')) {
        // Clicking the received dock immediately drops them back!
        e.stopPropagation();
        startAirDrop(side, true);
        return;
      }
      pointerId = e.pointerId;
      moved = false;
      state.dragSide = side;
      state.dragStartX = e.clientX;
      state.dragDeltaX = 0;
      state.dragTriggered = false;
      handEl.classList.add('is-dragging');
      handEl.setPointerCapture(pointerId);
    });

    handEl.addEventListener('pointermove', (e) => {
      if (pointerId !== e.pointerId || state.dragSide !== side) return;
      const rawDx = e.clientX - state.dragStartX;
      if (Math.abs(rawDx) > 6) moved = true;

      // Smooth inward drag reach while keeping sleeve seamlessly anchored to card edge
      const rawInward = side === 'left' ? clamp(rawDx, -10, 88) : clamp(rawDx, -88, 10);
      const frac = clamp(Math.abs(rawInward) / 88, 0, 1);
      const shiftPx = (side === 'left' ? 1 : -1) * Math.min(Math.abs(rawInward) * 0.28, 22);
      state.dragDeltaX = rawInward;

      if (side === 'left') {
        state.leftTargetX = rawInward >= 0 ? shiftPx : rawInward * 0.35;
        state.leftTargetScaleX = rawInward >= 0 ? 1 + frac * 0.075 : 1;
        state.leftTargetRot = rawInward >= 0 ? -frac * 2.6 : 0;
      } else {
        state.rightTargetX = rawInward <= 0 ? shiftPx : rawInward * 0.35;
        state.rightTargetScaleX = rawInward <= 0 ? 1 + frac * 0.075 : 1;
        state.rightTargetRot = rawInward <= 0 ? frac * 2.6 : 0;
      }

      const proximity = Math.abs(rawInward) / 56;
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
          // Crisp click on hand/phone directly launches AirDrop from this side!
          startAirDrop(side, true);
        } else {
          // Spring back to rest if released before threshold
          state.leftTargetX = 0;
          state.leftTargetScaleX = 1;
          state.leftTargetRot = 0;
          state.rightTargetX = 0;
          state.rightTargetScaleX = 1;
          state.rightTargetRot = 0;
        }
      }
      state.dragSide = null;
    };

    handEl.addEventListener('pointerup', endDrag);
    handEl.addEventListener('pointercancel', endDrag);

    // Keyboard accessibility (Enter / Space)
    handEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        startAirDrop(side, true);
      }
    });
  }

  bindHandInteraction(handLeftEl, 'left');
  bindHandInteraction(handRightEl, 'right');

  // Start button triggers AirDrop from current holder side to opposite side
  btnStart.addEventListener('click', () => {
    const sender = state.mode === 'docked' ? state.holder : 'left';
    startAirDrop(sender, true);
  });

  // Clicking any floating orb gives it a playful pulse or launches AirDrop
  orbEls.forEach((el, idx) => {
    el.addEventListener('click', () => {
      if (state.mode === 'arc') {
        const pt = orbState[idx];
        spawnWave(pt.x, pt.y, 'rgba(0, 122, 255, 0.35)', 76, 620);
        spawnParticles(pt.x, pt.y, 8, 1, 'blue');
        state.isInteractiveAudio = true;
        playOrbPopSound(idx);
        startAirDrop(state.holder, true);
      }
    });
  });

  // Subtle ambient cursor parallax across hero stage
  stageCard.addEventListener('pointermove', (e) => {
    const r = stageCard.getBoundingClientRect();
    state.mouseNX = ((e.clientX - r.left) / r.width - 0.5) * 2;
    state.mouseNY = ((e.clientY - r.top) / r.height - 0.5) * 2;
  });

  stageCard.addEventListener('pointerleave', () => {
    state.mouseNX = 0;
    state.mouseNY = 0;
  });

  // =========================================================================
  // FX Canvas Renderer (AirDrop Waves, Soft Transfer Arc Beam, Particles)
  // =========================================================================
  function resizeCanvases() {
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

    // 1. Subtle luminous curved AirDrop energy bridge between phone tips during drop
    state.beamAlpha = lerp(state.beamAlpha, state.beamTargetAlpha, 0.08);
    if (state.beamAlpha > 0.01) {
      const pL = getAnchorPoint('left');
      const pR = getAnchorPoint('right');
      const midX = (pL.x + pR.x) * 0.5;
      const midY = Math.min(pL.y, pR.y) - r.height * 0.22;

      const grad = ctx.createLinearGradient(pL.x, pL.y, pR.x, pR.y);
      grad.addColorStop(0, `rgba(0, 122, 255, ${(0.04 * state.beamAlpha).toFixed(3)})`);
      grad.addColorStop(0.5, `rgba(56, 189, 248, ${(0.24 * state.beamAlpha).toFixed(3)})`);
      grad.addColorStop(1, `rgba(0, 122, 255, ${(0.04 * state.beamAlpha).toFixed(3)})`);

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(pL.x, pL.y);
      ctx.quadraticCurveTo(midX, midY, pR.x, pR.y);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 8]);
      ctx.lineDashOffset = (state.direction === 'L2R' ? -1 : 1) * (now * 0.045);
      ctx.stroke();
      ctx.restore();
    }

    // 2. Concentric AirDrop ripple waves
    for (let i = state.waves.length - 1; i >= 0; i--) {
      const w = state.waves[i];
      const p = (now - w.start) / w.duration;
      if (p >= 1) {
        state.waves.splice(i, 1);
        continue;
      }
      const ep = easeOutCubic(p);
      const radius = 10 + ep * w.maxR;
      const alpha = (1 - p) * (1 - p);

      ctx.save();
      ctx.beginPath();
      ctx.arc(w.x, w.y, radius, 0, Math.PI * 2);
      ctx.strokeStyle = w.color;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = Math.max(1, 3.2 * (1 - p));
      ctx.stroke();

      // Inner soft bloom
      const rg = ctx.createRadialGradient(w.x, w.y, radius * 0.65, w.x, w.y, radius);
      rg.addColorStop(0, 'rgba(56, 189, 248, 0)');
      rg.addColorStop(1, `rgba(56, 189, 248, ${(0.16 * alpha).toFixed(3)})`);
      ctx.fillStyle = rg;
      ctx.fill();
      ctx.restore();
    }

    // 3. Soft AirDrop stardust particles
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const pt = state.particles[i];
      pt.life += 16.6;
      if (pt.life >= pt.maxLife) {
        state.particles.splice(i, 1);
        continue;
      }
      pt.x += pt.vx;
      pt.y += pt.vy;
      pt.vx *= 0.96;
      pt.vy *= 0.96;
      const a = (1 - pt.life / pt.maxLife) * pt.alpha;

      ctx.save();
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      ctx.fillStyle = pt.tint === 'green'
        ? `rgba(16, 185, 129, ${a.toFixed(3)})`
        : `rgba(56, 165, 255, ${a.toFixed(3)})`;
      ctx.fill();
      ctx.restore();
    }
  }

  // =========================================================================
  // Main 60fps Animation Loop
  // =========================================================================
  function tick(now) {
    // 1. Update hands smooth spring transforms + subtle breathing
    const breathe = Math.sin(now * 0.0014) * 2.2;
    state.leftRecoilX = lerp(state.leftRecoilX, 0, 0.14);
    state.rightRecoilX = lerp(state.rightRecoilX, 0, 0.14);

    state.leftX = lerp(state.leftX, state.leftTargetX, 0.11);
    state.leftScaleX = lerp(state.leftScaleX, state.leftTargetScaleX, 0.11);
    state.leftRot = lerp(state.leftRot, state.leftTargetRot, 0.11);
    state.rightX = lerp(state.rightX, state.rightTargetX, 0.11);
    state.rightScaleX = lerp(state.rightScaleX, state.rightTargetScaleX, 0.11);
    state.rightRot = lerp(state.rightRot, state.rightTargetRot, 0.11);

    const pX = state.mouseNX * 3.5;
    const pY = state.mouseNY * 2.8;

    handLeftEl.style.transform =
      `translate3d(${(state.leftX + state.leftRecoilX + pX * 0.4).toFixed(2)}px, ${(breathe + pY * 0.4).toFixed(2)}px, 0) scaleX(${state.leftScaleX.toFixed(4)}) rotate(${state.leftRot.toFixed(2)}deg)`;
    handRightEl.style.transform =
      `translate3d(${(state.rightX + state.rightRecoilX + pX * 0.4).toFixed(2)}px, ${(-breathe * 0.9 + pY * 0.4).toFixed(2)}px, 0) scaleX(${state.rightScaleX.toFixed(4)}) rotate(${state.rightRot.toFixed(2)}deg)`;

    // 2. Update orbs according to state.mode
    if (state.mode === 'intro') {
      let allDone = true;
      for (const task of state.orbTasks) {
        const slot = getOrbArcSlot(task.orbIdx);
        const o = orbState[task.orbIdx];
        o.size = slot.size;

        if (now < task.startTime) {
          allDone = false;
          o.opacity = 0;
          o.scale = 0.1;
          o.x = task.fromX;
          o.y = task.fromY;
          continue;
        }

        if (!task.popped) {
          task.popped = true;
          const pt = getAnchorPoint('left');
          spawnWave(pt.x, pt.y, 'rgba(0, 122, 255, 0.25)', 68, 560);
          spawnParticles(pt.x, pt.y, 7, 1, 'blue');
        }

        const rawT = clamp((now - task.startTime) / task.duration, 0, 1);
        const t = easeOutCubic(rawT);
        const u = 1 - t;
        o.x = u * u * task.fromX + 2 * u * t * task.ctrlX + t * t * slot.x;
        o.y = u * u * task.fromY + 2 * u * t * task.ctrlY + t * t * slot.y;
        o.scale = easeOutBack(clamp(rawT * 1.15, 0, 1));
        o.opacity = clamp(rawT * 3.2, 0, 1);
        o.rot = (1 - t) * -18;

        if (rawT < 1) allDone = false;
        else task.done = true;
      }

      if (allDone) {
        state.mode = 'arc';
        updateSenderCue();
      }
    } else if (state.mode === 'arc') {
      // Gentle living levitation in exact screenshot arc positions + subtle cursor parallax
      for (let i = 0; i < ORB_SPECS.length; i++) {
        const spec = ORB_SPECS[i];
        const slot = getOrbArcSlot(i);
        const o = orbState[i];
        const floatY = Math.sin(now * 0.0019 + spec.phase) * spec.amp;
        const floatX = Math.cos(now * 0.0013 + spec.phase) * (spec.amp * 0.35);
        const depth = 0.7 + i * 0.28;

        o.size = slot.size;
        o.x = slot.x + floatX + state.mouseNX * 7 * depth;
        o.y = slot.y + floatY + state.mouseNY * 5 * depth;
        o.scale = lerp(o.scale, 1, 0.14);
        o.opacity = lerp(o.opacity, 1, 0.14);
        o.rot = Math.sin(now * 0.0012 + spec.phase) * 2.4;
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
          o.opacity = 0;
          o.scale = 0.08;
          o.x = startPt.x;
          o.y = startPt.y;
          continue;
        }

        // First frame this orb emerges from the sender phone ("逐个出现")!
        if (!task.popped) {
          task.popped = true;
          if (fromSide === 'left') state.leftRecoilX = -6;
          else state.rightRecoilX = 6;
          spawnWave(startPt.x, startPt.y, 'rgba(0, 122, 255, 0.44)', 88, 620);
          spawnParticles(startPt.x, startPt.y, 12, dirSign, 'blue');
          if (state.isInteractiveAudio) playOrbPopSound(task.seqIndex);
        }

        const rawT = clamp((now - task.startTime) / task.duration, 0, 1);

        // Smooth cubic Bezier passing cleanly through the orb's arc crest with full clearance below AirDrop pill!
        const t = easeInOutCubic(rawT);
        const peakX = slot.x;
        const peakY = slot.y + stageRect.height * 0.015;

        // 2-segment smooth Bezier via peak (0..0.52 sender -> crest, 0.52..1.0 crest -> receiver)
        let bx, by;
        if (t <= 0.52) {
          const st = t / 0.52;
          const u = 1 - st;
          const cX = lerp(startPt.x, peakX, 0.4);
          const cY = Math.min(startPt.y, peakY) - stageRect.height * 0.032;
          bx = u * u * startPt.x + 2 * u * st * cX + st * st * peakX;
          by = u * u * startPt.y + 2 * u * st * cY + st * st * peakY;
        } else {
          const st = (t - 0.52) / 0.48;
          const u = 1 - st;
          const cX = lerp(peakX, endPt.x, 0.6);
          const cY = Math.min(endPt.y, peakY) - stageRect.height * 0.032;
          bx = u * u * peakX + 2 * u * st * cX + st * st * endPt.x;
          by = u * u * peakY + 2 * u * st * cY + st * st * endPt.y;
        }

        o.x = bx;
        o.y = by;

        // Scale pop-in from phone -> full showcase size across arc -> sleek dive into receiving phone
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

        o.rot = dirSign * (rawT * 28 - 14);
        o.zIndex = 19 + task.seqIndex;

        // Subtle trailing light sparkle in flight
        if (rawT > 0.12 && rawT < 0.86 && Math.random() < 0.28) {
          state.particles.push({
            x: bx + (Math.random() - 0.5) * 14,
            y: by + (Math.random() - 0.5) * 14,
            vx: -dirSign * (0.25 + Math.random() * 0.5),
            vy: (Math.random() - 0.5) * 0.4,
            r: 1.4 + Math.random() * 1.8,
            alpha: 0.45,
            life: 0,
            maxLife: 340,
            tint: 'blue'
          });
        }

        // Landing moment inside receiving phone!
        if (rawT >= 1 && !task.landed) {
          task.landed = true;
          task.done = true;
          state.receivedCount += 1;

          // Tactile phone recoil + emerald/ice reception wave
          if (toSide === 'right') state.rightRecoilX = 9;
          else state.leftRecoilX = -9;

          spawnWave(endPt.x, endPt.y, 'rgba(16, 185, 129, 0.52)', 108, 720);
          spawnParticles(endPt.x, endPt.y, 16, -dirSign, 'green');
          if (state.isInteractiveAudio) playOrbReceiveSound(task.seqIndex);

          const ratio = state.receivedCount / ORB_SPECS.length;
          btnStartLabel.textContent = `Dropping ${state.receivedCount}/4`;
          showPill(
            toSide === 'right'
              ? `AirDrop · 右侧已接收 ${state.receivedCount}/4`
              : `AirDrop · 左侧已接收 ${state.receivedCount}/4`,
            ratio,
            state.receivedCount === ORB_SPECS.length
          );
        }

        if (rawT < 1) allFinished = false;
      }

      if (allFinished) {
        state.mode = 'docked';
        state.holder = toSide;
        state.beamTargetAlpha = 0;

        // Release hands back to graceful resting stance
        state.leftTargetX = 0;
        state.leftTargetScaleX = 1;
        state.leftTargetRot = 0;
        state.rightTargetX = 0;
        state.rightTargetScaleX = 1;
        state.rightTargetRot = 0;
        handLeftEl.classList.remove('is-sending', 'is-receiving');
        handRightEl.classList.remove('is-sending', 'is-receiving');

        if (state.isInteractiveAudio) playAirDropCompleteSound();

        const finalEnd = getAnchorPoint(toSide);
        spawnWave(finalEnd.x, finalEnd.y, 'rgba(16, 185, 129, 0.55)', 155, 1000);

        showPill(
          toSide === 'right' ? 'AirDrop 完成 · 4 个小球已送达右侧' : 'AirDrop 完成 · 4 个小球已送达左侧',
          1,
          true,
          2800
        );
        updateSenderCue();
      }
    } else if (state.mode === 'docked') {
      // Keep orbs tucked cleanly inside the receiving phone tip (ready for return drop)
      const pt = getAnchorPoint(state.holder);
      for (let i = 0; i < ORB_SPECS.length; i++) {
        orbState[i].x = pt.x;
        orbState[i].y = pt.y;
        orbState[i].scale = 0.08;
        orbState[i].opacity = 0;
      }
    }

    // 3. Apply transforms to all 4 orb DOM nodes
    for (let i = 0; i < orbEls.length; i++) {
      const el = orbEls[i];
      const o = orbState[i];
      el.style.width = `${o.size.toFixed(1)}px`;
      el.style.height = `${o.size.toFixed(1)}px`;
      el.style.opacity = o.opacity.toFixed(3);
      el.style.zIndex = String(o.zIndex);
      el.style.pointerEvents = o.opacity > 0.5 ? 'auto' : 'none';
      el.style.transform =
        `translate3d(${(o.x - o.size * 0.5).toFixed(2)}px, ${(o.y - o.size * 0.5).toFixed(2)}px, 0) scale(${o.scale.toFixed(4)}) rotate(${o.rot.toFixed(2)}deg)`;
    }

    // 4. Render FX canvas
    renderFx(now);

    requestAnimationFrame(tick);
  }

  // =========================================================================
  // Clean Interactive Modal for Header Nav / Login / Contact
  // =========================================================================
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');
  const modalEyebrow = document.getElementById('modalEyebrow');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalBody = document.getElementById('modalBody');

  const NAV_CONTENT = {
    platform: {
      eyebrow: 'PLATFORM',
      title: 'Creative AIGC Studio',
      desc: 'End-to-end visual production infrastructure blending generative pipelines, 3D motion, and real-time brand asset collaboration.',
      chips: ['AIGC Visual Engine', '3D & Motion', 'Instant AirDrop Sync', 'Brand Design System']
    },
    solutions: {
      eyebrow: 'SOLUTIONS',
      title: 'Built for Global Brands',
      desc: 'Trusted by CapCut, ByteDance, Tencent Yuanbao, Audi, FAW Hongqi, NIKE, OPPO, Midea, Dreame, and Meituan Green.',
      chips: ['Campaign Launch', 'Social Video Systems', 'Interactive WebGL', 'AI Key Visuals']
    },
    developers: {
      eyebrow: 'DEVELOPERS',
      title: 'Open Creative SDK',
      desc: 'Integrate automated asset rendering, shader pipelines, and cross-device AirDrop previews directly into your production workflow.',
      chips: ['REST & Webhooks', 'Asset Graph API', 'WebGPU Shaders', 'Plugin CLI']
    },
    company: {
      eyebrow: 'COMPANY',
      title: 'About IF Creative',
      desc: 'IF Creative is a next-generation creative technology studio focused on creativity, visual storytelling, AIGC, and frontier tech.',
      chips: ['Creativity', 'Visual Craft', 'AIGC Research', 'Creative Tech']
    }
  };

  function openModal(config) {
    modalEyebrow.textContent = config.eyebrow;
    modalTitle.textContent = config.title;
    modalDesc.textContent = config.desc;
    modalBody.innerHTML = '';

    if (config.chips) {
      const list = document.createElement('div');
      list.className = 'modal-pill-list';
      config.chips.forEach((txt) => {
        const chip = document.createElement('span');
        chip.className = 'modal-chip';
        chip.textContent = txt;
        list.appendChild(chip);
      });
      modalBody.appendChild(list);
    }

    if (config.formType) {
      const form = document.createElement('form');
      form.style.display = 'flex';
      form.style.flexDirection = 'column';
      form.style.gap = '10px';
      form.innerHTML = config.formType === 'login'
        ? `
          <input class="modal-input" type="email" required placeholder="Work Email" />
          <input class="modal-input" type="password" required placeholder="Password" />
          <button class="modal-submit" type="submit">Continue to IF Creative</button>
        `
        : `
          <input class="modal-input" type="text" required placeholder="Your Name / Brand" />
          <input class="modal-input" type="email" required placeholder="Email Address" />
          <input class="modal-input" type="text" placeholder="Tell us about your project" />
          <button class="modal-submit" type="submit">Send Inquiry</button>
        `;
      form.addEventListener('submit', (ev) => {
        ev.preventDefault();
        modalBody.innerHTML = '<div class="modal-chip" style="background:#e6f9f0;color:#0b7a4b;padding:12px 14px;border-radius:10px;">Submitted — our team will reach out shortly.</div>';
      });
      modalBody.appendChild(form);
    }

    modalBackdrop.classList.add('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    modalBackdrop.classList.remove('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.nav-link').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-nav');
      if (NAV_CONTENT[key]) openModal(NAV_CONTENT[key]);
    });
  });

  document.getElementById('btnLogin').addEventListener('click', () => {
    openModal({
      eyebrow: 'MEMBER ACCESS',
      title: 'Log in to IF Creative',
      desc: 'Access your brand asset workspace, AIGC renders, and interactive client showcases.',
      formType: 'login'
    });
  });

  document.getElementById('btnContact').addEventListener('click', () => {
    openModal({
      eyebrow: 'COLLABORATE',
      title: 'Start a Project',
      desc: 'Let us craft your next visual identity, AIGC campaign, or interactive digital launch.',
      formType: 'contact'
    });
  });

  document.getElementById('brandHome').addEventListener('click', (e) => {
    e.preventDefault();
    if (state.mode !== 'dropping') {
      runIntroReveal();
    }
  });

  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // =========================================================================
  // Boot Sequence
  // =========================================================================
  window.addEventListener('resize', resizeCanvases);
  resizeCanvases();

  // Wait briefly for hand images to lay out so anchor coordinates are exact
  const boot = () => {
    resizeCanvases();
    runIntroReveal();
    requestAnimationFrame(tick);
  };

  if (document.readyState === 'complete') {
    boot();
  } else {
    window.addEventListener('load', boot, { once: true });
  }
})();
