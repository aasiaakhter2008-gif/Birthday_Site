// Geometry, seeded foliage and ambient data for the heart tree scene.

export const HEART_PATH =
  "M0 14C-3 10-13 3-13-4C-13-10-8-13-4-13C-1.5-13 0-11.2 0-9C0-11.2 1.5-13 4-13C8-13 13-10 13-4C13 3 3 10 0 14Z";

export const PETAL_PATH =
  "M0-12C8-7 12 0 12 5C12 10 6 13 0 13C-6 13-12 10-12 5C-12 0-8-7 0-12Z";

export const SPARKLE_PATH =
  "M 0 -10 Q 1.6 -1.6 10 0 Q 1.6 1.6 0 10 Q -1.6 1.6 -10 0 Q -1.6 -1.6 0 -10 Z";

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

// The crown is the soft union of these lobes; heart leaves are scattered inside it.
export const CROWN_LOBES = [
  { x: 260, y: 126, rx: 90, ry: 82 },
  { x: 192, y: 148, rx: 76, ry: 68 },
  { x: 328, y: 148, rx: 76, ry: 68 },
  { x: 118, y: 208, rx: 56, ry: 48 },
  { x: 402, y: 208, rx: 56, ry: 48 },
  { x: 162, y: 250, rx: 68, ry: 54 },
  { x: 358, y: 250, rx: 68, ry: 54 },
  { x: 260, y: 260, rx: 84, ry: 56 }
];

// Warm light comes from the upper-left, so the crown is sun-kissed on that side.
export const SUN = { x: 176, y: 96 };
export const LEAF_COUNT = 236;

const LEAF_FILLS = {
  high: ["url(#leafGold)", "url(#leafLight)", "url(#leafWarm)", "url(#leafWarm)"],
  upper: ["url(#leafLight)", "url(#leafWarm)", "url(#leafWarm)", "url(#leafRose)"],
  mid: ["url(#leafWarm)", "url(#leafRose)", "url(#leafRose)", "url(#leafPlum)"],
  low: ["url(#leafRose)", "url(#leafPlum)", "url(#leafPlum)", "url(#leafDeep)"]
};

function pick(list, roll) {
  return list[Math.min(list.length - 1, Math.floor(roll * list.length))];
}

function leafFill(layer, lit, tonal, goldRoll) {
  if (layer === "back") {
    return lit > 0.52 && tonal > 0.45 ? "url(#leafPlum)" : "url(#leafDeep)";
  }

  if (layer === "mid") {
    if (goldRoll > 0.94 && lit > 0.42) return "url(#leafGold)";
    if (lit > 0.7) return tonal > 0.45 ? "url(#leafRose)" : "url(#leafWarm)";
    if (lit > 0.4) return tonal > 0.5 ? "url(#leafRose)" : "url(#leafPlum)";
    return tonal > 0.68 ? "url(#leafRose)" : tonal > 0.26 ? "url(#leafPlum)" : "url(#leafDeep)";
  }

  if (goldRoll > 0.93 && lit > 0.34) return "url(#leafGold)";
  if (lit > 0.7) return pick(LEAF_FILLS.high, tonal);
  if (lit > 0.48) return pick(LEAF_FILLS.upper, tonal);
  if (lit > 0.26) return pick(LEAF_FILLS.mid, tonal);
  return pick(LEAF_FILLS.low, tonal);
}

// Even rejection sampling inside the crown gives natural foliage without
// the beaded "chains" a spiral arrangement produces around every anchor.
export const HEART_LEAVES = (() => {
  const random = createRandom(20260719);
  const leaves = [];
  let guard = 0;

  while (leaves.length < LEAF_COUNT && guard < 60000) {
    guard += 1;

    const x = 42 + random() * 436;
    const y = 26 + random() * 312;
    const inside = CROWN_LOBES.some(
      (lobe) =>
        ((x - lobe.x) / (lobe.rx * 0.98)) ** 2 + ((y - lobe.y) / (lobe.ry * 0.98)) ** 2 <= 1
    );

    if (!inside) continue;

    const lit = clamp(1 - Math.hypot(x - SUN.x, (y - SUN.y) * 1.08) / 255, 0, 1);
    const depth = random();
    const tonal = random();
    const sizeRoll = random();
    const goldRoll = random();
    const tilt = (random() - 0.5) * 46;
    const index = leaves.length;

    let layer;
    let radius;

    if (depth < 0.3) {
      layer = "back";
      radius = 0.72 + sizeRoll * 0.34;
    } else if (depth < 0.62) {
      layer = "mid";
      radius = 0.62 + sizeRoll * 0.32;
    } else {
      layer = "front";
      radius = 0.56 + sizeRoll * 0.44;
    }

    // A few hero leaves on the sunlit fringe catch the light a little larger.
    if (layer === "front" && lit > 0.56 && index % 11 === 0) radius += 0.16;

    const base = layer === "back" ? 0.78 : layer === "mid" ? 0.86 : 0.92;

    leaves.push({
      x,
      y,
      layer,
      fill: leafFill(layer, lit, tonal, goldRoll),
      scale: radius,
      rotation: (Math.atan2(y - 178, x - 260) * 180) / Math.PI + 90 + tilt,
      opacity: Math.round((base + tonal * (1 - base)) * 100) / 100,
      duration: `${3.8 + (index % 5) * 0.62}s`,
      delay: `${-((index * 0.73) % 5)}s`
    });
  }

  return leaves;
})();

export const BACK_LEAVES = HEART_LEAVES.filter((leaf) => leaf.layer === "back");
export const MID_LEAVES = HEART_LEAVES.filter((leaf) => leaf.layer === "mid");
export const FRONT_LEAVES = HEART_LEAVES.filter((leaf) => leaf.layer === "front");

// Soft light clouds between the foliage layers.
export const BACK_BLOBS = [
  { x: 260, y: 130, rx: 98, ry: 88, rotate: -4, fill: "canopyDeep" },
  { x: 190, y: 150, rx: 84, ry: 74, rotate: 6, fill: "canopyDeep" },
  { x: 330, y: 150, rx: 84, ry: 74, rotate: -6, fill: "canopyDeep" },
  { x: 118, y: 210, rx: 64, ry: 54, rotate: 4, fill: "canopyDeep" },
  { x: 402, y: 210, rx: 64, ry: 54, rotate: -4, fill: "canopyDeep" },
  { x: 162, y: 250, rx: 74, ry: 58, rotate: 5, fill: "canopyDeep" },
  { x: 358, y: 250, rx: 74, ry: 58, rotate: -5, fill: "canopyDeep" },
  { x: 260, y: 260, rx: 88, ry: 60, rotate: 0, fill: "canopyDeep" }
];

export const MID_BLOBS = [
  { x: 244, y: 116, rx: 78, ry: 62, rotate: -6, fill: "canopyMid" },
  { x: 180, y: 152, rx: 64, ry: 54, rotate: 8, fill: "canopyMid" },
  { x: 320, y: 150, rx: 66, ry: 56, rotate: -8, fill: "canopyMid" },
  { x: 126, y: 214, rx: 46, ry: 38, rotate: 0, fill: "canopyMid" },
  { x: 386, y: 220, rx: 50, ry: 42, rotate: -4, fill: "canopyMid" },
  { x: 176, y: 244, rx: 58, ry: 46, rotate: -6, fill: "canopyMid" },
  { x: 334, y: 250, rx: 60, ry: 46, rotate: 6, fill: "canopyMid" },
  { x: 258, y: 252, rx: 76, ry: 52, rotate: 0, fill: "canopyMid" }
];

// Kept soft and low-opacity: they add light and depth between leaves without
// reading as translucent discs over the darker foliage underneath.
export const FRONT_BLOBS = [
  { x: 188, y: 122, rx: 144, ry: 100, rotate: -8, fill: "canopySun", opacity: 0.48 },
  { x: 206, y: 92, rx: 52, ry: 36, rotate: -8, fill: "canopyWarm", opacity: 0.5 },
  { x: 142, y: 168, rx: 40, ry: 32, rotate: 6, fill: "canopyWarm", opacity: 0.42 },
  { x: 300, y: 104, rx: 46, ry: 34, rotate: 6, fill: "canopyLight", opacity: 0.4 },
  { x: 362, y: 194, rx: 44, ry: 34, rotate: -6, fill: "canopyLight", opacity: 0.32 },
  { x: 196, y: 262, rx: 50, ry: 36, rotate: -6, fill: "canopyMid", opacity: 0.66 },
  { x: 328, y: 268, rx: 52, ry: 36, rotate: 6, fill: "canopyMid", opacity: 0.66 },
  { x: 260, y: 226, rx: 60, ry: 42, rotate: 0, fill: "canopyMid", opacity: 0.4 }
];

// Small sprays of blossom leaves dress the twigs that reach past the crown.
export const BLOSSOM_SPRIGS = [
  { x: 42, y: 258, rotation: -32, scale: 0.58, fill: "url(#leafWarm)", opacity: 0.96 },
  { x: 54, y: 249, rotation: -4, scale: 0.46, fill: "url(#leafGold)", opacity: 0.95 },
  { x: 38, y: 273, rotation: -66, scale: 0.5, fill: "url(#leafLight)", opacity: 0.94 },
  { x: 70, y: 284, rotation: 22, scale: 0.5, fill: "url(#leafRose)", opacity: 0.95 },
  { x: 72, y: 321, rotation: 30, scale: 0.52, fill: "url(#leafWarm)", opacity: 0.96 },
  { x: 92, y: 312, rotation: -6, scale: 0.42, fill: "url(#leafRose)", opacity: 0.93 },
  { x: 478, y: 258, rotation: 32, scale: 0.58, fill: "url(#leafRose)", opacity: 0.96 },
  { x: 466, y: 249, rotation: 4, scale: 0.46, fill: "url(#leafGold)", opacity: 0.95 },
  { x: 482, y: 273, rotation: 66, scale: 0.5, fill: "url(#leafWarm)", opacity: 0.94 },
  { x: 450, y: 284, rotation: -22, scale: 0.5, fill: "url(#leafWarm)", opacity: 0.95 },
  { x: 448, y: 321, rotation: -30, scale: 0.52, fill: "url(#leafRose)", opacity: 0.96 },
  { x: 428, y: 312, rotation: 6, scale: 0.42, fill: "url(#leafPlum)", opacity: 0.94 }
];

// Glowing blossom hearts: pink keeps the palette, gold adds a warm accent.
export const GLOW_HEARTS = [
  { x: 258, y: 102, scale: 1.16, gold: false },
  { x: 196, y: 128, scale: 0.86, gold: true },
  { x: 326, y: 128, scale: 0.92, gold: false },
  { x: 146, y: 184, scale: 0.78, gold: false },
  { x: 378, y: 188, scale: 0.82, gold: false },
  { x: 232, y: 168, scale: 1.02, gold: false },
  { x: 302, y: 176, scale: 0.9, gold: true },
  { x: 110, y: 230, scale: 0.6, gold: false },
  { x: 412, y: 234, scale: 0.64, gold: false },
  { x: 180, y: 230, scale: 0.72, gold: true },
  { x: 346, y: 238, scale: 0.74, gold: false },
  { x: 258, y: 296, scale: 0.66, gold: false },
  { x: 322, y: 292, scale: 0.62, gold: true },
  { x: 292, y: 88, scale: 0.6, gold: true },
  { x: 220, y: 78, scale: 0.56, gold: false },
  { x: 132, y: 266, scale: 0.52, gold: false },
  { x: 392, y: 266, scale: 0.54, gold: false },
  { x: 212, y: 284, scale: 0.62, gold: false },
  { x: 156, y: 144, scale: 0.58, gold: false },
  { x: 366, y: 152, scale: 0.6, gold: true },
  { x: 260, y: 214, scale: 0.76, gold: false },
  { x: 92, y: 198, scale: 0.46, gold: false },
  { x: 430, y: 202, scale: 0.48, gold: true },
  { x: 286, y: 260, scale: 0.64, gold: true },
  { x: 168, y: 100, scale: 0.5, gold: false },
  { x: 340, y: 96, scale: 0.54, gold: false },
  { x: 236, y: 122, scale: 0.5, gold: true },
  { x: 412, y: 160, scale: 0.48, gold: false }
];

export const ROOTS = [
  { d: "M238 487 C214 496 188 503 160 507 C136 510 115 514 96 522", w: 16 },
  { d: "M246 494 C223 503 198 511 174 518 C160 522 148 527 137 533", w: 11 },
  { d: "M255 498 C244 509 230 518 213 525", w: 7.5 },
  { d: "M282 487 C306 496 332 503 360 507 C384 510 405 514 424 522", w: 16 },
  { d: "M274 494 C297 503 322 511 346 518 C360 522 372 527 383 533", w: 11 },
  { d: "M265 498 C276 509 290 518 307 525", w: 7.5 },
  { d: "M260 497 C258 508 260 517 264 528", w: 6 }
];

export const FINE_ROOTS = [
  { d: "M160 507 C146 504 133 501 118 502", w: 3.6 },
  { d: "M360 507 C374 504 387 501 402 502", w: 3.6 },
  { d: "M115 513 C100 515 88 519 78 525", w: 3 },
  { d: "M405 513 C420 515 432 519 442 525", w: 3 },
  { d: "M174 518 C164 525 156 530 148 536", w: 2.8 },
  { d: "M346 518 C356 525 364 530 372 536", w: 2.8 },
  { d: "M213 525 C204 529 196 532 188 536", w: 2.4 },
  { d: "M307 525 C316 529 324 532 332 536", w: 2.4 },
  { d: "M264 528 C268 532 273 535 278 537", w: 2.2 }
];

export const BACK_BRANCHES = [
  { d: "M236 348 C208 320 176 292 144 258 C120 233 102 207 88 178", w: 11 },
  { d: "M282 348 C310 320 342 292 374 258 C398 233 416 207 430 178", w: 11 },
  { d: "M247 334 C226 288 198 240 170 194 C156 170 142 148 128 128", w: 8.5 },
  { d: "M272 334 C294 288 322 240 350 194 C364 170 378 148 392 128", w: 8.5 },
  { d: "M259 336 C250 284 258 230 266 178 C270 152 276 126 278 102", w: 8 },
  { d: "M258 300 C236 274 214 250 190 230 C174 216 158 204 142 194", w: 5.5 },
  { d: "M263 298 C286 272 308 248 332 228 C348 214 364 202 380 192", w: 5.5 }
];

export const BRANCHES = [
  // Left boughs
  { d: "M246 352 C226 334 202 321 176 304 C152 288 132 268 118 246", w: 15, hi: true },
  { d: "M130 263 C112 249 97 231 86 210", w: 7.5 },
  { d: "M244 344 C226 302 203 264 174 228 C154 204 134 180 118 152", w: 11.5, hi: true },
  { d: "M124 162 C116 148 108 136 100 124", w: 5.5 },
  { d: "M210 316 C180 308 150 303 122 303 C100 302 82 296 68 286", w: 9.5, hi: true },
  { d: "M74 290 C62 283 52 273 44 262", w: 4.5 },
  { d: "M232 340 C218 314 203 290 187 268", w: 6.5 },

  // Left twigs
  { d: "M170 300 C162 278 152 258 140 240", w: 5 },
  { d: "M152 288 C139 296 125 302 110 306", w: 4.2 },
  { d: "M170 300 C154 308 139 313 124 315", w: 4 },
  { d: "M201 264 C192 247 182 231 170 218", w: 4.8 },
  { d: "M152 204 C139 201 124 198 110 193", w: 4 },
  { d: "M132 180 C120 187 108 192 96 194", w: 3.5 },
  { d: "M176 230 C164 215 152 202 140 190", w: 4 },
  { d: "M140 288 C126 284 112 280 98 273", w: 3.8 },
  { d: "M122 303 C105 305 89 311 75 320", w: 3.6 },
  { d: "M68 286 C60 276 54 267 50 256", w: 3.4 },
  { d: "M221 325 C204 322 186 322 168 326", w: 4.2 },

  // Right boughs
  { d: "M274 352 C294 334 318 321 344 304 C368 288 388 268 402 246", w: 15, hi: true },
  { d: "M390 263 C408 249 423 231 434 210", w: 7.5 },
  { d: "M276 344 C294 302 317 264 346 228 C366 204 386 180 402 152", w: 11.5, hi: true },
  { d: "M396 162 C404 148 412 136 420 124", w: 5.5 },
  { d: "M310 316 C340 308 370 303 398 303 C420 302 438 296 452 286", w: 9.5, hi: true },
  { d: "M446 290 C458 283 468 273 476 262", w: 4.5 },
  { d: "M288 340 C302 314 317 290 333 268", w: 6.5 },

  // Right twigs
  { d: "M350 300 C358 278 368 258 380 240", w: 5 },
  { d: "M368 288 C381 296 395 302 410 306", w: 4.2 },
  { d: "M350 300 C366 308 381 313 396 315", w: 4 },
  { d: "M319 264 C328 247 338 231 350 218", w: 4.8 },
  { d: "M368 204 C381 201 396 198 410 193", w: 4 },
  { d: "M388 180 C400 187 412 192 424 194", w: 3.5 },
  { d: "M344 230 C356 215 368 202 380 190", w: 4 },
  { d: "M380 288 C394 284 408 280 422 273", w: 3.8 },
  { d: "M398 303 C415 305 431 311 445 320", w: 3.6 },
  { d: "M452 286 C460 276 466 267 470 256", w: 3.4 },
  { d: "M299 325 C316 322 334 322 352 326", w: 4.2 },

  // Central leaders
  { d: "M258 348 C254 304 244 260 228 220 C216 192 202 168 188 148", w: 11, hi: true },
  { d: "M263 348 C270 304 284 262 302 222 C314 194 328 170 342 148", w: 11, hi: true },
  { d: "M260 346 C256 298 262 252 270 208 C276 180 282 154 286 128", w: 8.5, hi: true },

  // Central twigs
  { d: "M242 262 C226 250 210 238 192 228", w: 4.8 },
  { d: "M247 286 C236 274 223 264 210 256", w: 4 },
  { d: "M213 194 C200 185 186 178 172 173", w: 4.2 },
  { d: "M225 216 C239 205 252 193 264 180", w: 4.2 },
  { d: "M286 264 C302 252 318 240 336 229", w: 4.8 },
  { d: "M278 288 C292 276 306 266 320 258", w: 4 },
  { d: "M318 194 C332 185 346 178 360 173", w: 4.2 },
  { d: "M300 220 C286 208 274 196 262 182", w: 4.2 },
  { d: "M263 250 C255 232 247 216 239 202", w: 4 },
  { d: "M271 208 C281 190 289 172 293 152", w: 4 },
  { d: "M232 236 C236 220 240 206 246 192", w: 3.2 },
  { d: "M290 238 C286 222 280 208 274 194", w: 3.2 }
];

// Grass blades tuck the roots into the mound: a dark row behind the trunk
// and a brighter row in front of the root tips.
export const GRASS_BACK = [
  { x: 196, y: 506, h: 24, lean: -10, w: 2.6, tone: "#5a3c90", duration: "4.8s", delay: "-0.6s" },
  { x: 178, y: 508, h: 18, lean: -13, w: 2.3, tone: "#6b48a6", duration: "5.2s", delay: "-2.1s" },
  { x: 160, y: 510, h: 13, lean: -9, w: 2, tone: "#5a3c90", duration: "4.4s", delay: "-1.4s" },
  { x: 140, y: 512, h: 9, lean: -7, w: 1.9, tone: "#4a3080", duration: "5s", delay: "-3s" },
  { x: 324, y: 506, h: 24, lean: 10, w: 2.6, tone: "#5a3c90", duration: "5s", delay: "-1.8s" },
  { x: 342, y: 508, h: 18, lean: 13, w: 2.3, tone: "#6b48a6", duration: "4.6s", delay: "-0.9s" },
  { x: 360, y: 510, h: 13, lean: 9, w: 2, tone: "#5a3c90", duration: "5.4s", delay: "-2.6s" },
  { x: 380, y: 512, h: 9, lean: 7, w: 1.9, tone: "#4a3080", duration: "4.9s", delay: "-1.1s" },
  { x: 96, y: 514, h: 9, lean: -7, w: 1.7, tone: "#4a3080", duration: "5.1s", delay: "-2.2s" },
  { x: 424, y: 514, h: 9, lean: 7, w: 1.7, tone: "#4a3080", duration: "4.7s", delay: "-3.2s" },
  { x: 220, y: 505, h: 20, lean: -6, w: 2.4, tone: "#5a3c90", duration: "4.5s", delay: "-2.8s" },
  { x: 300, y: 505, h: 20, lean: 6, w: 2.4, tone: "#5a3c90", duration: "5.3s", delay: "-1.5s" }
];

export const GRASS_FRONT = [
  { x: 208, y: 512, h: 17, lean: -9, w: 2.8, tone: "#8d68c8", duration: "4.6s", delay: "-0.4s" },
  { x: 186, y: 514, h: 13, lean: -11, w: 2.4, tone: "#a37fdb", duration: "5.1s", delay: "-1.9s" },
  { x: 168, y: 514, h: 10, lean: -6, w: 2.1, tone: "#8d68c8", duration: "4.3s", delay: "-2.7s" },
  { x: 312, y: 512, h: 17, lean: 9, w: 2.8, tone: "#8d68c8", duration: "5s", delay: "-1.2s" },
  { x: 334, y: 514, h: 13, lean: 11, w: 2.4, tone: "#a37fdb", duration: "4.4s", delay: "-0.8s" },
  { x: 352, y: 514, h: 10, lean: 6, w: 2.1, tone: "#8d68c8", duration: "5.4s", delay: "-3.1s" },
  { x: 228, y: 517, h: 12, lean: -4, w: 2.2, tone: "#b590e6", duration: "4.7s", delay: "-2.3s" },
  { x: 242, y: 519, h: 8, lean: -2, w: 1.9, tone: "#9c76d4", duration: "4.2s", delay: "-1.5s" },
  { x: 270, y: 519, h: 8, lean: 3, w: 1.9, tone: "#9c76d4", duration: "4.9s", delay: "-0.7s" },
  { x: 286, y: 517, h: 12, lean: 5, w: 2.2, tone: "#b590e6", duration: "4.1s", delay: "-3.4s" },
  { x: 256, y: 520, h: 6, lean: 0, w: 1.8, tone: "#a882de", duration: "5.2s", delay: "-2.5s" },
  { x: 128, y: 516, h: 7, lean: -5, w: 1.8, tone: "#7e5cba", duration: "4.8s", delay: "-1.3s" },
  { x: 392, y: 516, h: 7, lean: 5, w: 1.8, tone: "#7e5cba", duration: "4.5s", delay: "-2.9s" }
];

// Tiny glowing blossoms scattered over the mound.
export const GROUND_FLOWERS = [
  { x: 152, y: 503, r: 2.4, tone: "#ffd3ee", duration: "3.8s", delay: "-0.4s" },
  { x: 176, y: 500, r: 1.8, tone: "#ffe3b0", duration: "4.2s", delay: "-1.6s" },
  { x: 344, y: 501, r: 2.2, tone: "#ffd3ee", duration: "4s", delay: "-2.3s" },
  { x: 368, y: 504, r: 1.8, tone: "#ffe3b0", duration: "4.4s", delay: "-0.9s" },
  { x: 234, y: 507, r: 1.7, tone: "#fff1fa", duration: "3.6s", delay: "-2.9s" },
  { x: 292, y: 506, r: 1.9, tone: "#ffd3ee", duration: "4.1s", delay: "-1.2s" },
  { x: 104, y: 505, r: 1.6, tone: "#ffe3b0", duration: "4.3s", delay: "-2s" },
  { x: 418, y: 504, r: 1.6, tone: "#ffd3ee", duration: "3.9s", delay: "-3.1s" }
];

// Four-point sparkles that drift around the crown.
export const SPARKLES = [
  { x: 96, y: 120, scale: 0.62, fill: "#fff2fb", duration: 3.2, delay: -0.4 },
  { x: 152, y: 62, scale: 0.5, fill: "#ffe7b8", duration: 3.8, delay: -1.8 },
  { x: 232, y: 36, scale: 0.72, fill: "#fff6fd", duration: 2.9, delay: -0.9 },
  { x: 318, y: 42, scale: 0.48, fill: "#ffd9ef", duration: 3.5, delay: -2.4 },
  { x: 398, y: 74, scale: 0.58, fill: "#fff2fb", duration: 3.1, delay: -1.2 },
  { x: 466, y: 148, scale: 0.5, fill: "#ffe7b8", duration: 4.1, delay: -2.8 },
  { x: 478, y: 238, scale: 0.66, fill: "#fff6fd", duration: 3.3, delay: -0.6 },
  { x: 440, y: 302, scale: 0.46, fill: "#ffd9ef", duration: 3.9, delay: -1.5 },
  { x: 70, y: 208, scale: 0.54, fill: "#fff2fb", duration: 3.6, delay: -2.1 },
  { x: 58, y: 300, scale: 0.42, fill: "#ffe7b8", duration: 4, delay: -0.3 },
  { x: 210, y: 330, scale: 0.5, fill: "#fff2fb", duration: 3.4, delay: -1.1 },
  { x: 322, y: 326, scale: 0.46, fill: "#ffd9ef", duration: 3.7, delay: -2.6 },
  { x: 178, y: 158, scale: 0.46, fill: "#fff6fd", duration: 2.8, delay: -0.7 },
  { x: 268, y: 76, scale: 0.54, fill: "#fff6fd", duration: 3, delay: -1.9 },
  { x: 346, y: 118, scale: 0.42, fill: "#ffe7b8", duration: 3.4, delay: -2.2 },
  { x: 128, y: 250, scale: 0.44, fill: "#fff2fb", duration: 3.6, delay: -0.5 },
  { x: 404, y: 214, scale: 0.46, fill: "#ffd9ef", duration: 3.1, delay: -1.4 },
  { x: 292, y: 204, scale: 0.5, fill: "#fff6fd", duration: 2.7, delay: -0.2 }
];

export const PETALS = [
  { x: 128, y: 170, scale: 0.55, delay: -0.5, duration: 7.8, sway: "22px", fill: "#ffb6e3" },
  { x: 196, y: 120, scale: 0.42, delay: -3.2, duration: 8.6, sway: "-18px", fill: "#ff8fd4" },
  { x: 274, y: 98, scale: 0.48, delay: -5.8, duration: 9.2, sway: "16px", fill: "#ffd6ee" },
  { x: 350, y: 142, scale: 0.4, delay: -1.8, duration: 7.4, sway: "24px", fill: "#ffa8dd" },
  { x: 410, y: 220, scale: 0.52, delay: -4.4, duration: 8.8, sway: "-20px", fill: "#ffc7ea" },
  { x: 98, y: 246, scale: 0.45, delay: -6.6, duration: 8.2, sway: "18px", fill: "#e9a6ff" },
  { x: 234, y: 190, scale: 0.38, delay: -2.4, duration: 7.2, sway: "-14px", fill: "#ffd6ee" },
  { x: 310, y: 230, scale: 0.5, delay: -4.9, duration: 9.4, sway: "20px", fill: "#ff8fd4" },
  { x: 168, y: 262, scale: 0.42, delay: -7.4, duration: 8.4, sway: "12px", fill: "#ffb6e3" },
  { x: 378, y: 284, scale: 0.46, delay: -0.8, duration: 7.9, sway: "-16px", fill: "#f4b0ff" }
];

export const FIREFLIES = [
  { x: 86, y: 206, size: 1.1 },
  { x: 142, y: 128, size: 0.85 },
  { x: 212, y: 72, size: 1 },
  { x: 312, y: 66, size: 0.8 },
  { x: 404, y: 118, size: 1.05 },
  { x: 456, y: 232, size: 0.9 },
  { x: 432, y: 326, size: 1.15 },
  { x: 350, y: 362, size: 0.8 },
  { x: 160, y: 348, size: 1 },
  { x: 90, y: 314, size: 0.75 },
  { x: 448, y: 168, size: 0.7 },
  { x: 70, y: 258, size: 0.7 },
  { x: 398, y: 302, size: 0.68 },
  { x: 124, y: 310, size: 0.85 }
];

// Faint celestial orbits drifting behind the crown.
export const ORBITS = [
  {
    cx: 260,
    cy: 196,
    rx: 226,
    ry: 182,
    rotate: -14,
    dash: "1 10",
    duration: "38s",
    opacity: 0.34,
    reverse: false
  },
  {
    cx: 260,
    cy: 190,
    rx: 180,
    ry: 148,
    rotate: 12,
    dash: "2 12",
    duration: "52s",
    opacity: 0.26,
    reverse: true
  }
];
