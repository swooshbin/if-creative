/* ==========================================================================
   IF Creative — Living Renaissance Fresco Engine (WebGL2)
   - Deterministic 12.0s seamless periodic loop (integer harmonics only)
   - Continuous C2 compact-support anatomical bone-field deformation for every
     person in "School of Athens x IF Creative" (zero cutouts, zero seams)
   - Strict architectural pinning (arches, columns, statues, floor & IF CREATIVE
     stone plaque remain mathematically static — zero distortion / zero 穿帮)
   - Volumetric top cathedral Tyndall sunlight shafts (丁达尔效应) + subtle
     beam-only sunlit micro-motes
   ========================================================================== */
(() => {
  'use strict';

  const LOOP_DURATION = 12.0; // Exact seamless cycle in seconds
  const TWO_PI = Math.PI * 2;
  const IMG_ASPECT = 2.0;     // 2000 x 1000 source artwork

  // =========================================================================
  // ANATOMICAL CHARACTER RIGS — Mapped directly from 2000x1000 coordinate grid
  // Each bone uses compact-support Wendland C2 falloff: w = (1 - r^2)^3 (0 for r >= 1)
  // Coordinates are normalized UV in [0..1] x [0..1] (y=0 top, y=1 bottom).
  // Actions:
  //   'wing'     -> flapping wing around shoulder pivot
  //   'nod'      -> gentle conversational / pensive head nod & tilt around neck
  //   'look'     -> side-to-side / curious scan (e.g., VR glasses, onlookers)
  //   'write'    -> brisk rhythmic scribbling / drawing strokes (quill / compass)
  //   'type'     -> bursty creative keyboard typing + micro-pause rhythm
  //   'tap'      -> playful smartphone thumb tap / swipe rhythm
  //   'gesture'  -> expressive debating / pointing / globe-lifting / waving limb
  //   'breath'   -> natural seated or standing chest breathing anchored at waist
  //   'sway'     -> soft cape/robe hover or relaxed swinging foot tap
  // =========================================================================
  const BONES = [
    // =======================================================================
    // ZONE A: TOP-LEFT CHERUB WITH SMARTPHONE (u: 0.008..0.120, v: 0.015..0.195)
    // Carefully bounded strictly above/left of the golden Greek-key arch!
    // =======================================================================
    { name: 'cherub-wing-l',   cx: 0.043, cy: 0.052, rx: 0.030, ry: 0.036, ang: -0.45, px: 0.062, py: 0.068, act: 'wing',    freq: 3, ph: 0.00, amp: 0.165, dx: 0.0010, dy: 0.0028 },
    { name: 'cherub-wing-r',   cx: 0.105, cy: 0.044, rx: 0.018, ry: 0.022, ang:  0.42, px: 0.094, py: 0.056, act: 'wing',    freq: 3, ph: 0.08, amp: -0.155, dx: -0.0006, dy: 0.0022 },
    { name: 'cherub-head',     cx: 0.081, cy: 0.052, rx: 0.016, ry: 0.028, ang:  0.05, px: 0.078, py: 0.076, act: 'nod',     freq: 2, ph: 0.40, amp: 0.078, dx: 0.0008, dy: 0.0018 },
    { name: 'cherub-phone',    cx: 0.091, cy: 0.086, rx: 0.013, ry: 0.022, ang: -0.18, px: 0.081, py: 0.098, act: 'tap',     freq: 4, ph: 0.20, amp: 0.082, dx: 0.0018, dy: 0.0022 },
    { name: 'cherub-robe',     cx: 0.044, cy: 0.124, rx: 0.031, ry: 0.046, ang:  0.55, px: 0.068, py: 0.090, act: 'sway',    freq: 2, ph: 0.90, amp: 0.072, dx: 0.0018, dy: 0.0032 },

    // =======================================================================
    // ZONE B: LEFT ARCH & PEDESTAL READERS (u: 0.07..0.22, v: 0.36..0.72)
    // =======================================================================
    // Peeking background head behind orange-cloak man
    { name: 'left-peek-head',  cx: 0.107, cy: 0.390, rx: 0.012, ry: 0.022, ang:  0.00, px: 0.107, py: 0.410, act: 'nod',     freq: 1, ph: 1.40, amp: 0.048 },
    // Orange-cloaked rushing man with tablet
    { name: 'orange-man-head', cx: 0.136, cy: 0.388, rx: 0.014, ry: 0.026, ang:  0.05, px: 0.131, py: 0.414, act: 'nod',     freq: 2, ph: 0.35, amp: 0.064, dx: 0.0008, dy: 0.0010 },
    { name: 'orange-man-body', cx: 0.120, cy: 0.455, rx: 0.028, ry: 0.056, ang: -0.12, px: 0.120, py: 0.510, act: 'breath',  freq: 2, ph: 0.35, amp: 0.024, dx: 0.0014, dy: 0.0014 },
    // Red-beret man debating & gesturing
    { name: 'beret-man-head',  cx: 0.161, cy: 0.391, rx: 0.014, ry: 0.028, ang:  0.00, px: 0.160, py: 0.416, act: 'nod',     freq: 2, ph: 3.45, amp: 0.058 },
    { name: 'beret-man-hand',  cx: 0.186, cy: 0.472, rx: 0.022, ry: 0.026, ang:  0.15, px: 0.170, py: 0.460, act: 'gesture', freq: 2, ph: 0.85, amp: 0.088, dx: 0.0016, dy: 0.0024 },
    { name: 'beret-man-body',  cx: 0.160, cy: 0.470, rx: 0.018, ry: 0.050, ang:  0.00, px: 0.160, py: 0.520, act: 'breath',  freq: 1, ph: 2.10, amp: 0.022 },

    // Pedestal Book Reading Group (left margin, super expressive!)
    { name: 'ped-child-head',  cx: 0.084, cy: 0.570, rx: 0.013, ry: 0.024, ang:  0.10, px: 0.082, py: 0.592, act: 'nod',     freq: 3, ph: 0.55, amp: 0.072, dy: 0.0015 },
    { name: 'ped-child-arm',   cx: 0.095, cy: 0.618, rx: 0.018, ry: 0.032, ang:  0.20, px: 0.082, py: 0.620, act: 'gesture', freq: 2, ph: 0.60, amp: 0.055, dx: 0.0012 },
    { name: 'ped-elder-head',  cx: 0.101, cy: 0.554, rx: 0.012, ry: 0.026, ang:  0.00, px: 0.101, py: 0.580, act: 'nod',     freq: 1, ph: 2.70, amp: 0.052 },
    { name: 'ped-peek-head',   cx: 0.137, cy: 0.562, rx: 0.013, ry: 0.024, ang:  0.00, px: 0.137, py: 0.584, act: 'nod',     freq: 2, ph: 1.90, amp: 0.058 },
    { name: 'blue-rdr-head',   cx: 0.157, cy: 0.562, rx: 0.017, ry: 0.032, ang: -0.08, px: 0.161, py: 0.594, act: 'nod',     freq: 2, ph: 0.15, amp: 0.068, dx: -0.0010, dy: 0.0016 },
    { name: 'blue-rdr-arm',    cx: 0.158, cy: 0.618, rx: 0.024, ry: 0.034, ang:  0.30, px: 0.172, py: 0.625, act: 'gesture', freq: 2, ph: 0.45, amp: 0.055, dy: 0.0018 },
    { name: 'ped-boy-head',    cx: 0.189, cy: 0.614, rx: 0.014, ry: 0.028, ang:  0.00, px: 0.189, py: 0.642, act: 'look',    freq: 2, ph: 2.35, amp: 0.065, dy: 0.0014 },

    // =======================================================================
    // ZONE C: FOREGROUND LEFT SCHOLARS (Epicurus, Pythagoras, Hypatia, Averroes)
    // Carefully stops at u >= 0.176 near bottom so IF CREATIVE plaque NEVER moves!
    // =======================================================================
    // Bald bearded scribe (Epicurus/Zeno) writing
    { name: 'epicurus-head',   cx: 0.200, cy: 0.728, rx: 0.016, ry: 0.030, ang:  0.12, px: 0.194, py: 0.754, act: 'nod',     freq: 2, ph: 1.25, amp: 0.058 },
    { name: 'epicurus-write',  cx: 0.194, cy: 0.790, rx: 0.016, ry: 0.022, ang:  0.00, px: 0.184, py: 0.790, act: 'write',   freq: 4, ph: 0.30, amp: 0.060, dx: 0.0022, dy: 0.0012 },
    // Green-robed scholar leaning over Pythagoras
    { name: 'turban-head',     cx: 0.242, cy: 0.628, rx: 0.018, ry: 0.028, ang:  0.22, px: 0.230, py: 0.648, act: 'nod',     freq: 2, ph: 2.50, amp: 0.068, dy: 0.0014 },
    { name: 'turban-body',     cx: 0.218, cy: 0.668, rx: 0.026, ry: 0.038, ang: -0.20, px: 0.214, py: 0.700, act: 'breath',  freq: 2, ph: 2.50, amp: 0.024 },
    // Pythagoras writing in large ledger
    { name: 'pythag-head',     cx: 0.261, cy: 0.688, rx: 0.016, ry: 0.032, ang:  0.15, px: 0.252, py: 0.718, act: 'nod',     freq: 2, ph: 0.70, amp: 0.072, dy: 0.0018 },
    { name: 'pythag-write',    cx: 0.270, cy: 0.760, rx: 0.022, ry: 0.036, ang: -0.25, px: 0.248, py: 0.758, act: 'write',   freq: 4, ph: 1.10, amp: 0.075, dx: 0.0030, dy: 0.0024 },
    { name: 'pythag-body',     cx: 0.244, cy: 0.758, rx: 0.024, ry: 0.052, ang:  0.00, px: 0.244, py: 0.810, act: 'breath',  freq: 1, ph: 0.70, amp: 0.024 },
    { name: 'pythag-robe-low', cx: 0.252, cy: 0.892, rx: 0.036, ry: 0.042, ang:  0.00, px: 0.252, py: 0.935, act: 'breath',  freq: 2, ph: 0.70, amp: 0.022, dx: 0.0010 },
    // Youth holding geometric blackboard
    { name: 'board-kid-head',  cx: 0.285, cy: 0.692, rx: 0.015, ry: 0.028, ang:  0.00, px: 0.287, py: 0.720, act: 'look',    freq: 1, ph: 3.10, amp: 0.060 },
    // White-robed figure (Hypatia)
    { name: 'hypatia-head',    cx: 0.309, cy: 0.550, rx: 0.014, ry: 0.028, ang:  0.00, px: 0.308, py: 0.580, act: 'look',    freq: 1, ph: 4.20, amp: 0.052 },
    { name: 'hypatia-body',    cx: 0.305, cy: 0.640, rx: 0.026, ry: 0.062, ang:  0.00, px: 0.305, py: 0.700, act: 'breath',  freq: 1, ph: 4.20, amp: 0.022 },
    // Standing yellow/red scholar holding book (Parmenides)
    { name: 'parmen-head',     cx: 0.336, cy: 0.568, rx: 0.016, ry: 0.030, ang:  0.12, px: 0.342, py: 0.598, act: 'nod',     freq: 2, ph: 1.65, amp: 0.058 },
    { name: 'parmen-hands',    cx: 0.371, cy: 0.680, rx: 0.026, ry: 0.038, ang: -0.35, px: 0.352, py: 0.648, act: 'gesture', freq: 2, ph: 1.85, amp: 0.062, dy: 0.0020 },
    { name: 'parmen-body',     cx: 0.352, cy: 0.660, rx: 0.024, ry: 0.068, ang:  0.00, px: 0.352, py: 0.728, act: 'breath',  freq: 1, ph: 1.65, amp: 0.020 },

    // =======================================================================
    // ZONE D: UPPER-LEFT SOCRATES & ALCIBIADES GROUP (u: 0.19..0.44, v: 0.35..0.60)
    // =======================================================================
    // Red-sleeved pointing man
    { name: 'pointer-arm',     cx: 0.220, cy: 0.402, rx: 0.026, ry: 0.015, ang:  0.15, px: 0.246, py: 0.415, act: 'gesture', freq: 2, ph: 0.25, amp: 0.082, dx: -0.0022, dy: 0.0016 },
    { name: 'pointer-head',    cx: 0.247, cy: 0.390, rx: 0.012, ry: 0.024, ang:  0.00, px: 0.247, py: 0.412, act: 'nod',     freq: 2, ph: 0.25, amp: 0.056 },
    // Helmeted Alcibiades
    { name: 'alcib-head',      cx: 0.272, cy: 0.382, rx: 0.016, ry: 0.034, ang:  0.00, px: 0.272, py: 0.414, act: 'nod',     freq: 1, ph: 1.15, amp: 0.058 },
    { name: 'alcib-body',      cx: 0.268, cy: 0.478, rx: 0.022, ry: 0.066, ang:  0.00, px: 0.268, py: 0.545, act: 'breath',  freq: 1, ph: 1.15, amp: 0.022 },
    // Two background listeners behind Alcibiades
    { name: 'alcib-bg1',       cx: 0.294, cy: 0.400, rx: 0.014, ry: 0.030, ang:  0.00, px: 0.294, py: 0.428, act: 'nod',     freq: 2, ph: 2.80, amp: 0.048 },
    // Curly blue-robed Xenophon thinking/scratching near ear
    { name: 'xenoph-head',     cx: 0.326, cy: 0.392, rx: 0.015, ry: 0.028, ang:  0.00, px: 0.326, py: 0.418, act: 'nod',     freq: 2, ph: 3.60, amp: 0.058 },
    { name: 'xenoph-body',     cx: 0.324, cy: 0.478, rx: 0.020, ry: 0.058, ang:  0.00, px: 0.324, py: 0.535, act: 'breath',  freq: 1, ph: 3.60, amp: 0.020 },
    // Socrates counting points on fingers
    { name: 'socrates-head',   cx: 0.357, cy: 0.392, rx: 0.014, ry: 0.028, ang:  0.00, px: 0.360, py: 0.420, act: 'nod',     freq: 2, ph: 0.50, amp: 0.066 },
    { name: 'socrates-hands',  cx: 0.340, cy: 0.455, rx: 0.018, ry: 0.024, ang:  0.00, px: 0.354, py: 0.460, act: 'gesture', freq: 3, ph: 0.50, amp: 0.072, dx: -0.0014, dy: 0.0018 },
    { name: 'socrates-body',   cx: 0.362, cy: 0.485, rx: 0.020, ry: 0.064, ang:  0.00, px: 0.362, py: 0.548, act: 'breath',  freq: 1, ph: 0.50, amp: 0.022 },
    // Purple-robed bearded elder
    { name: 'purple-eld-head', cx: 0.391, cy: 0.405, rx: 0.014, ry: 0.028, ang:  0.00, px: 0.391, py: 0.432, act: 'nod',     freq: 1, ph: 2.25, amp: 0.050 },
    { name: 'purple-eld-body', cx: 0.391, cy: 0.488, rx: 0.018, ry: 0.056, ang:  0.00, px: 0.391, py: 0.544, act: 'breath',  freq: 1, ph: 2.25, amp: 0.020 },

    // =======================================================================
    // ZONE E: CENTER MASTERS — PLATO, ARISTOTLE, HERACLITUS, DIOGENES
    // =======================================================================
    // Left cluster beside Plato
    { name: 'blonde-sch-head', cx: 0.425, cy: 0.422, rx: 0.014, ry: 0.026, ang:  0.00, px: 0.424, py: 0.448, act: 'look',    freq: 1, ph: 5.10, amp: 0.052 },
    { name: 'blonde-sch-body', cx: 0.420, cy: 0.512, rx: 0.020, ry: 0.062, ang:  0.00, px: 0.420, py: 0.574, act: 'breath',  freq: 1, ph: 5.10, amp: 0.020 },
    { name: 'plato-bg-heads',  cx: 0.446, cy: 0.415, rx: 0.018, ry: 0.028, ang:  0.00, px: 0.446, py: 0.442, act: 'nod',     freq: 2, ph: 4.00, amp: 0.048 },

    // PLATO (pointing to heavens, debating Aristotle)
    { name: 'plato-head',      cx: 0.487, cy: 0.402, rx: 0.015, ry: 0.030, ang:  0.00, px: 0.487, py: 0.432, act: 'nod',     freq: 2, ph: 0.00, amp: 0.058 },
    { name: 'plato-arm',       cx: 0.464, cy: 0.418, rx: 0.014, ry: 0.046, ang: -0.05, px: 0.472, py: 0.456, act: 'gesture', freq: 2, ph: 0.00, amp: 0.065, dy: -0.0032 },
    { name: 'plato-body',      cx: 0.487, cy: 0.518, rx: 0.024, ry: 0.082, ang:  0.00, px: 0.487, py: 0.600, act: 'breath',  freq: 1, ph: 0.00, amp: 0.022 },

    // ARISTOTLE (palm-down gesture, counter-phase debate with Plato!)
    { name: 'aristotle-head',  cx: 0.531, cy: 0.402, rx: 0.015, ry: 0.030, ang:  0.00, px: 0.531, py: 0.432, act: 'nod',     freq: 2, ph: 3.14, amp: 0.058 },
    { name: 'aristotle-hand',  cx: 0.520, cy: 0.462, rx: 0.022, ry: 0.024, ang:  0.00, px: 0.536, py: 0.458, act: 'gesture', freq: 2, ph: 3.14, amp: 0.075, dy: 0.0026 },
    { name: 'aristotle-body',  cx: 0.536, cy: 0.522, rx: 0.026, ry: 0.084, ang:  0.00, px: 0.536, py: 0.606, act: 'breath',  freq: 1, ph: 3.14, amp: 0.022 },

    // HERACLITUS / MICHELANGELO (resting chin, writing on marble block + thoughtful boot tap)
    { name: 'heracl-head',     cx: 0.442, cy: 0.688, rx: 0.019, ry: 0.034, ang:  0.05, px: 0.452, py: 0.728, act: 'nod',     freq: 1, ph: 1.80, amp: 0.062 },
    { name: 'heracl-write',    cx: 0.464, cy: 0.766, rx: 0.020, ry: 0.022, ang:  0.00, px: 0.445, py: 0.765, act: 'write',   freq: 3, ph: 0.90, amp: 0.066, dx: 0.0028, dy: 0.0016 },
    { name: 'heracl-body',     cx: 0.425, cy: 0.780, rx: 0.030, ry: 0.068, ang:  0.10, px: 0.425, py: 0.848, act: 'breath',  freq: 1, ph: 1.80, amp: 0.024 },
    { name: 'heracl-boot',     cx: 0.420, cy: 0.904, rx: 0.018, ry: 0.032, ang: -0.35, px: 0.422, py: 0.870, act: 'sway',    freq: 2, ph: 0.40, amp: 0.065, dy: 0.0018 },

    // DIOGENES (sprawled on marble steps, waving scroll & tapping foot!)
    { name: 'diogenes-head',   cx: 0.580, cy: 0.642, rx: 0.015, ry: 0.028, ang:  0.00, px: 0.582, py: 0.668, act: 'nod',     freq: 1, ph: 2.40, amp: 0.058 },
    { name: 'diogenes-scroll', cx: 0.626, cy: 0.708, rx: 0.022, ry: 0.032, ang:  0.20, px: 0.612, py: 0.714, act: 'gesture', freq: 2, ph: 0.65, amp: 0.095, dx: 0.0014, dy: -0.0020 },
    { name: 'diogenes-body',   cx: 0.594, cy: 0.698, rx: 0.028, ry: 0.042, ang: -0.25, px: 0.592, py: 0.735, act: 'breath',  freq: 1, ph: 2.40, amp: 0.026 },
    { name: 'diogenes-foot',   cx: 0.628, cy: 0.774, rx: 0.024, ry: 0.024, ang:  0.30, px: 0.604, py: 0.758, act: 'sway',    freq: 2, ph: 1.20, amp: 0.068, dy: 0.0018 },

    // =======================================================================
    // ZONE F: CENTER-RIGHT DEBATE CLUSTER & STAIR SCHOLARS (u: 0.56..0.72)
    // =======================================================================
    { name: 'r-chat-1',        cx: 0.575, cy: 0.412, rx: 0.015, ry: 0.028, ang:  0.00, px: 0.575, py: 0.438, act: 'nod',     freq: 2, ph: 1.30, amp: 0.054 },
    { name: 'r-chat-2',        cx: 0.592, cy: 0.414, rx: 0.014, ry: 0.026, ang:  0.00, px: 0.592, py: 0.438, act: 'nod',     freq: 2, ph: 4.30, amp: 0.054 },
    // Tall bald elder in golden-orange robe
    { name: 'gold-eld-head',   cx: 0.608, cy: 0.402, rx: 0.014, ry: 0.028, ang:  0.00, px: 0.608, py: 0.430, act: 'nod',     freq: 1, ph: 0.80, amp: 0.052 },
    { name: 'gold-eld-body',   cx: 0.614, cy: 0.515, rx: 0.024, ry: 0.082, ang:  0.00, px: 0.614, py: 0.598, act: 'breath',  freq: 1, ph: 0.80, amp: 0.022 },
    // Red-robed back-turned + neighbor
    { name: 'red-back-head',   cx: 0.646, cy: 0.415, rx: 0.018, ry: 0.026, ang:  0.00, px: 0.646, py: 0.440, act: 'nod',     freq: 2, ph: 2.15, amp: 0.050 },
    // Green-robed man stepping up stairs & gesturing
    { name: 'stair-man-head',  cx: 0.653, cy: 0.478, rx: 0.014, ry: 0.026, ang:  0.00, px: 0.654, py: 0.502, act: 'nod',     freq: 2, ph: 0.95, amp: 0.058 },
    { name: 'stair-man-hand',  cx: 0.634, cy: 0.562, rx: 0.018, ry: 0.026, ang:  0.25, px: 0.648, py: 0.548, act: 'gesture', freq: 2, ph: 0.95, amp: 0.082, dy: 0.0020 },
    { name: 'stair-man-body',  cx: 0.662, cy: 0.578, rx: 0.024, ry: 0.072, ang:  0.00, px: 0.662, py: 0.650, act: 'breath',  freq: 1, ph: 0.95, amp: 0.024 },
    // Purple-cloaked bearded man right of stair man
    { name: 'purp-r-head',     cx: 0.672, cy: 0.450, rx: 0.014, ry: 0.026, ang:  0.00, px: 0.676, py: 0.474, act: 'nod',     freq: 2, ph: 3.90, amp: 0.058 },
    { name: 'purp-r-body',     cx: 0.688, cy: 0.532, rx: 0.022, ry: 0.062, ang:  0.00, px: 0.688, py: 0.594, act: 'breath',  freq: 1, ph: 3.90, amp: 0.020 },

    // =======================================================================
    // ZONE G: UPPER-RIGHT SCRIBE, LEANING MAN, CRIMSON ELDER & RIGHT TRIO
    // =======================================================================
    // Seated scribe writing on knee & bouncing crossed foot!
    { name: 'scribe-r-head',   cx: 0.724, cy: 0.478, rx: 0.014, ry: 0.026, ang:  0.08, px: 0.724, py: 0.502, act: 'nod',     freq: 2, ph: 1.50, amp: 0.062 },
    { name: 'scribe-r-write',  cx: 0.724, cy: 0.518, rx: 0.018, ry: 0.022, ang:  0.00, px: 0.714, py: 0.518, act: 'write',   freq: 4, ph: 0.60, amp: 0.060, dx: 0.0020, dy: 0.0014 },
    { name: 'scribe-r-foot',   cx: 0.746, cy: 0.556, rx: 0.016, ry: 0.020, ang:  0.35, px: 0.732, py: 0.538, act: 'sway',    freq: 3, ph: 0.20, amp: 0.095, dy: 0.0022 },
    // Leaning philosopher on pillar
    { name: 'lean-man-head',   cx: 0.750, cy: 0.418, rx: 0.015, ry: 0.028, ang:  0.10, px: 0.758, py: 0.442, act: 'nod',     freq: 1, ph: 2.90, amp: 0.056 },
    { name: 'lean-man-body',   cx: 0.768, cy: 0.508, rx: 0.022, ry: 0.062, ang: -0.08, px: 0.768, py: 0.570, act: 'breath',  freq: 1, ph: 2.90, amp: 0.022 },
    // Crimson-robed bald elder
    { name: 'crim-eld-head',   cx: 0.830, cy: 0.392, rx: 0.015, ry: 0.030, ang:  0.00, px: 0.830, py: 0.422, act: 'nod',     freq: 1, ph: 4.50, amp: 0.052 },
    { name: 'crim-eld-body',   cx: 0.830, cy: 0.498, rx: 0.024, ry: 0.072, ang:  0.00, px: 0.830, py: 0.570, act: 'breath',  freq: 1, ph: 4.50, amp: 0.020 },
    // Upper-right conversing trio (white-hooded sage + purple man + peeking face by arch)
    { name: 'hood-sage-head',  cx: 0.888, cy: 0.408, rx: 0.014, ry: 0.028, ang:  0.00, px: 0.888, py: 0.436, act: 'nod',     freq: 2, ph: 0.45, amp: 0.064 },
    { name: 'hood-sage-body',  cx: 0.885, cy: 0.495, rx: 0.020, ry: 0.052, ang:  0.00, px: 0.885, py: 0.545, act: 'breath',  freq: 1, ph: 0.45, amp: 0.022 },
    { name: 'r-trio-head',     cx: 0.907, cy: 0.412, rx: 0.013, ry: 0.028, ang:  0.00, px: 0.907, py: 0.438, act: 'nod',     freq: 2, ph: 3.55, amp: 0.064 },
    { name: 'r-arch-peek',     cx: 0.921, cy: 0.413, rx: 0.008, ry: 0.022, ang:  0.00, px: 0.921, py: 0.434, act: 'look',    freq: 2, ph: 1.25, amp: 0.062 },

    // =======================================================================
    // ZONE H: EUCLID & HIS 4 GEOMETRY STUDENTS (u: 0.68..0.88, v: 0.59..0.91)
    // =======================================================================
    // Green-tunic leaning student on left
    { name: 'euc-std1-head',   cx: 0.748, cy: 0.642, rx: 0.016, ry: 0.028, ang:  0.12, px: 0.736, py: 0.654, act: 'nod',     freq: 2, ph: 0.80, amp: 0.068, dx: 0.0010, dy: 0.0014 },
    { name: 'euc-std1-body',   cx: 0.715, cy: 0.695, rx: 0.026, ry: 0.056, ang:  0.22, px: 0.712, py: 0.750, act: 'breath',  freq: 2, ph: 0.80, amp: 0.024 },
    // Kneeling blue-sleeved student in foreground
    { name: 'euc-std2-head',   cx: 0.765, cy: 0.768, rx: 0.016, ry: 0.028, ang:  0.10, px: 0.756, py: 0.794, act: 'nod',     freq: 2, ph: 2.00, amp: 0.064 },
    { name: 'euc-std2-body',   cx: 0.734, cy: 0.822, rx: 0.026, ry: 0.048, ang: -0.15, px: 0.734, py: 0.868, act: 'breath',  freq: 1, ph: 2.00, amp: 0.022 },
    // Seated student looking up in realization
    { name: 'euc-std3-head',   cx: 0.772, cy: 0.696, rx: 0.015, ry: 0.028, ang: -0.08, px: 0.774, py: 0.722, act: 'look',    freq: 2, ph: 1.40, amp: 0.064 },
    // Blue/pink student leaning down & gesturing
    { name: 'euc-std4-head',   cx: 0.798, cy: 0.625, rx: 0.016, ry: 0.028, ang:  0.00, px: 0.798, py: 0.652, act: 'nod',     freq: 2, ph: 3.10, amp: 0.064 },
    { name: 'euc-std4-hand',   cx: 0.772, cy: 0.652, rx: 0.016, ry: 0.022, ang:  0.00, px: 0.786, py: 0.648, act: 'gesture', freq: 2, ph: 3.10, amp: 0.072, dy: 0.0018 },
    // EUCLID bending down drawing with brass compass
    { name: 'euclid-head',     cx: 0.812, cy: 0.732, rx: 0.018, ry: 0.032, ang:  0.20, px: 0.828, py: 0.718, act: 'nod',     freq: 2, ph: 0.10, amp: 0.062 },
    { name: 'euclid-compass',  cx: 0.796, cy: 0.848, rx: 0.018, ry: 0.056, ang:  0.10, px: 0.806, py: 0.784, act: 'write',   freq: 3, ph: 0.10, amp: 0.064, dx: 0.0028, dy: 0.0016 },
    { name: 'euclid-back',     cx: 0.848, cy: 0.745, rx: 0.028, ry: 0.066, ang:  0.00, px: 0.848, py: 0.810, act: 'breath',  freq: 1, ph: 0.10, amp: 0.024 },

    // =======================================================================
    // ZONE I: ZOROASTER (GLOBE), RAPHAEL, FAR-RIGHT LAPTOP HERO & BOTTOM-RIGHT VR HERO
    // =======================================================================
    // Zoroaster/Ptolemy in white holding starry celestial globe
    { name: 'zoro-head',       cx: 0.876, cy: 0.558, rx: 0.016, ry: 0.032, ang:  0.00, px: 0.876, py: 0.590, act: 'nod',     freq: 2, ph: 1.75, amp: 0.062 },
    { name: 'zoro-globe',      cx: 0.834, cy: 0.602, rx: 0.020, ry: 0.034, ang:  0.00, px: 0.844, py: 0.648, act: 'gesture', freq: 1, ph: 0.40, amp: 0.062, dy: -0.0036 },
    { name: 'zoro-hand-l',     cx: 0.878, cy: 0.635, rx: 0.016, ry: 0.022, ang:  0.00, px: 0.890, py: 0.635, act: 'gesture', freq: 2, ph: 1.95, amp: 0.068, dy: 0.0018 },
    { name: 'zoro-body',       cx: 0.878, cy: 0.715, rx: 0.026, ry: 0.088, ang:  0.00, px: 0.878, py: 0.802, act: 'breath',  freq: 1, ph: 1.75, amp: 0.022 },

    // Raphael & White-Cap Companion peering from right
    { name: 'raphael-head',    cx: 0.914, cy: 0.562, rx: 0.011, ry: 0.026, ang:  0.00, px: 0.914, py: 0.588, act: 'look',    freq: 1, ph: 2.60, amp: 0.068 },
    { name: 'sodoma-head',     cx: 0.927, cy: 0.565, rx: 0.011, ry: 0.026, ang:  0.00, px: 0.927, py: 0.592, act: 'nod',     freq: 2, ph: 4.80, amp: 0.066 },

    // FAR-RIGHT HERO: Yellow-Robed Philosopher with IF Laptop (u: 0.91..1.00, v: 0.55..0.98)
    { name: 'laptop-head',     cx: 0.962, cy: 0.580, rx: 0.018, ry: 0.036, ang:  0.00, px: 0.962, py: 0.618, act: 'nod',     freq: 2, ph: 0.30, amp: 0.078, dy: 0.0018 },
    { name: 'laptop-type',     cx: 0.942, cy: 0.678, rx: 0.018, ry: 0.026, ang:  0.00, px: 0.958, py: 0.695, act: 'type',    freq: 6, ph: 0.00, amp: 0.088, dx: 0.0020, dy: 0.0028 },
    { name: 'laptop-device',   cx: 0.922, cy: 0.668, rx: 0.022, ry: 0.036, ang: -0.10, px: 0.938, py: 0.702, act: 'gesture', freq: 2, ph: 0.30, amp: 0.036, dy: 0.0020 },
    { name: 'laptop-body',     cx: 0.965, cy: 0.740, rx: 0.030, ry: 0.115, ang:  0.00, px: 0.965, py: 0.855, act: 'breath',  freq: 1, ph: 0.30, amp: 0.028 },

    // BOTTOM-RIGHT HERO: Reclining Youth in "IF CREATIVE" VR/AR Glasses (u: 0.76..0.94, v: 0.81..0.96)
    { name: 'vr-head',         cx: 0.914, cy: 0.854, rx: 0.018, ry: 0.032, ang: -0.12, px: 0.916, py: 0.888, act: 'look',    freq: 1, ph: 0.15, amp: 0.110, dx: 0.0018, dy: 0.0016 },
    { name: 'vr-chest',        cx: 0.870, cy: 0.892, rx: 0.032, ry: 0.032, ang:  0.12, px: 0.865, py: 0.924, act: 'breath',  freq: 2, ph: 0.55, amp: 0.032 },
    { name: 'vr-feet',         cx: 0.788, cy: 0.938, rx: 0.028, ry: 0.018, ang: -0.05, px: 0.824, py: 0.936, act: 'sway',    freq: 2, ph: 1.60, amp: 0.082, dy: 0.0022 }
  ];

  const NUM_BONES = BONES.length;

  // =========================================================================
  // SHADERS (WebGL2 — Core RGBA32F texelFetch + Volumetric Tyndall God Rays)
  // =========================================================================
  const VS_SRC = `#version 300 es
  in vec2 a_pos;
  out vec2 v_screenUv;
  void main() {
    v_screenUv = vec2(a_pos.x * 0.5 + 0.5, 0.5 - a_pos.y * 0.5);
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }`;

  const FS_SRC = `#version 300 es
  precision highp float;

  in vec2 v_screenUv;
  out vec4 fragColor;

  uniform sampler2D u_tex;
  uniform sampler2D u_bones;    // NUM_BONES x 3 RGBA32F
  uniform vec2 u_resolution;    // canvas pixel size
  uniform float u_phase;        // 0..2*PI over 12.0s exact seamless loop
  uniform float u_debugRig;     // 0.0 normal, 1.0 draw bone ellipses & pin mask
  uniform float u_coverMode;    // 1.0 cover viewport, 0.0 exact full 2:1 image (for full-frame verification)

  const int NUM_BONES = ${NUM_BONES};
  const float IMG_ASPECT = 2.0;

  // Compute strict architectural protection pin (0 = rock-solid static stone/arch/plaque, 1 = animated person zone)
  float architecturePin(vec2 uv) {
    // 1. Bottom-left carved "IF CREATIVE" stone plaque (ZERO distortion!)
    float plaqueX = smoothstep(0.168, 0.178, uv.x);
    float plaqueY = smoothstep(0.794, 0.782, uv.y);
    float notPlaque = max(plaqueX, plaqueY);

    // 2. Left architectural balustrade / pillar below cherub
    float pillarX = smoothstep(0.064, 0.074, uv.x);
    float pillarY = smoothstep(0.495, 0.475, uv.y);
    float notLeftPillar = max(pillarX, pillarY);

    // 3. Upper ceiling / arches / classical marble statues (protect y < 0.345 EXCEPT top-left cherub spandrel!)
    float inCherubBox = (1.0 - smoothstep(0.118, 0.132, uv.x)) * (1.0 - smoothstep(0.205, 0.225, uv.y));
    // Protect golden Greek-key arch diagonal right below/right of the cherub
    // Arch inner border runs roughly along: uv.x * 2.0 + uv.y * 0.78 > 0.308
    float cherubArchSafe = 1.0 - smoothstep(0.285, 0.312, uv.x * 2.0 + uv.y * 0.78);
    float cherubAllow = inCherubBox * cherubArchSafe;

    float belowUpperArch = smoothstep(0.338, 0.354, uv.y);
    float upperSafe = max(belowUpperArch, cherubAllow);

    // 4. Right marble wall/pillar above far-right laptop philosopher & right of trio
    float rightArchEdge = 1.0 - smoothstep(0.928, 0.944, uv.x) * (1.0 - smoothstep(0.515, 0.535, uv.y));

    // 5. Extreme bottom floor lip (keep feet & marble edge crisp)
    float aboveFloorLip = 1.0 - smoothstep(0.968, 0.986, uv.y);

    return notPlaque * notLeftPillar * upperSafe * rightArchEdge * aboveFloorLip;
  }

  // Volumetric top cathedral Tyndall sunlight (丁达尔效应 — silky sunlit rays, zero blocky stripes or dots)
  vec3 applyTyndallSunlight(vec3 baseCol, vec2 uv, float phase) {
    // Primary light origin: sunlit dome & blue sky arch high above top-center vault
    vec2 sunOrig = vec2(0.47, -0.22);
    vec2 d = vec2((uv.x - sunOrig.x) * 1.38, uv.y - sunOrig.y);
    float dist = length(d);
    float ang = atan(d.x, max(0.001, d.y));

    // Wide graceful cathedral fan visible prominently across the top arch strip & hall
    float cone = exp(-ang * ang * 1.65);
    // Strong atmospheric radiance in top 0..25% (clearly visible above hero card!) smoothly dissolving down
    float vFade = smoothstep(-0.02, 0.03, uv.y) * exp(-max(0.0, uv.y - 0.01) * 1.85);

    // Multi-harmonic organic sunlit god-ray filaments (100% periodic over 12.0s!)
    float driftA = 0.28 * sin(phase);
    float driftB = 0.22 * cos(phase);
    float s1 = 0.5 + 0.5 * sin(ang * 10.0 + driftA + 0.35);
    float s2 = 0.5 + 0.5 * sin(ang * 17.0 - driftB + 1.95);
    float s3 = 0.5 + 0.5 * sin(ang * 29.0 + 0.20 * sin(phase * 2.0 + 0.8) - 0.75);
    float s4 = 0.5 + 0.5 * sin(ang * 43.0 - 0.14 * cos(phase * 2.0) + 2.40);

    // Crisp feathery Tyndall beams with realistic sunlit falloff between shafts
    float rawRays = clamp(s1 * 0.42 + s2 * 0.30 + s3 * 0.18 + s4 * 0.10, 0.0, 1.0);
    float shafts = pow(rawRays, 2.05);
    float fineRays = pow(clamp(s2 * 0.55 + s3 * 0.45, 0.0, 1.0), 3.2);

    // Gentle passing-cloud illumination wave breathing across the vault
    float cloudWave = 0.68 + 0.32 * (0.65 * sin(phase - ang * 2.2) + 0.35 * cos(phase * 2.0 + ang * 2.8));

    // Luminous top skylight core halo pouring straight out of the upper barrel vault
    float vaultBloom = exp(-dist * dist * 1.95) * (0.82 + 0.18 * sin(phase + 0.5));

    // Secondary diagonal clerestory sunlight from upper-left (echoes Raphael's true painting light!)
    vec2 dL = vec2((uv.x - 0.25) * 1.45, uv.y + 0.14);
    float angL = atan(dL.x, max(0.001, dL.y));
    float sideConeL = exp(-pow(angL - 0.18, 2.0) * 4.2) * exp(-max(0.0, uv.y) * 2.30);
    float sideRaysL = pow(0.5 + 0.5 * sin(angL * 14.0 + 0.30 * cos(phase + 0.4)), 2.2) * (0.72 + 0.28 * sin(phase + 1.6));

    // Subtle balancing warm ray from upper-right vault
    vec2 dR = vec2((uv.x - 0.71) * 1.45, uv.y + 0.16);
    float angR = atan(dR.x, max(0.001, dR.y));
    float sideConeR = exp(-pow(angR + 0.16, 2.0) * 4.6) * exp(-max(0.0, uv.y) * 2.55);
    float sideRaysR = pow(0.5 + 0.5 * sin(angR * 16.0 - 0.26 * sin(phase + 1.1)), 2.3) * (0.72 + 0.28 * cos(phase + 0.9));

    float beamEnergy = cone * vFade * ((shafts * 0.54 + fineRays * 0.22) * cloudWave + vaultBloom * 0.22)
                     + sideConeL * sideRaysL * 0.20
                     + sideConeR * sideRaysR * 0.15;

    // Warm sunlit champagne-ivory Tyndall palette
    vec3 sunTint = vec3(1.00, 0.945, 0.80);
    vec3 coreTint = vec3(1.00, 0.975, 0.90);

    // Luminance-aware optical Screen blend (preserves oil paint texture & architectural crispness)
    float luma = dot(baseCol, vec3(0.299, 0.587, 0.114));
    float scatter = clamp(beamEnergy * (0.85 + 0.38 * luma), 0.0, 0.64);

    vec3 screened = 1.0 - (1.0 - baseCol) * (1.0 - sunTint * scatter);
    // Soft warm volumetric haze lift inside peak shafts
    vec3 col = mix(baseCol, screened, 0.94) + coreTint * (fineRays * cone * vFade * cloudWave * 0.08);

    return col;
  }

  // Ultra-subtle localized optical reflections strictly on the 3 modern props (phone, IF laptop, VR visor)
  vec3 applyModernPropGleams(vec3 col, vec2 uv, float phase) {
    // 1. Cherub's smartphone subtle warm screen glow on cheek & screen
    vec2 dp = vec2((uv.x - 0.092) * IMG_ASPECT, uv.y - 0.078);
    float phoneGlow = exp(-dot(dp, dp) * 950.0) * (0.045 + 0.035 * sin(phase * 4.0 + 0.4));
    col += vec3(1.0, 0.94, 0.82) * phoneGlow;

    // 2. Far-right philosopher's IF laptop screen soft creative glow
    vec2 dl = vec2((uv.x - 0.916) * IMG_ASPECT, uv.y - 0.656);
    float lapGlow = exp(-dot(dl, dl) * 820.0) * (0.042 + 0.032 * sin(phase * 6.0) * (0.5 + 0.5 * sin(phase * 2.0)));
    col += vec3(0.84, 0.93, 1.0) * lapGlow;

    // 3. Bottom-right VR/AR glasses subtle futuristic visor sheen sweep
    vec2 dv = vec2((uv.x - 0.912) * IMG_ASPECT, uv.y - 0.847);
    float visorMask = exp(-(dv.x * dv.x * 4800.0 + dv.y * dv.y * 16000.0));
    float sweepPos = sin(phase * 2.0) * 0.014;
    float sheen = exp(-pow(dv.x - sweepPos, 2.0) * 24000.0) * visorMask;
    col += vec3(0.75, 0.92, 1.0) * sheen * 0.22;

    return col;
  }

  void main() {
    // Compute aspect-preserving cover UV (zero squishing!)
    vec2 uv = v_screenUv;
    if (u_coverMode > 0.5) {
      float vpAspect = u_resolution.x / max(1.0, u_resolution.y);
      if (vpAspect > IMG_ASPECT) {
        // Wider than 2:1 -> match width, crop top/bottom slightly centered
        float scaleY = IMG_ASPECT / vpAspect;
        uv.y = (uv.y - 0.5) * scaleY + 0.5;
      } else {
        // Taller than 2:1 -> match height, crop left/right centered
        float scaleX = vpAspect / IMG_ASPECT;
        uv.x = (uv.x - 0.5) * scaleX + 0.5;
      }
    }

    float pin = architecturePin(uv);
    vec2 totalDisp = vec2(0.0);
    float debugOverlay = 0.0;

    if (pin > 0.0005 || u_debugRig > 0.5) {
      for (int i = 0; i < NUM_BONES; i++) {
        vec4 b0 = texelFetch(u_bones, ivec2(i, 0), 0); // cx, cy, invRx, invRy
        vec4 b1 = texelFetch(u_bones, ivec2(i, 1), 0); // px, py, cosA, sinA
        vec4 b2 = texelFetch(u_bones, ivec2(i, 2), 0); // dx, dy, rotRad, scaleY

        vec2 d = uv - b0.xy;
        // Rotate into bone-local oriented ellipse frame (in aspect-scaled space for clean ellipses)
        vec2 da = vec2(d.x * IMG_ASPECT, d.y);
        vec2 rotD = vec2(da.x * b1.z + da.y * b1.w, -da.x * b1.w + da.y * b1.z);
        vec2 normD = vec2(rotD.x / IMG_ASPECT * b0.z, rotD.y * b0.w);
        float r2 = dot(normD, normD);

        if (r2 >= 1.0) continue;

        if (u_debugRig > 0.5 && r2 > 0.86) {
          debugOverlay = 1.0;
        }

        // Compact-support Wendland C2 kernel: strictly 0 at boundary, silky smooth inside
        float q = 1.0 - r2;
        float w = q * q * q;

        // Aspect-correct vector from anatomical pivot (px, py)
        vec2 rel = vec2((uv.x - b1.x) * IMG_ASPECT, uv.y - b1.y);
        float a = -w * b2.z;
        float ca = cos(a);
        float sa = sin(a);
        vec2 rotRel = vec2(rel.x * ca - rel.y * sa, rel.x * sa + rel.y * ca);
        // Subtle breathing vertical expansion anchored at pivot
        rotRel.y /= (1.0 + w * b2.w);

        vec2 boneDisp = vec2((rotRel.x - rel.x) / IMG_ASPECT, rotRel.y - rel.y) - w * b2.xy;
        totalDisp += boneDisp;
      }
    }

    // Apply strict architectural pinning & gentle magnitude clamp to guarantee diffeomorphism (zero foldover)
    totalDisp *= pin;
    float dispLen = length(vec2(totalDisp.x * IMG_ASPECT, totalDisp.y));
    if (dispLen > 0.018) {
      totalDisp *= (0.018 / dispLen);
    }

    vec2 sampleUv = clamp(uv + totalDisp, vec2(0.0005), vec2(0.9995));
    vec3 col = texture(u_tex, sampleUv).rgb;

    // Apply subtle localized gleams on phone / IF laptop / VR visor
    col = applyModernPropGleams(col, sampleUv, u_phase);

    // Apply museum-grade top volumetric Tyndall sunlight
    col = applyTyndallSunlight(col, uv, u_phase);

    // Gentle subtle edge vignette matching site framing (same tone as CSS vignette)
    vec2 vc = v_screenUv - 0.5;
    float vig = 1.0 - smoothstep(0.32, 0.76, length(vc)) * 0.16;
    col *= vig;

    if (u_debugRig > 0.5) {
      // Tint pinned static zones slightly blue, highlight bone outlines bright cyan
      col = mix(col, vec3(0.05, 0.25, 0.65), (1.0 - pin) * 0.30);
      col = mix(col, vec3(0.0, 1.0, 0.85), debugOverlay * 0.85);
    }

    fragColor = vec4(col, 1.0);
  }`;

  // =========================================================================
  // BONE KINEMATICS EVALUATOR (100% periodic over LOOP_DURATION = 12.0s)
  // =========================================================================
  function evaluateBonesIntoBuffer(phase, data) {
    for (let i = 0; i < NUM_BONES; i++) {
      const b = BONES[i];
      const f = b.freq || 1;
      const ph = b.ph || 0;
      const amp = b.amp || 0;
      const baseDx = b.dx || 0;
      const baseDy = b.dy || 0;

      let dx = 0;
      let dy = 0;
      let rot = 0;
      let scaleY = 0;

      const s1 = Math.sin(phase * f + ph);
      const c1 = Math.cos(phase * f + ph);
      const s2 = Math.sin(phase * f * 2 + ph * 1.3);

      switch (b.act) {
        case 'wing': {
          // Graceful avian/angelic double-harmonic wingbeat with soft hover
          const beat = s1 + 0.24 * Math.sin(phase * f * 2 + ph - 0.5);
          rot = amp * beat;
          dx = baseDx * s1;
          dy = baseDy * c1;
          break;
        }
        case 'nod': {
          // Natural human conversational / thoughtful head nod (slightly asymmetric hold)
          const wave = 0.72 * s1 + 0.28 * s2;
          rot = amp * wave;
          dx = baseDx * s1;
          dy = baseDy * (0.5 - 0.5 * c1);
          break;
        }
        case 'look': {
          // Curious side-to-side glance / VR exploration scan
          const scan = 0.78 * s1 + 0.22 * Math.sin(phase * f * 3 + ph);
          rot = amp * scan;
          dx = baseDx * s1;
          dy = baseDy * Math.sin(phase * f * 2 + ph);
          break;
        }
        case 'write': {
          // Realistic quill / compass drawing: rapid micro-strokes modulated by calm phrase envelope
          const burst = 0.45 + 0.55 * Math.sin(phase * 2 + ph);
          const stroke = Math.sin(phase * f * 2 + ph) * burst;
          const sweep = s1;
          rot = amp * (0.55 * stroke + 0.45 * sweep);
          dx = baseDx * (0.65 * stroke + 0.35 * c1);
          dy = baseDy * Math.cos(phase * f * 2 + ph) * burst;
          break;
        }
        case 'type': {
          // Rhythmic creative typing bursts on the IF laptop (fast taps + brief thinking pause!)
          const env = Math.pow(0.5 + 0.5 * Math.sin(phase * 2 + 0.3), 1.4);
          const tap = Math.sin(phase * f + ph) * env;
          rot = amp * tap;
          dx = baseDx * Math.cos(phase * f + ph) * env;
          dy = baseDy * Math.abs(tap);
          break;
        }
        case 'tap': {
          // Cherub's playful smartphone thumb tap / scroll
          const env = 0.4 + 0.6 * Math.sin(phase * 2 + ph);
          const tap = Math.sin(phase * f + ph) * env;
          rot = amp * tap;
          dx = baseDx * tap;
          dy = baseDy * Math.cos(phase * f + ph) * env;
          break;
        }
        case 'gesture': {
          // Expressive oratorical hand / globe / scroll wave
          const wave = 0.75 * s1 + 0.25 * Math.sin(phase * f * 2 + ph - 0.4);
          rot = amp * wave;
          dx = baseDx * s1;
          dy = baseDy * wave;
          break;
        }
        case 'breath': {
          // Calm physiological chest inhale / exhale anchored at waist
          scaleY = amp * (0.5 + 0.5 * s1);
          dx = baseDx * Math.sin(phase * f + ph + 0.7);
          dy = baseDy * s1;
          rot = 0.008 * c1;
          break;
        }
        case 'sway': {
          // Floating cherub robe or relaxed bouncing foot
          const wave = 0.70 * s1 + 0.30 * s2;
          rot = amp * wave;
          dx = baseDx * s1;
          dy = baseDy * c1;
          break;
        }
      }

      // Row 0: cx, cy, invRx, invRy
      const o0 = i * 4;
      data[o0]     = b.cx;
      data[o0 + 1] = b.cy;
      data[o0 + 2] = 1.0 / b.rx;
      data[o0 + 3] = 1.0 / b.ry;

      // Row 1: px, py, cosA, sinA
      const o1 = (NUM_BONES + i) * 4;
      data[o1]     = b.px;
      data[o1 + 1] = b.py;
      data[o1 + 2] = Math.cos(b.ang || 0);
      data[o1 + 3] = Math.sin(b.ang || 0);

      // Row 2: dx, dy, rotRad, scaleY
      const o2 = (NUM_BONES * 2 + i) * 4;
      data[o2]     = dx;
      data[o2 + 1] = dy;
      data[o2 + 2] = rot;
      data[o2 + 3] = scaleY;
    }
  }

  // =========================================================================
  // WEBGL2 CONTROLLER
  // =========================================================================
  function compileShader(gl, type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error('[FrescoAnim] Shader compile error:', gl.getShaderInfoLog(sh));
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  function initFrescoAnim() {
    const canvas = document.getElementById('frescoLiveCanvas');
    if (!canvas) return null;

    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true
    });
    if (!gl) {
      canvas.style.display = 'none';
      return null;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VS_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FS_SRC);
    if (!vs || !fs) {
      canvas.style.display = 'none';
      return null;
    }

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error('[FrescoAnim] Link error:', gl.getProgramInfoLog(prog));
      canvas.style.display = 'none';
      return null;
    }

    // Fullscreen quad VAO
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const posLoc = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    // Uniform locations
    const uTexLoc = gl.getUniformLocation(prog, 'u_tex');
    const uBonesLoc = gl.getUniformLocation(prog, 'u_bones');
    const uResLoc = gl.getUniformLocation(prog, 'u_resolution');
    const uPhaseLoc = gl.getUniformLocation(prog, 'u_phase');
    const uDebugLoc = gl.getUniformLocation(prog, 'u_debugRig');
    const uCoverLoc = gl.getUniformLocation(prog, 'u_coverMode');

    // Bone data texture (NUM_BONES x 3, RGBA32F — core WebGL2)
    const boneBuffer = new Float32Array(NUM_BONES * 3 * 4);
    const boneTex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, boneTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    evaluateBonesIntoBuffer(0, boneBuffer);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, NUM_BONES, 3, 0, gl.RGBA, gl.FLOAT, boneBuffer);

    // Source artwork texture
    const artTex = gl.createTexture();
    let textureReady = false;
    let debugRig = false;
    let coverMode = true;
    let paused = false;
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, artTex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      textureReady = true;
      canvas.classList.add('is-ready');
      renderAt(0);
    };
    img.src = './assets/fresco-bg.jpg';

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    }

    function renderAt(seconds) {
      if (!textureReady) return;
      resize();
      const wrapped = ((seconds % LOOP_DURATION) + LOOP_DURATION) % LOOP_DURATION;
      const phase = (wrapped / LOOP_DURATION) * TWO_PI;

      evaluateBonesIntoBuffer(phase, boneBuffer);

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(prog);
      gl.bindVertexArray(vao);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, artTex);
      gl.uniform1i(uTexLoc, 0);

      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, boneTex);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, NUM_BONES, 3, gl.RGBA, gl.FLOAT, boneBuffer);
      gl.uniform1i(uBonesLoc, 1);

      gl.uniform2f(uResLoc, canvas.width, canvas.height);
      gl.uniform1f(uPhaseLoc, phase);
      gl.uniform1f(uDebugLoc, debugRig ? 1.0 : 0.0);
      gl.uniform1f(uCoverLoc, coverMode ? 1.0 : 0.0);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    let startMs = null;
    function tick(nowMs) {
      if (!textureReady || paused) return;
      if (reducedMotion) {
        renderAt(0);
        return;
      }
      if (startMs === null) startMs = nowMs;
      const elapsedSec = (nowMs - startMs) * 0.001;
      renderAt(elapsedSec);
    }

    window.addEventListener('resize', () => {
      resize();
      if (textureReady && startMs !== null) {
        renderAt((performance.now() - startMs) * 0.001);
      }
    });

    const api = {
      loopDuration: LOOP_DURATION,
      getBoneCount: () => NUM_BONES,
      isReady: () => textureReady,
      tick,
      renderAt,
      setPaused: (v) => { paused = Boolean(v); },
      setDebugRig: (v) => { debugRig = Boolean(v); },
      setCoverMode: (v) => { coverMode = Boolean(v); }
    };

    window.__frescoAnim = api;
    return api;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFrescoAnim, { once: true });
  } else {
    initFrescoAnim();
  }
})();
