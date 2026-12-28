import { Fragment } from "react";

import { FLOWER_CENTER, PETAL_LAYERS } from "./flowerLayers";

const VIEW_WIDTH = 400;
const VIEW_HEIGHT = 460;
const STEM_TOP = { x: 200, y: 232 };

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

// A rounded, slightly notched petal: narrow at the heart, widest past the middle.
function petalOutline(length, width, notch) {
  const w = width;
  const l = length;
  const tip = l * 0.992;

  return [
    "M 0 3",
    `C ${-w * 0.4} ${-l * 0.05} ${-w * 0.98} ${-l * 0.28} ${-w * 0.99} ${-l * 0.57}`,
    `C ${-w * 0.99} ${-l * 0.8} ${-w * 0.62} ${-l * 0.97} ${-w * 0.24} ${-tip}`,
    `Q ${-w * 0.02} ${-l * notch} ${w * 0.2} ${-tip}`,
    `C ${w * 0.58} ${-l * 0.98} ${w * 1.0} ${-l * 0.82} ${w * 0.99} ${-l * 0.57}`,
    `C ${w * 0.98} ${-l * 0.28} ${w * 0.4} ${-l * 0.05} 0 3 Z`
  ].join(" ");
}

function leafOutline(length, width) {
  const l = length;
  const w = width;

  return [
    "M 0 0",
    `C ${l * 0.14} ${-w * 0.62} ${l * 0.5} ${-w * 0.86} ${l * 0.84} ${-w * 0.46}`,
    `C ${l * 0.95} ${-w * 0.32} ${l * 1.0} ${-w * 0.12} ${l * 1.02} 0`,
    `C ${l * 0.95} ${w * 0.16} ${l * 0.82} ${w * 0.46} ${l * 0.56} ${w * 0.58}`,
    `C ${l * 0.3} ${w * 0.68} ${l * 0.1} ${w * 0.36} 0 0 Z`
  ].join(" ");
}

// Base -> deep -> mid -> light -> tip, tuned per layer so inner petals glow brighter.
const PETAL_PALETTES = {
  outer: [
    { base: "#750e49", deep: "#b0216f", mid: "#e54c9b", light: "#ff9ccd", tip: "#ffe0f1", edge: "#72114a" },
    { base: "#7a104b", deep: "#b62573", mid: "#ea59a4", light: "#ffaad5", tip: "#ffe6f2", edge: "#76134c" }
  ],
  mid: [
    { base: "#7c104b", deep: "#ba2574", mid: "#ec58a3", light: "#ffaad6", tip: "#ffe9f4", edge: "#78134d" },
    { base: "#81124c", deep: "#c02c78", mid: "#f066ac", light: "#ffb7da", tip: "#ffeff7", edge: "#7c154e" }
  ],
  inner: [
    { base: "#740d46", deep: "#b2206d", mid: "#e7529e", light: "#ff9fce", tip: "#ffe7f4", edge: "#701046" },
    { base: "#790e48", deep: "#b82572", mid: "#ec5fa6", light: "#ffadd6", tip: "#ffedf8", edge: "#751248" }
  ],
  core: [
    { base: "#65083d", deep: "#a01a64", mid: "#dc4694", light: "#ff92c8", tip: "#ffdcef", edge: "#610a3b" },
    { base: "#6a0940", deep: "#a61e68", mid: "#e2519b", light: "#ff9fd0", tip: "#ffe4f3", edge: "#650c3e" }
  ]
};

const LAYER_SEEDS = { outer: 1107, mid: 2213, inner: 3319, core: 4421 };

const PETAL_GROUPS = PETAL_LAYERS.map((layer) => {
  const random = createRandom(LAYER_SEEDS[layer.id]);
  const step = 360 / layer.count;
  const palettes = PETAL_PALETTES[layer.id];

  const petals = Array.from({ length: layer.count }, (_, index) => {
    const angle = layer.offset + index * step + (random() - 0.5) * 6.5;
    const length = layer.length * (0.955 + random() * 0.07);
    const width = layer.halfWidth * (0.93 + random() * 0.14);
    const notch = 0.9 - random() * 0.05;
    const sheenSide = random() > 0.5 ? 1 : -1;
    const sheenShift = 0.2 + random() * 0.14;
    const dewChance = layer.id === "outer" ? 0.5 : layer.id === "mid" ? 0.3 : 0;
    const dewCount = random() < dewChance ? (random() < 0.3 ? 2 : 1) : 0;
    const dews = Array.from({ length: dewCount }, () => ({
      x: (random() - 0.5) * width * 0.9,
      y: -length * (0.4 + random() * 0.34),
      r: 2.5 + random() * 1.5
    }));

    return {
      index,
      angle,
      length,
      width,
      outline: petalOutline(length, width, notch),
      palette: palettes[index % palettes.length],
      sheenSide,
      sheenShift,
      dews,
      gradientId: `bloomPetal-${layer.id}-${index}`,
      clipId: `bloomPetalClip-${layer.id}-${index}`
    };
  });

  return { layer, petals };
});

const LEAF_TONES = {
  light: { stops: ["#1a5540", "#2f7d55", "#59aa6c", "#9bd892"], sheen: 0.55 },
  mid: { stops: ["#154838", "#276c4d", "#46935f", "#82c983"], sheen: 0.42 },
  deep: { stops: ["#0f3c30", "#1f5e46", "#3a8356", "#6fbb76"], sheen: 0.32 }
};

const LEAVES = [
  { id: "left-lower", x: 198.2, y: 390, rotation: 201, length: 60, width: 18, startRotation: 34, delay: 1.35, tone: "deep" },
  { id: "left", x: 200.6, y: 356, rotation: 198, length: 98, width: 27, startRotation: 34, delay: 0.95, tone: "mid" },
  { id: "right", x: 202.2, y: 318, rotation: -21, length: 88, width: 25, startRotation: -34, delay: 1.15, tone: "light" }
].map((leaf) => ({ ...leaf, outline: leafOutline(leaf.length, leaf.width) }));

const STAMENS = (() => {
  const random = createRandom(6637);

  return Array.from({ length: 26 }, (_, index) => {
    const angle = (index / 26) * 360 + (random() - 0.5) * 10;
    const inner = 12 + random() * 6;
    const length = 14 + random() * 12;
    const bend = (random() - 0.5) * 10;
    const tipX = bend * 0.6;
    const tipY = -(inner + length);

    return {
      index,
      angle,
      inner,
      length,
      bend,
      tipX,
      tipY,
      anther: 0.85 + random() * 0.4,
      tilt: -24 + random() * 48,
      delay: index * 0.016
    };
  });
})();

const GRASS = (() => {
  const random = createRandom(9907);
  const slots = [-8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8];
  const fills = ["#2c6f52", "#3f8b5f", "#58ab70", "#79c781"];

  return slots.map((slot, index) => {
    const height = 17 + random() * 24 + (Math.abs(slot) <= 3 ? 5 : 0);
    const bend = Math.sign(slot) * (5 + random() * 13) + (random() - 0.5) * 5;
    const width = 2.8 + random() * 2.2;

    return {
      index,
      x: 201 + slot * 10.5 + (random() - 0.5) * 5,
      y: 421 + random() * 3,
      height,
      bend,
      width,
      fill: fills[index % fills.length],
      opacity: 0.7 + random() * 0.3,
      d: `M ${-width / 2} 0 Q ${bend * 0.3} ${-height * 0.62} ${bend} ${-height} Q ${bend * 0.35 + width * 0.9} ${-height * 0.5} ${width / 2} 0 Z`
    };
  });
})();

const SPARKLE_PATH =
  "M 0 -10 Q 1.6 -1.6 10 0 Q 1.6 1.6 0 10 Q -1.6 1.6 -10 0 Q -1.6 -1.6 0 -10 Z";

const BURST = (() => {
  const random = createRandom(7717);
  const fills = ["#fff2fa", "#ffe4f4", "#ffe7bd"];

  return Array.from({ length: 16 }, (_, index) => {
    const angle = -168 + (index / 16) * 336 + (random() - 0.5) * 10;
    const radians = ((angle - 90) * Math.PI) / 180;
    const radius = 108 + random() * 46;

    return {
      index,
      x: FLOWER_CENTER.x + Math.cos(radians) * radius * 1.04,
      y: FLOWER_CENTER.y + Math.sin(radians) * radius * 0.94,
      size: 4.5 + random() * 6,
      kind: index % 3 === 0 ? "dot" : "star",
      fill: fills[index % fills.length],
      delay: index * 0.022
    };
  });
})();

const MOTES = (() => {
  const random = createRandom(8831);

  return Array.from({ length: 18 }, (_, index) => {
    const angle = random() * Math.PI * 2;
    const radius = 62 + random() * 104;

    return {
      index,
      x: FLOWER_CENTER.x + Math.cos(angle) * radius,
      y: FLOWER_CENTER.y + Math.sin(angle) * radius * 0.86 - 12,
      size: 1.4 + random() * 1.9,
      warm: index % 4 === 0,
      start: 3.48 + random() * 0.16,
      duration: 0.62 + random() * 0.26,
      bobX: (random() - 0.5) * 22,
      bobY: -8 - random() * 14,
      bobDuration: 3.2 + random() * 2.4,
      bobDelay: -random() * 3
    };
  });
})();

// Golden seed-head texture spiralling out from the middle of the flower.
const CENTER_DOTS = Array.from({ length: 13 }, (_, index) => {
  const angle = index * 2.399963229728653;
  const radius = 3.1 * Math.sqrt(index + 1) * 1.16;

  return {
    x: Math.cos(angle) * radius,
    y: Math.sin(angle) * radius,
    r: 1.05 + (index % 3) * 0.28,
    warm: index % 3 === 0
  };
});

function FlowerDefs() {
  return (
    <defs>
      <radialGradient id="bloomAura" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ff93d2" stopOpacity="0.36" />
        <stop offset="46%" stopColor="#c25cdd" stopOpacity="0.17" />
        <stop offset="100%" stopColor="#6e3bd0" stopOpacity="0" />
      </radialGradient>

      <radialGradient id="bloomGroundGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ff9cd8" stopOpacity="0.5" />
        <stop offset="48%" stopColor="#b46ae6" stopOpacity="0.2" />
        <stop offset="100%" stopColor="#8a54d8" stopOpacity="0" />
      </radialGradient>

      <linearGradient id="bloomStem" gradientUnits="userSpaceOnUse" x1="0" y1="420" x2="0" y2="230">
        <stop offset="0%" stopColor="#1b4634" />
        <stop offset="45%" stopColor="#33794e" />
        <stop offset="100%" stopColor="#74bf70" />
      </linearGradient>

      <linearGradient id="bloomBudGrad" gradientUnits="userSpaceOnUse" x1="0" y1="3" x2="0" y2="-61">
        <stop offset="0%" stopColor="#8f1558" />
        <stop offset="42%" stopColor="#dd4a96" />
        <stop offset="82%" stopColor="#ffa5d4" />
        <stop offset="100%" stopColor="#ffe6f4" />
      </linearGradient>

      <linearGradient id="bloomBudFold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fff2fa" stopOpacity="0.7" />
        <stop offset="55%" stopColor="#ffc0e2" stopOpacity="0.25" />
        <stop offset="100%" stopColor="#8f1558" stopOpacity="0.35" />
      </linearGradient>

      <linearGradient id="bloomSepal" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0%" stopColor="#1c5239" />
        <stop offset="60%" stopColor="#3f8a58" />
        <stop offset="100%" stopColor="#8ad08a" />
      </linearGradient>

      <radialGradient id="bloomThroat" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#43052c" stopOpacity="0.78" />
        <stop offset="46%" stopColor="#650c40" stopOpacity="0.5" />
        <stop offset="100%" stopColor="#650c40" stopOpacity="0" />
      </radialGradient>

      <radialGradient id="bloomLayerShade" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#3d0628" stopOpacity="0.46" />
        <stop offset="52%" stopColor="#47072f" stopOpacity="0.3" />
        <stop offset="82%" stopColor="#4a0730" stopOpacity="0.08" />
        <stop offset="100%" stopColor="#4a0730" stopOpacity="0" />
      </radialGradient>

      <radialGradient id="bloomCenterRim" cx="46%" cy="40%" r="62%">
        <stop offset="0%" stopColor="#d98f28" />
        <stop offset="72%" stopColor="#b46a1b" />
        <stop offset="100%" stopColor="#7c4110" />
      </radialGradient>

      <radialGradient id="bloomCenterDisc" cx="40%" cy="34%" r="70%">
        <stop offset="0%" stopColor="#fff7d2" />
        <stop offset="34%" stopColor="#ffdc74" />
        <stop offset="68%" stopColor="#f0a632" />
        <stop offset="100%" stopColor="#b96a17" />
      </radialGradient>

      <linearGradient id="bloomFilament" gradientUnits="userSpaceOnUse" x1="0" y1="-38" x2="0" y2="-11">
        <stop offset="0%" stopColor="#fff2bd" />
        <stop offset="55%" stopColor="#ffd063" />
        <stop offset="100%" stopColor="#e58d3f" />
      </linearGradient>

      <linearGradient id="bloomAnther" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fff3b8" />
        <stop offset="55%" stopColor="#ffd25e" />
        <stop offset="100%" stopColor="#d98a22" />
      </linearGradient>

      <linearGradient id="bloomPetalShade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#4f0733" stopOpacity="0" />
        <stop offset="44%" stopColor="#4f0733" stopOpacity="0" />
        <stop offset="100%" stopColor="#4f0733" stopOpacity="0.58" />
      </linearGradient>

      <radialGradient id="bloomPetalSheen" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
        <stop offset="55%" stopColor="#ffffff" stopOpacity="0.3" />
        <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
      </radialGradient>

      <radialGradient id="bloomDew" cx="36%" cy="30%" r="72%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
        <stop offset="42%" stopColor="#ffe4f3" stopOpacity="0.55" />
        <stop offset="100%" stopColor="#c97bb8" stopOpacity="0.18" />
      </radialGradient>

      <linearGradient id="bloomLeafSheen" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#f4ffe8" stopOpacity="0.5" />
        <stop offset="100%" stopColor="#f4ffe8" stopOpacity="0" />
      </linearGradient>

      <radialGradient id="bloomMotePink" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
        <stop offset="34%" stopColor="#ffc6ea" stopOpacity="0.72" />
        <stop offset="70%" stopColor="#ff7fcf" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#ff7fcf" stopOpacity="0" />
      </radialGradient>

      <radialGradient id="bloomMoteWarm" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
        <stop offset="34%" stopColor="#ffe3a8" stopOpacity="0.75" />
        <stop offset="70%" stopColor="#ffb454" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#ffb454" stopOpacity="0" />
      </radialGradient>

      {PETAL_GROUPS.flatMap(({ petals }) =>
        petals.map((petal) => (
          <Fragment key={petal.gradientId}>
            <linearGradient
              id={petal.gradientId}
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1="4"
              x2="0"
              y2={-petal.length}
            >
              <stop offset="0%" stopColor={petal.palette.base} />
              <stop offset="24%" stopColor={petal.palette.deep} />
              <stop offset="56%" stopColor={petal.palette.mid} />
              <stop offset="84%" stopColor={petal.palette.light} />
              <stop offset="100%" stopColor={petal.palette.tip} />
            </linearGradient>

            <clipPath id={petal.clipId}>
              <path d={petal.outline} />
            </clipPath>
          </Fragment>
        ))
      )}

      {LEAVES.map((leaf) => {
        const stops = LEAF_TONES[leaf.tone].stops;

        return (
          <Fragment key={leaf.id}>
            <linearGradient
              id={`bloomLeaf-${leaf.id}`}
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1="0"
              x2={leaf.length}
              y2="-4"
            >
              <stop offset="0%" stopColor={stops[0]} />
              <stop offset="34%" stopColor={stops[1]} />
              <stop offset="68%" stopColor={stops[2]} />
              <stop offset="100%" stopColor={stops[3]} />
            </linearGradient>

            <clipPath id={`bloomLeafClip-${leaf.id}`}>
              <path d={leaf.outline} />
            </clipPath>
          </Fragment>
        );
      })}
    </defs>
  );
}

function Petal({ layer, petal }) {
  const { length, width, outline, palette, sheenSide, sheenShift, dews } = petal;
  const sheenX = sheenSide * width * sheenShift;
  const sheenY = -length * 0.62;

  return (
    <g transform={`translate(${FLOWER_CENTER.x} ${FLOWER_CENTER.y}) rotate(${petal.angle})`}>
      <g className="bloom-petal" data-layer={layer.id} data-start-rotation={layer.startRotation}>
        <path d={outline} fill={`url(#${petal.gradientId})`} />

        <g clipPath={`url(#${petal.clipId})`}>
          <path d={outline} fill="url(#bloomPetalShade)" />

          <ellipse
            cx={sheenX}
            cy={sheenY}
            rx={width * 0.26}
            ry={length * 0.3}
            fill="url(#bloomPetalSheen)"
            opacity="0.5"
            transform={`rotate(${sheenSide * -12} ${sheenX} ${sheenY})`}
          />

          <g fill="none" stroke="#fff3fa" strokeLinecap="round">
            <path
              d={`M 0 -7 Q ${width * 0.05} ${-length * 0.46} 0 ${-length * 0.86}`}
              strokeOpacity="0.34"
              strokeWidth="1.3"
            />
            <path
              d={`M 0 ${-length * 0.22} Q ${-width * 0.34} ${-length * 0.4} ${-width * 0.64} ${-length * 0.58}`}
              strokeOpacity="0.2"
              strokeWidth="0.95"
            />
            <path
              d={`M 0 ${-length * 0.22} Q ${width * 0.34} ${-length * 0.4} ${width * 0.64} ${-length * 0.58}`}
              strokeOpacity="0.2"
              strokeWidth="0.95"
            />
            <path
              d={`M 0 ${-length * 0.42} Q ${-width * 0.28} ${-length * 0.58} ${-width * 0.5} ${-length * 0.78}`}
              strokeOpacity="0.14"
              strokeWidth="0.8"
            />
            <path
              d={`M 0 ${-length * 0.42} Q ${width * 0.28} ${-length * 0.58} ${width * 0.5} ${-length * 0.78}`}
              strokeOpacity="0.14"
              strokeWidth="0.8"
            />
          </g>

          {dews.map((drop, dropIndex) => (
            <g key={dropIndex} transform={`translate(${drop.x} ${drop.y})`}>
              <ellipse cx="0.6" cy="1.2" rx={drop.r} ry={drop.r * 1.16} fill="#7c1650" opacity="0.22" />
              <ellipse rx={drop.r} ry={drop.r * 1.14} fill="url(#bloomDew)" />
              <circle
                cx={-drop.r * 0.32}
                cy={-drop.r * 0.42}
                r={drop.r * 0.28}
                fill="#ffffff"
                opacity="0.92"
              />
            </g>
          ))}
        </g>

        <path d={outline} fill="none" stroke={palette.edge} strokeOpacity="0.36" strokeWidth="1.05" />
      </g>
    </g>
  );
}

function Leaf({ leaf }) {
  const { length, width, outline } = leaf;
  const sheen = LEAF_TONES[leaf.tone].sheen;

  return (
    <g transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.rotation})`}>
      <g className="bloom-leaf" data-start-rotation={leaf.startRotation} data-delay={leaf.delay}>
        <path d={outline} fill={`url(#bloomLeaf-${leaf.id})`} />

        <g clipPath={`url(#bloomLeafClip-${leaf.id})`}>
          <path
            d={`M 0 0 C ${length * 0.2} ${-width * 0.9} ${length * 0.6} ${-width * 0.9} ${length * 1.02} 0 Z`}
            fill="url(#bloomLeafSheen)"
            opacity={sheen}
          />

          <g fill="none" stroke="#e6f8d6" strokeLinecap="round">
            <path
              d={`M 2 0 Q ${length * 0.5} ${-width * 0.12} ${length * 0.95} 0`}
              strokeOpacity="0.6"
              strokeWidth="1.5"
            />

            {[0.2, 0.37, 0.54, 0.7].map((t, index) => {
              const x0 = length * t;
              const reachX = length * (0.13 - index * 0.012);

              return (
                <g key={t}>
                  <path
                    d={`M ${x0} ${-width * 0.04} Q ${x0 + reachX * 0.5} ${-width * 0.34} ${x0 + reachX} ${-width * (0.5 - index * 0.06)}`}
                    strokeOpacity="0.3"
                    strokeWidth="1"
                  />
                  <path
                    d={`M ${x0} ${width * 0.04} Q ${x0 + reachX * 0.5} ${width * 0.32} ${x0 + reachX * 0.9} ${width * (0.36 + index * 0.03)}`}
                    strokeOpacity="0.24"
                    strokeWidth="0.95"
                  />
                </g>
              );
            })}
          </g>
        </g>

        <path d={outline} fill="none" stroke="#0f3a2c" strokeOpacity="0.4" strokeWidth="1" />
      </g>
    </g>
  );
}

export default function FlowerArt() {
  return (
    <svg
      className="bloom-svg"
      viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
      role="presentation"
      focusable="false"
      aria-hidden="true"
    >
      <FlowerDefs />

      {/* Soft halo that wakes up as the bud breaks open */}
      <g className="bloom-aura-pulse">
        <ellipse
          className="bloom-aura"
          cx={FLOWER_CENTER.x}
          cy={FLOWER_CENTER.y - 2}
          rx="178"
          ry="168"
          fill="url(#bloomAura)"
        />
      </g>

      {/* Ground glow, soil shadow and grass */}
      <ellipse className="bloom-ground" cx="200" cy="425" rx="132" ry="21" fill="url(#bloomGroundGlow)" />
      <ellipse cx="200" cy="427" rx="70" ry="9" fill="#0b0718" opacity="0.55" />

      <g>
        {GRASS.map((blade) => (
          <g key={blade.index} transform={`translate(${blade.x} ${blade.y})`}>
            <g className="bloom-grass">
              <path d={blade.d} fill={blade.fill} opacity={blade.opacity} />
            </g>
          </g>
        ))}
      </g>

      {/* Seed resting where the stem breaks through */}
      <g transform="translate(200 421)">
        <g className="bloom-seed">
          <ellipse rx="12" ry="8" fill="#f0c795" transform="rotate(-18)" />
          <path d="M -9 -3 C -4 -8 5 -8 10 -2 C 5 -5 -3 -4 -9 1 Z" fill="#fff0d8" opacity="0.7" />
          <path
            d="M -7 3 C -2 6 4 6 9 2"
            fill="none"
            stroke="#a9713f"
            strokeOpacity="0.6"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </g>
      </g>

      {/* Stem: shadow, body, highlight */}
      <g fill="none" strokeLinecap="round">
        <path
          className="bloom-stem-line"
          d="M 202.2 420 C 194.2 380 210.2 340 202.2 300 C 196.2 272 199.2 250 202.2 230"
          stroke="#0c2a1f"
          strokeOpacity="0.45"
          strokeWidth="2.6"
        />
        <path
          className="bloom-stem-line"
          d="M 200 420 C 192 380 208 340 200 300 C 194 272 197 250 200 230"
          stroke="url(#bloomStem)"
          strokeWidth="8"
        />
        <path
          className="bloom-stem-line"
          d="M 197.6 419 C 189.6 380 205.6 340 197.6 300 C 191.6 272 194.6 250 197.6 231"
          stroke="#c8f0b4"
          strokeOpacity="0.5"
          strokeWidth="2"
        />
      </g>

      {LEAVES.map((leaf) => (
        <Leaf key={leaf.id} leaf={leaf} />
      ))}

      {/* Calyx peeking out behind the petals */}
      <g transform="translate(200 234)">
        <g className="bloom-calyx">
          {[128, 160, 180, 200, 232].map((angle) => (
            <path
              key={angle}
              d="M 0 0 C -7 -9 -8 -22 0 -33 C 8 -22 7 -9 0 0 Z"
              fill="url(#bloomSepal)"
              stroke="#123c2a"
              strokeOpacity="0.35"
              strokeWidth="0.9"
              transform={`rotate(${angle})`}
            />
          ))}
        </g>
      </g>

      {/* Flower head — sways gently around the top of the stem */}
      <g className="bloom-sway">
        {/* Closed bud that swells and gives way to the petals */}
        <g transform={`translate(${STEM_TOP.x} ${STEM_TOP.y})`}>
          <g className="bloom-bud">
            <path
              d="M 0 3 C -14 -1 -21 -20 -17 -36 C -13 -50 -5 -57 0 -61 C 5 -57 13 -50 17 -36 C 21 -20 14 -1 0 3 Z"
              fill="url(#bloomBudGrad)"
            />
            <path d="M 0 -58 C -7 -45 -8 -20 0 1 C 4 -20 5 -42 0 -58 Z" fill="url(#bloomBudFold)" />
            <path
              d="M 0 -56 C -5 -42 -5 -20 0 -2"
              fill="none"
              stroke="#8a1452"
              strokeOpacity="0.45"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path d="M 0 4 C -12 1 -19 -8 -20 -18 C -11 -15 -4 -8 0 0 Z" fill="url(#bloomSepal)" />
            <path d="M 0 4 C 12 1 19 -8 20 -18 C 11 -15 4 -8 0 0 Z" fill="url(#bloomSepal)" />
            <ellipse cx="-7" cy="-36" rx="3.2" ry="9" fill="#ffffff" opacity="0.32" transform="rotate(-12 -7 -36)" />
          </g>
        </g>

        {PETAL_GROUPS.map((group, groupIndex) => (
          <Fragment key={group.layer.id}>
            {group.petals.map((petal) => (
              <Petal key={`${group.layer.id}-${petal.index}`} layer={group.layer} petal={petal} />
            ))}

            {groupIndex < PETAL_GROUPS.length - 1 && (
              <circle
                className="bloom-shade"
                data-shade={PETAL_GROUPS[groupIndex + 1].layer.id}
                cx={FLOWER_CENTER.x}
                cy={FLOWER_CENTER.y}
                r={[0, 106, 82, 60][groupIndex + 1]}
                fill="url(#bloomLayerShade)"
              />
            )}
          </Fragment>
        ))}

        <ellipse
          className="bloom-throat"
          cx={FLOWER_CENTER.x}
          cy={FLOWER_CENTER.y}
          rx="42"
          ry="42"
          fill="url(#bloomThroat)"
        />

        <g transform={`translate(${FLOWER_CENTER.x} ${FLOWER_CENTER.y})`}>
          <g className="bloom-center">
            <circle r="21" fill="url(#bloomCenterRim)" />
            <circle r="18" fill="url(#bloomCenterDisc)" />
            {CENTER_DOTS.map((dot, index) => (
              <circle
                key={index}
                cx={dot.x}
                cy={dot.y}
                r={dot.r}
                fill={dot.warm ? "#b06a1b" : "#fff0b0"}
                opacity={dot.warm ? 0.5 : 0.55}
              />
            ))}
            <ellipse cx="-6" cy="-8" rx="6" ry="3.8" fill="#fffbe6" opacity="0.6" transform="rotate(-28 -6 -8)" />
          </g>
        </g>

        {STAMENS.map((stamen) => (
          <g
            key={stamen.index}
            transform={`translate(${FLOWER_CENTER.x} ${FLOWER_CENTER.y}) rotate(${stamen.angle})`}
          >
            <g className="bloom-stamen">
              <path
                d={`M 0 ${-stamen.inner} Q ${stamen.bend} ${-(stamen.inner + stamen.length * 0.55)} ${stamen.tipX} ${stamen.tipY}`}
                fill="none"
                stroke="url(#bloomFilament)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <ellipse
                cx={stamen.tipX}
                cy={stamen.tipY}
                rx={3.1 * stamen.anther}
                ry={1.9 * stamen.anther}
                fill="url(#bloomAnther)"
                stroke="#c97a1e"
                strokeOpacity="0.4"
                strokeWidth="0.5"
                transform={`rotate(${stamen.tilt} ${stamen.tipX} ${stamen.tipY})`}
              />
              <circle cx={stamen.tipX - 0.9} cy={stamen.tipY - 0.7} r="0.8" fill="#fffbe2" opacity="0.85" />
            </g>
          </g>
        ))}
      </g>

      {/* Ring of light + sparkles released when the bloom opens */}
      <circle
        className="bloom-burst-ring"
        cx={FLOWER_CENTER.x}
        cy={FLOWER_CENTER.y}
        r="112"
        fill="none"
        stroke="#ffd3ee"
        strokeOpacity="0.75"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeDasharray="2 10"
      />

      {BURST.map((sparkle) => (
        <g key={sparkle.index} transform={`translate(${sparkle.x} ${sparkle.y})`}>
          <g className="bloom-burst">
            {sparkle.kind === "dot" ? (
              <circle r={sparkle.size * 0.42} fill={sparkle.fill} />
            ) : (
              <path d={SPARKLE_PATH} fill={sparkle.fill} transform={`scale(${sparkle.size / 10})`} />
            )}
          </g>
        </g>
      ))}

      {/* Drifting pollen motes */}
      {MOTES.map((mote) => (
        <g key={mote.index} transform={`translate(${mote.x} ${mote.y})`}>
          <g
            className="bloom-mote"
            data-x={mote.x}
            data-y={mote.y}
            data-start={mote.start}
            data-duration={mote.duration}
          >
            <g
              className="bloom-mote-core"
              style={{
                "--mote-duration": `${mote.bobDuration.toFixed(2)}s`,
                "--mote-delay": `${mote.bobDelay.toFixed(2)}s`,
                "--mote-dx": `${mote.bobX.toFixed(1)}px`,
                "--mote-dy": `${mote.bobY.toFixed(1)}px`
              }}
            >
              <circle r={mote.size * 5.2} fill={`url(#${mote.warm ? "bloomMoteWarm" : "bloomMotePink"})`} />
              <circle r={mote.size * 1.3} fill={mote.warm ? "#fff6dc" : "#fff4fb"} />
            </g>
          </g>
        </g>
      ))}
    </svg>
  );
}
