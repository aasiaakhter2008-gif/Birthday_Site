// Shared geometry + timing for the blooming flower SVG and its GSAP timeline.

export const FLOWER_CENTER = { x: 200, y: 222 };

// delay / duration / stagger drive the bloom timeline; the rest drives the SVG art.
// Layers open from the outside in, each one swirling a different way like real petals.
export const PETAL_LAYERS = [
  {
    id: "outer",
    count: 10,
    length: 114,
    halfWidth: 27,
    offset: 0,
    startRotation: -44,
    delay: 2.06,
    duration: 0.84,
    stagger: 0.045,
    ease: "back.out(1.6)"
  },
  {
    id: "mid",
    count: 9,
    length: 95,
    halfWidth: 23.5,
    offset: 20,
    startRotation: 46,
    delay: 2.34,
    duration: 0.8,
    stagger: 0.04,
    ease: "back.out(1.7)"
  },
  {
    id: "inner",
    count: 8,
    length: 75,
    halfWidth: 20,
    offset: 10,
    startRotation: -52,
    delay: 2.62,
    duration: 0.74,
    stagger: 0.035,
    ease: "back.out(1.8)"
  },
  {
    id: "core",
    count: 6,
    length: 53,
    halfWidth: 16.5,
    offset: 28,
    startRotation: 58,
    delay: 2.86,
    duration: 0.68,
    stagger: 0.035,
    ease: "back.out(1.9)"
  }
];
