// Geometry, paths and deterministic particle data for the arrow impact scene.

export const IMPACT_VIEW = { width: 640, height: 440 };
export const IMPACT_CENTER = { x: 330, y: 210 };

const ARROW_START_X = 106;
const ARROW_TIP_X = 86;

export const ARROW = {
  startX: ARROW_START_X,
  tipX: ARROW_TIP_X,
  pullback: -28,
  impactX: IMPACT_CENTER.x - ARROW_TIP_X - ARROW_START_X,
  sink: 5
};

// draw + flight = beat: the exact moment the arrowhead reaches the heart.
export const IMPACT_TIMING = {
  draw: 0.24,
  flight: 0.82,
  beat: 1.06,
  total: 4.15
};

export const HEART_PATH =
  "M 0 88 C -22 62 -88 24 -88 -26 C -88 -62 -58 -84 -28 -84 C -10 -84 0 -72 0 -56 C 0 -72 10 -84 28 -84 C 58 -84 88 -62 88 -26 C 88 24 22 62 0 88 Z";

export const SMALL_HEART_PATH =
  "M 0 12 C -3 8.45 -12 3.27 -12 -3.55 C -12 -8.45 -7.9 -11.45 -3.8 -11.45 C -1.36 -11.45 0 -9.82 0 -7.64 C 0 -9.82 1.36 -11.45 3.8 -11.45 C 7.9 -11.45 12 -8.45 12 -3.55 C 12 3.27 3 8.45 0 12 Z";

export const SPARKLE_PATH =
  "M 0 -10 Q 1.6 -1.6 10 0 Q 1.6 1.6 0 10 Q -1.6 1.6 -10 0 Q -1.6 -1.6 0 -10 Z";

export const STREAK_PATH =
  "M -18 0 C -8 -2.6 8 -3 18 0 C 8 3 -8 2.6 -18 0 Z";

function createRandom(seed) {
  let value = seed >>> 0;

  return () => {
    value += 0x6d2b79f5;
    let t = value;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

// Farthest a particle can travel from the heart in a given direction before
// it would leave the stage, so the burst stays inside the clipped SVG.
function travelLimit(angle, margin) {
  const dx = Math.cos(angle);
  const dy = Math.sin(angle);
  const left = margin;
  const right = IMPACT_VIEW.width - margin;
  const top = margin;
  const bottom = IMPACT_VIEW.height - margin;
  let limit = Infinity;

  if (dx > 0.0001) limit = Math.min(limit, (right - IMPACT_CENTER.x) / dx);
  else if (dx < -0.0001) limit = Math.min(limit, (left - IMPACT_CENTER.x) / dx);

  if (dy > 0.0001) limit = Math.min(limit, (bottom - IMPACT_CENTER.y) / dy);
  else if (dy < -0.0001) limit = Math.min(limit, (top - IMPACT_CENTER.y) / dy);

  return Math.max(limit, 0);
}

export const RAYS = (() => {
  const random = createRandom(4049);
  const colors = ["#fff1fa", "#ffb2de", "#ffe0ae"];

  return Array.from({ length: 18 }, (_, index) => ({
    index,
    angle: (index / 18) * 360 + (random() - 0.5) * 10,
    length: 44 + random() * 62,
    width: 1.5 + random() * 1.9,
    opacity: 0.72 + random() * 0.26,
    color: colors[index % colors.length]
  }));
})();

export const WAVES = [
  {
    id: "wave-1",
    rx: 70,
    ry: 50,
    stroke: "#ffe6f5",
    width: 3.2,
    opacity: 0.9,
    endScale: 2.75,
    duration: 0.78,
    delay: 0.02,
    dash: null
  },
  {
    id: "wave-2",
    rx: 70,
    ry: 50,
    stroke: "#ffa8dc",
    width: 2.4,
    opacity: 0.68,
    endScale: 3.5,
    duration: 0.9,
    delay: 0.11,
    dash: null
  },
  {
    id: "wave-3",
    rx: 70,
    ry: 50,
    stroke: "#ffd8a0",
    width: 2,
    opacity: 0.52,
    endScale: 4.2,
    duration: 1.02,
    delay: 0.2,
    dash: "2 9"
  }
];

// Hand-placed twinkles around the edges of the stage.
const AMBIENT_BASE = [
  { x: 40, y: 54, kind: "star", scale: 0.42, opacity: 0.85, fill: "#ffd6ef" },
  { x: 104, y: 104, kind: "dot", r: 1.8, opacity: 0.7, fill: "#fff2fb" },
  { x: 168, y: 46, kind: "dot", r: 1.4, opacity: 0.6, fill: "#ffd9f0" },
  { x: 52, y: 330, kind: "star", scale: 0.32, opacity: 0.75, fill: "#ffe4b3" },
  { x: 118, y: 398, kind: "dot", r: 2, opacity: 0.62, fill: "#ffb8e2" },
  { x: 206, y: 392, kind: "star", scale: 0.28, opacity: 0.72, fill: "#fff2fb" },
  { x: 286, y: 54, kind: "star", scale: 0.36, opacity: 0.82, fill: "#ffe2f4" },
  { x: 384, y: 70, kind: "dot", r: 1.6, opacity: 0.58, fill: "#ffeaa8" },
  { x: 474, y: 52, kind: "dot", r: 1.5, opacity: 0.55, fill: "#fff1fa" },
  { x: 548, y: 86, kind: "star", scale: 0.44, opacity: 0.85, fill: "#ffd6ef" },
  { x: 602, y: 160, kind: "dot", r: 1.9, opacity: 0.65, fill: "#fff2fb" },
  { x: 610, y: 296, kind: "star", scale: 0.3, opacity: 0.72, fill: "#ffe4b3" },
  { x: 570, y: 376, kind: "dot", r: 2.1, opacity: 0.62, fill: "#ffb8e2" },
  { x: 486, y: 404, kind: "star", scale: 0.34, opacity: 0.8, fill: "#ffe2f4" },
  { x: 410, y: 402, kind: "dot", r: 1.7, opacity: 0.6, fill: "#fff1fa" },
  { x: 218, y: 58, kind: "star", scale: 0.28, opacity: 0.7, fill: "#fff2fb" }
];

export const AMBIENT_STARS = AMBIENT_BASE.map((star, index) => ({
  ...star,
  index,
  duration: Number((2.8 + ((index * 0.73) % 2.6)).toFixed(2)),
  delay: Number((-((index * 0.91) % 4.2)).toFixed(2))
}));

// Tiny sparks left in the arrow's wake, in arrow-local coordinates.
export const TRAIL_SPARKS = [
  { x: -112, y: 8, scale: 0.32 },
  { x: -136, y: -9, scale: 0.24 },
  { x: -160, y: 6, scale: 0.28 },
  { x: -184, y: -5, scale: 0.2 },
  { x: -208, y: 8, scale: 0.24 },
  { x: -232, y: -4, scale: 0.18 },
  { x: -256, y: 5, scale: 0.2 }
];

// Burst particle fields:
//   x, y            target offset from the heart centre
//   driftX, driftY  slow float offset after the initial burst
//   flight, float   durations of the burst and the float/fade phase
//   delay           launch offset after the impact beat
//   scale           multiplier baked into the SVG path (dust uses 1)
//   endScale        GSAP scale at the end of the float
const HEART_FILLS = [
  "url(#impactBurstPink)",
  "url(#impactBurstRose)",
  "url(#impactBurstPink)",
  "url(#impactBurstGold)",
  "url(#impactBurstRose)",
  "url(#impactBurstPink)"
];

export const BURST_HEARTS = (() => {
  const random = createRandom(20261);

  return Array.from({ length: 28 }, (_, index) => {
    const angle = random() * Math.PI * 2;
    const limit = travelLimit(angle, 42);
    const distance = limit * (0.48 + random() * 0.4);
    const size = 0.58 + Math.pow(random(), 1.7) * 0.95;
    const startRotation = (random() - 0.5) * 70;
    const spin = (random() - 0.5) * 190;

    return {
      index,
      x: clamp(Math.cos(angle) * distance, -288, 268),
      y: clamp(Math.sin(angle) * distance, -168, 188),
      fill: HEART_FILLS[index % HEART_FILLS.length],
      scale: size,
      endScale: 0.92 + random() * 0.2,
      startRotation,
      midRotation: startRotation + spin * 0.55,
      endRotation: startRotation + spin,
      opacity: 0.85 + random() * 0.15,
      driftX: (random() - 0.5) * 26,
      driftY: -(10 + random() * 20),
      delay: 0.01 + random() * 0.07,
      flight: 0.68 + random() * 0.42,
      float: 0.9 + random() * 0.6
    };
  });
})();

const SPARKLE_FILLS = ["#fff7fc", "#ffd3ee", "#ffe8b0", "#ffffff", "#ffb2dd"];

export const BURST_SPARKLES = (() => {
  const random = createRandom(31337);

  return Array.from({ length: 20 }, (_, index) => {
    const angle = random() * Math.PI * 2;
    const limit = travelLimit(angle, 32);
    const distance = limit * (0.52 + random() * 0.42);
    const startRotation = (random() - 0.5) * 40;
    const spin = (random() - 0.5) * 280;

    return {
      index,
      x: clamp(Math.cos(angle) * distance, -296, 276),
      y: clamp(Math.sin(angle) * distance, -176, 196),
      fill: SPARKLE_FILLS[index % SPARKLE_FILLS.length],
      scale: 0.36 + Math.pow(random(), 1.4) * 0.7,
      endScale: 0.55 + random() * 0.35,
      startRotation,
      midRotation: startRotation + spin * 0.5,
      endRotation: startRotation + spin,
      opacity: 0.9 + random() * 0.1,
      driftX: (random() - 0.5) * 20,
      driftY: -(8 + random() * 18),
      delay: 0.01 + random() * 0.08,
      flight: 0.54 + random() * 0.36,
      float: 0.75 + random() * 0.5
    };
  });
})();

const STREAK_FILLS = ["#fff5fb", "#ffd1ee", "#ffe4a8"];

export const BURST_STREAKS = (() => {
  const random = createRandom(45121);

  return Array.from({ length: 10 }, (_, index) => {
    const angle = random() * Math.PI * 2;
    const limit = travelLimit(angle, 40);
    const distance = limit * (0.62 + random() * 0.3);
    const startRotation = (angle * 180) / Math.PI + (random() - 0.5) * 6;
    const spin = (random() - 0.5) * 22;
    const drift = 10 + random() * 12;

    return {
      index,
      x: clamp(Math.cos(angle) * distance, -288, 268),
      y: clamp(Math.sin(angle) * distance, -168, 188),
      fill: STREAK_FILLS[index % STREAK_FILLS.length],
      scale: 0.72 + random() * 0.85,
      endScale: 0.55 + random() * 0.3,
      startRotation,
      midRotation: startRotation + spin * 0.5,
      endRotation: startRotation + spin,
      opacity: 0.8 + random() * 0.2,
      driftX: Math.cos(angle) * drift,
      driftY: Math.sin(angle) * drift - 3,
      delay: 0.005 + random() * 0.04,
      flight: 0.38 + random() * 0.2,
      float: 0.34 + random() * 0.22
    };
  });
})();

const DUST_FILLS = ["#fff5fc", "#ffc3e8", "#ff8fd3", "#ffe0a0", "#ffffff", "#f5b8ff"];

export const BURST_DUST = (() => {
  const random = createRandom(54001);

  return Array.from({ length: 38 }, (_, index) => {
    const angle = random() * Math.PI * 2;
    const limit = travelLimit(angle, 26);
    const distance = limit * (0.42 + random() * 0.5);

    return {
      index,
      x: clamp(Math.cos(angle) * distance, -300, 280),
      y: clamp(Math.sin(angle) * distance, -180, 200),
      fill: DUST_FILLS[index % DUST_FILLS.length],
      r: 1.1 + Math.pow(random(), 1.5) * 3,
      scale: 1,
      endScale: 0.5 + random() * 0.6,
      startRotation: 0,
      midRotation: 0,
      endRotation: 0,
      opacity: 0.55 + random() * 0.45,
      driftX: (random() - 0.5) * 16,
      driftY: -(4 + random() * 12),
      delay: 0.005 + random() * 0.07,
      flight: 0.46 + random() * 0.42,
      float: 0.5 + random() * 0.52
    };
  });
})();
