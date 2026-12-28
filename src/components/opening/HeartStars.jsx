import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";

import { useStarField } from "../starFieldContext";

const HEART_WIDTH = 300;
const HEART_HEIGHT = 270;
const HEART_CENTER = { x: 150, y: 145 };
const OUTLINE_SAMPLES = 720;

// Nested star rings that build the heart: an outer outline and three inner echoes.
const HEART_RINGS = [
  { share: 0.7, scale: 1, part: "outline", minSize: 2.8, maxSize: 4, jitter: 0.16, drift: 2.2 },
  { share: 0.15, scale: 0.69, part: "inner", minSize: 1.9, maxSize: 3.1, jitter: 0.3, drift: 1.6 },
  { share: 0.1, scale: 0.44, part: "inner", minSize: 1.8, maxSize: 2.9, jitter: 0.34, drift: 1.3 },
  { share: 0.05, scale: 0.2, part: "inner", minSize: 1.7, maxSize: 2.6, jitter: 0.4, drift: 1 }
];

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

function shuffle(items, random) {
  const result = [...items];

  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }

  return result;
}

function rawHeartPoint(angle) {
  const sin = Math.sin(angle);
  const cos = Math.cos(angle);

  return {
    x: HEART_CENTER.x + 115 * sin * sin * sin,
    y:
      125 -
      (
        13 * cos -
        5 * Math.cos(2 * angle) -
        2 * Math.cos(3 * angle) -
        Math.cos(4 * angle)
      ) * 8
  };
}

// Precompute arc lengths so the outline stars sit evenly around the heart.
function buildOutline() {
  const points = [];
  const lengths = [0];
  let total = 0;
  let previous = null;

  for (let step = 0; step <= OUTLINE_SAMPLES; step += 1) {
    const point = rawHeartPoint((step / OUTLINE_SAMPLES) * Math.PI * 2);

    if (previous) {
      total += Math.hypot(point.x - previous.x, point.y - previous.y);
      lengths.push(total);
    }

    points.push(point);
    previous = point;
  }

  return { points, lengths, total };
}

const OUTLINE = buildOutline();

function pointAtFraction(fraction, scale) {
  const wrapped = fraction - Math.floor(fraction);
  const distance = wrapped * OUTLINE.total;
  let low = 0;
  let high = OUTLINE.lengths.length - 1;

  while (low < high) {
    const middle = (low + high) >> 1;

    if (OUTLINE.lengths[middle] < distance) low = middle + 1;
    else high = middle;
  }

  const index = Math.max(1, low);
  const startLength = OUTLINE.lengths[index - 1];
  const segmentLength = OUTLINE.lengths[index] - startLength || 1;
  const t = (distance - startLength) / segmentLength;
  const start = OUTLINE.points[index - 1];
  const end = OUTLINE.points[index];
  const x = start.x + (end.x - start.x) * t;
  const y = start.y + (end.y - start.y) * t;

  return {
    x: HEART_CENTER.x + (x - HEART_CENTER.x) * scale,
    y: HEART_CENTER.y + (y - HEART_CENTER.y) * scale
  };
}

function buildHeartTargets(total, random) {
  const counts = HEART_RINGS.map((ring) => Math.max(1, Math.round(ring.share * total)));
  const assigned = counts.reduce((sum, count) => sum + count, 0);
  counts[0] += total - assigned;

  const targets = [];

  counts.forEach((count, ringIndex) => {
    const ring = HEART_RINGS[ringIndex];
    const spacing = 1 / count;
    const ringOffset = (ringIndex * 0.5) / count;

    for (let index = 0; index < count; index += 1) {
      const jitter = (random() - 0.5) * spacing * ring.jitter;
      const fraction = (index + 0.5) * spacing + jitter + ringOffset;
      const point = pointAtFraction(fraction, ring.scale);
      const offsetX = point.x - HEART_CENTER.x;
      const offsetY = point.y - HEART_CENTER.y;
      const length = Math.hypot(offsetX, offsetY) || 1;
      const drift = (random() - 0.5) * ring.drift;

      targets.push({
        x: point.x + (offsetX / length) * drift,
        y: point.y + (offsetY / length) * drift,
        size: ring.minSize + random() * (ring.maxSize - ring.minSize),
        part: ring.part
      });
    }
  });

  return shuffle(targets, random);
}

export default function HeartStars({ onComplete }) {
  const { fieldRef } = useStarField();
  const heartRef = useRef(null);
  const releaseRef = useRef(null);
  const continueLockRef = useRef(false);
  const [formed, setFormed] = useState(false);
  const [releasing, setReleasing] = useState(false);
  const reduceMotion = useReducedMotion();
  const isFormed = formed || Boolean(reduceMotion);

  useEffect(() => {
    const field = fieldRef?.current;
    const heart = heartRef.current;

    if (!field || !heart) return undefined;

    continueLockRef.current = false;
    const stars = gsap.utils.toArray("i", field);
    const originalStyles = stars.map((star) => star.getAttribute("style") ?? "");
    const random = createRandom(20261225);
    const targets = buildHeartTargets(stars.length, random);
    const travelOrder = shuffle(
      stars.map((_, index) => index),
      random
    );
    const heartRect = heart.getBoundingClientRect();
    const sizeScale = Math.min(1, Math.max(0.72, heartRect.width / 420));

    const flights = stars.map((star, index) => {
      const target = targets[index];
      const anchor = star.getBoundingClientRect();
      const unitX = target.x;
      const unitY = target.y;
      const homeLeft = parseFloat(star.style.left) / 100;
      const homeTop = parseFloat(star.style.top) / 100;
      const dx = heartRect.left + (unitX / HEART_WIDTH) * heartRect.width - anchor.left;
      const dy = heartRect.top + (unitY / HEART_HEIGHT) * heartRect.height - anchor.top;
      const arc = 0.12 + random() * 0.14;

      return {
        star,
        homeLeft,
        homeTop,
        unitX,
        unitY,
        dx,
        dy,
        arc,
        cx: dx / 2 - dy * arc,
        cy: dy / 2 + dx * arc,
        size: Math.round(target.size * sizeScale * 10) / 10,
        part: target.part,
        homeSize: star.style.getPropertyValue("--size").trim() || "2px",
        startAt: 0.3 + travelOrder[index] * 0.008 + random() * 0.1,
        duration: 1.45 + random() * 0.45
      };
    });

    flights.forEach(({ star, part }) => {
      star.dataset.heartPart = part;
    });

    let releaseTimeline = null;
    let releasingNow = false;
    let formedNow = Boolean(reduceMotion);
    let cancelled = false;

    // Snap the finished heart back onto the layout box (also realigns on resize).
    const alignHeart = () => {
      if (!formedNow || releasingNow) return;

      const rect = heart.getBoundingClientRect();
      const viewportWidth = field.clientWidth;
      const viewportHeight = field.clientHeight;

      flights.forEach((flight) => {
        const { star, homeLeft, homeTop, unitX, unitY, arc } = flight;
        const dx =
          rect.left + (unitX / HEART_WIDTH) * rect.width - homeLeft * viewportWidth;
        const dy =
          rect.top + (unitY / HEART_HEIGHT) * rect.height - homeTop * viewportHeight;

        flight.dx = dx;
        flight.dy = dy;
        flight.cx = dx / 2 - dy * arc;
        flight.cy = dy / 2 + dx * arc;

        gsap.set(star, { x: dx, y: dy });
      });
    };

    const ctx = gsap.context(() => {
      if (reduceMotion) {
        flights.forEach(({ star, dx, dy, size }) => {
          gsap.set(star, { x: dx, y: dy, "--size": `${size}px` });
        });
        return;
      }

      const timeline = gsap.timeline({
        onComplete: () => {
          formedNow = true;
          alignHeart();
          field.classList.remove("is-gathering");
          field.classList.add("is-heart");
          setFormed(true);
        }
      });

      field.classList.add("is-gathering");

      flights.forEach(({ star, dx, dy, cx, cy, size, startAt, duration }) => {
        const progress = { value: 0 };
        const setX = gsap.quickSetter(star, "x", "px");
        const setY = gsap.quickSetter(star, "y", "px");

        gsap.set(star, { x: 0, y: 0 });

        timeline.to(
          progress,
          {
            value: 1,
            duration,
            ease: "power3.inOut",
            onUpdate: () => {
              const t = progress.value;
              const u = 1 - t;

              setX(2 * u * t * cx + t * t * dx);
              setY(2 * u * t * cy + t * t * dy);
            }
          },
          startAt
        );

        timeline.to(
          star,
          { "--size": `${size}px`, duration: duration * 0.75, ease: "power1.out" },
          startAt
        );
      });
    }, field);

    const handleResize = () => alignHeart();

    if (reduceMotion) {
      field.classList.add("is-heart");
    } else {
      window.addEventListener("resize", handleResize);
    }

    // Late web fonts can nudge the layout; keep the heart glued to its box.
    document.fonts?.ready.then(() => {
      if (!cancelled) alignHeart();
    });

    releaseRef.current = () => {
      if (reduceMotion || releasingNow) return Promise.resolve();

      releasingNow = true;
      field.classList.remove("is-heart", "is-gathering");
      field.classList.add("is-releasing");

      const releaseRandom = createRandom(77);

      return new Promise((resolve) => {
        releaseTimeline = gsap.timeline({
          onComplete: () => {
            field.classList.remove("is-releasing");
            resolve();
          }
        });

        flights.forEach(({ star, dx, dy, cx, cy, homeSize }) => {
          const progress = { value: 1 };
          const setX = gsap.quickSetter(star, "x", "px");
          const setY = gsap.quickSetter(star, "y", "px");
          const startAt = releaseRandom() * 0.22;
          const duration = 0.85 + releaseRandom() * 0.3;

          releaseTimeline.to(
            progress,
            {
              value: 0,
              duration,
              ease: "power2.inOut",
              onUpdate: () => {
                const t = progress.value;
                const u = 1 - t;

                setX(2 * u * t * cx + t * t * dx);
                setY(2 * u * t * cy + t * t * dy);
              }
            },
            startAt
          );

          releaseTimeline.to(
            star,
            { "--size": homeSize, duration, ease: "power2.in" },
            startAt
          );
        });
      });
    };

    return () => {
      cancelled = true;
      releasingNow = true;
      releaseTimeline?.kill();
      releaseRef.current = null;
      window.removeEventListener("resize", handleResize);
      ctx.revert();
      field.classList.remove("is-gathering", "is-heart", "is-releasing");

      stars.forEach((star, index) => {
        delete star.dataset.heartPart;
        star.setAttribute("style", originalStyles[index]);
      });
    };
  }, [fieldRef, reduceMotion]);

  const handleContinue = () => {
    if (releasing || !isFormed || continueLockRef.current) return;

    continueLockRef.current = true;
    setReleasing(true);

    const release = releaseRef.current;
    const finish = () => onComplete();

    if (release) release().then(finish);
    else finish();
  };

  return (
    <section
      className={`magic-screen heart-stars-screen${isFormed ? " is-formed" : ""}${releasing ? " is-releasing" : ""}`}
    >
      <p className="magic-label">AIK UNIVERSE AP K LIYE</p>

      <div className="constellation" ref={heartRef} aria-hidden="true" />

      <motion.div
        className="magic-caption"
        style={{ visibility: isFormed ? "visible" : "hidden" }}
        initial={false}
        animate={
          !isFormed
            ? { opacity: 0, y: reduceMotion ? 0 : 20 }
            : releasing
              ? { opacity: 0, y: reduceMotion ? 0 : 8 }
              : { opacity: 1, y: 0 }
        }
        transition={{ duration: reduceMotion ? 0 : releasing ? 0.3 : 0.6 }}
        aria-hidden={!isFormed || releasing}
      >
        <h1>Every star leads to you.</h1>

        <p>A little universe, created just for you.</p>

        <button
          type="button"
          onClick={handleContinue}
          disabled={!isFormed || releasing}
          tabIndex={isFormed && !releasing ? 0 : -1}
        >
          Continue ✨
        </button>
      </motion.div>
    </section>
  );
}
