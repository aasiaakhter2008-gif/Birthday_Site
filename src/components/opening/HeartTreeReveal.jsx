import { useLayoutEffect, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";

import {
  BACK_BLOBS,
  BACK_BRANCHES,
  BACK_LEAVES,
  BLOSSOM_SPRIGS,
  BRANCHES,
  FINE_ROOTS,
  FIREFLIES,
  FRONT_BLOBS,
  FRONT_LEAVES,
  GLOW_HEARTS,
  GRASS_BACK,
  GRASS_FRONT,
  GROUND_FLOWERS,
  HEART_PATH,
  MID_BLOBS,
  MID_LEAVES,
  ORBITS,
  PETALS,
  PETAL_PATH,
  ROOTS,
  SPARKLES,
  SPARKLE_PATH
} from "./treeScene";

function renderBlobs(blobs) {
  return blobs.map((blob, index) => (
    <ellipse
      key={`blob-${index}`}
      cx={blob.x}
      cy={blob.y}
      rx={blob.rx}
      ry={blob.ry}
      fill={`url(#${blob.fill})`}
      opacity={blob.opacity ?? 1}
      transform={`rotate(${blob.rotate} ${blob.x} ${blob.y})`}
    />
  ));
}

function renderHeartLeaves(leaves) {
  return leaves.map((leaf, index) => (
    <g key={index} transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.rotation})`}>
      <g
        className={`heart-leaf${leaf.layer === "back" ? " heart-leaf-back" : ""}`}
        style={{
          "--leaf-duration": leaf.duration,
          "--leaf-delay": leaf.delay
        }}
      >
        <path
          d={HEART_PATH}
          transform={`scale(${leaf.scale})`}
          fill={leaf.fill}
          opacity={leaf.opacity}
        />
      </g>
    </g>
  ));
}

function renderGrass(blades) {
  return blades.map((blade, index) => (
    <path
      key={`grass-${index}`}
      className="tree-grass"
      d={`M ${blade.x} ${blade.y} Q ${blade.x + blade.lean * 0.35} ${blade.y - blade.h * 0.6} ${blade.x + blade.lean} ${blade.y - blade.h}`}
      fill="none"
      stroke={blade.tone}
      strokeWidth={blade.w}
      strokeLinecap="round"
      style={{
        "--grass-duration": blade.duration,
        "--grass-delay": blade.delay
      }}
    />
  ));
}

function renderGlowHeart(heart, index) {
  const s = heart.scale;

  return (
    <g key={`heart-${index}`} transform={`translate(${heart.x} ${heart.y})`}>
      <g className="tree-heart">
        <g
          className="tree-heart-pulse"
          style={{ "--pulse-delay": `${-((index * 0.37) % 2.8)}s` }}
        >
          <circle r={s * 27} fill={heart.gold ? "url(#heartHaloGold)" : "url(#heartHaloPink)"} />
          <path
            d={HEART_PATH}
            transform={`scale(${s})`}
            fill={heart.gold ? "url(#heartGoldGrad)" : "url(#heartGrad)"}
          />
          <ellipse
            cx={-4.9 * s}
            cy={-5.4 * s}
            rx={2.5 * s}
            ry={3.7 * s}
            transform={`rotate(-26 ${-4.9 * s} ${-5.4 * s})`}
            fill="#ffffff"
            opacity="0.55"
          />
        </g>
      </g>
    </g>
  );
}

export default function HeartTreeReveal({ onComplete }) {
  const [show, setShow] = useState(false);
  const stageRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const ground = gsap.utils.toArray(".tree-ground", stageRef.current);
      const wood = gsap.utils.toArray(".tree-wood", stageRef.current);
      const canopy = gsap.utils.toArray(".canopy-layer", stageRef.current);
      const hearts = gsap.utils.toArray(".tree-heart", stageRef.current);

      if (reduceMotion) {
        gsap.set([...ground, ...wood, ...canopy, ...hearts], {
          opacity: 1,
          scale: 1,
          scaleX: 1,
          scaleY: 1
        });
        return;
      }

      gsap.set(ground, {
        opacity: 0,
        scaleX: 0.25,
        transformOrigin: "50% 50%"
      });
      gsap.set(wood, {
        opacity: 0,
        scaleY: 0.05,
        transformOrigin: "50% 100%"
      });
      gsap.set(canopy, {
        opacity: 0,
        scale: 0.2,
        transformOrigin: "50% 72%"
      });
      gsap.set(hearts, {
        opacity: 0,
        scale: 0,
        transformOrigin: "50% 50%"
      });

      const timeline = gsap.timeline({
        defaults: { ease: "power2.out" }
      });

      timeline
        .to(ground, {
          opacity: 1,
          scaleX: 1,
          duration: 0.9
        })
        .to(
          wood,
          {
            opacity: 1,
            scaleY: 1,
            duration: 1.5,
            ease: "power3.out"
          },
          0.08
        )
        .to(
          canopy[0],
          {
            opacity: 1,
            scale: 1,
            duration: 1.05,
            ease: "back.out(1.35)"
          },
          0.55
        )
        .to(
          canopy[1],
          {
            opacity: 1,
            scale: 1,
            duration: 1.1,
            ease: "back.out(1.35)"
          },
          0.78
        )
        .to(
          canopy[2],
          {
            opacity: 1,
            scale: 1,
            duration: 1.05,
            ease: "back.out(1.35)"
          },
          0.98
        )
        .to(
          hearts,
          {
            opacity: 1,
            scale: 1,
            duration: 0.55,
            stagger: 0.024,
            ease: "back.out(2.4)"
          },
          1.04
        );
    }, stageRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section className="magic-screen tree-screen">
      <motion.div
        className="heart-tree-art"
        aria-hidden="true"
        initial={{
          opacity: 0,
          scale: reduceMotion ? 1 : 0.88,
          y: reduceMotion ? 0 : 14
        }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{
          duration: reduceMotion ? 0 : 0.9,
          ease: [0.2, 0.8, 0.2, 1]
        }}
      >
        <svg
          ref={stageRef}
          className="tree-svg"
          viewBox="0 0 520 540"
          role="presentation"
          focusable="false"
        >
          <defs>
            <radialGradient id="treeHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffb0d2" stopOpacity="0.32" />
              <stop offset="45%" stopColor="#a45ce0" stopOpacity="0.17" />
              <stop offset="100%" stopColor="#080713" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="treeSunGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffd9c0" stopOpacity="0.34" />
              <stop offset="42%" stopColor="#ff9fd4" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#ff9fd4" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="trunkGrad" x1="0" y1="0.8" x2="1" y2="0.2">
              <stop offset="0%" stopColor="#c88b98" />
              <stop offset="20%" stopColor="#9a6076" />
              <stop offset="52%" stopColor="#6c3f56" />
              <stop offset="82%" stopColor="#45263d" />
              <stop offset="100%" stopColor="#2a1631" />
            </linearGradient>

            <linearGradient id="branchGrad" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#3c2344" />
              <stop offset="55%" stopColor="#82506a" />
              <stop offset="100%" stopColor="#d1909e" />
            </linearGradient>

            <linearGradient id="rootGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6f4058" />
              <stop offset="100%" stopColor="#201027" />
            </linearGradient>

            <radialGradient id="groundAura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ff8fd8" stopOpacity="0.24" />
              <stop offset="45%" stopColor="#8a55d8" stopOpacity="0.13" />
              <stop offset="100%" stopColor="#8a55d8" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="moundGrad" cx="50%" cy="30%" r="68%">
              <stop offset="0%" stopColor="#8052a4" stopOpacity="0.95" />
              <stop offset="42%" stopColor="#4e2e72" stopOpacity="0.92" />
              <stop offset="78%" stopColor="#2b1946" stopOpacity="0.68" />
              <stop offset="100%" stopColor="#1b1030" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="canopyDeep" cx="44%" cy="38%" r="66%">
              <stop offset="0%" stopColor="#5c368c" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#3c2268" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#261442" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="canopyMid" cx="42%" cy="36%" r="66%">
              <stop offset="0%" stopColor="#a45fd2" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#6c3fa2" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#3c2268" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="canopyLight" cx="40%" cy="34%" r="68%">
              <stop offset="0%" stopColor="#ffc6ea" stopOpacity="0.84" />
              <stop offset="36%" stopColor="#d083d8" stopOpacity="0.5" />
              <stop offset="70%" stopColor="#9a5cc0" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#7a45a8" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="canopyWarm" cx="40%" cy="34%" r="68%">
              <stop offset="0%" stopColor="#ffe2c6" stopOpacity="0.82" />
              <stop offset="36%" stopColor="#ffa6d6" stopOpacity="0.44" />
              <stop offset="70%" stopColor="#d07ac8" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#a05ccc" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="canopySun" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffe0c8" stopOpacity="0.48" />
              <stop offset="38%" stopColor="#ffa6d8" stopOpacity="0.2" />
              <stop offset="72%" stopColor="#ffa6d8" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#ffa6d8" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="heartGrad" cx="35%" cy="28%" r="82%">
              <stop offset="0%" stopColor="#fff4fb" />
              <stop offset="38%" stopColor="#ffa6de" />
              <stop offset="100%" stopColor="#e04fae" />
            </radialGradient>

            <radialGradient id="heartGoldGrad" cx="35%" cy="28%" r="82%">
              <stop offset="0%" stopColor="#fffbe4" />
              <stop offset="42%" stopColor="#ffd884" />
              <stop offset="100%" stopColor="#f58b86" />
            </radialGradient>

            <radialGradient id="heartHaloPink" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffb3e4" stopOpacity="0.6" />
              <stop offset="45%" stopColor="#ff7ad0" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#ff7ad0" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="heartHaloGold" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffe9b5" stopOpacity="0.6" />
              <stop offset="45%" stopColor="#ffbf72" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#ffbf72" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="fireflyGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="30%" stopColor="#ffd3f3" stopOpacity="0.8" />
              <stop offset="62%" stopColor="#ff8fdc" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#ff8fdc" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="leafDeep" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#5c3488" />
              <stop offset="100%" stopColor="#33205a" />
            </linearGradient>

            <linearGradient id="leafPlum" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8f52ad" />
              <stop offset="100%" stopColor="#532c78" />
            </linearGradient>

            <linearGradient id="leafRose" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#d977c4" />
              <stop offset="100%" stopColor="#8b45a0" />
            </linearGradient>

            <linearGradient id="leafWarm" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffb0dd" />
              <stop offset="100%" stopColor="#c56cc0" />
            </linearGradient>

            <linearGradient id="leafLight" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffd8f0" />
              <stop offset="100%" stopColor="#e894d6" />
            </linearGradient>

            <linearGradient id="leafGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffedb8" />
              <stop offset="100%" stopColor="#ffb09a" />
            </linearGradient>
          </defs>

          {/* Soft aura and a warm patch of light behind the sunlit side */}
          <ellipse
            className="tree-halo"
            cx="260"
            cy="220"
            rx="238"
            ry="205"
            fill="url(#treeHalo)"
          />
          <ellipse
            className="tree-sun"
            cx="190"
            cy="124"
            rx="158"
            ry="118"
            fill="url(#treeSunGrad)"
          />

          <g className="tree-orbits" aria-hidden="true">
            {ORBITS.map((orbit, index) => (
              <g
                key={index}
                className={`tree-orbit ${orbit.reverse ? "tree-orbit-reverse" : ""}`}
                style={{
                  "--orbit-duration": orbit.duration,
                  "--orbit-delay": `${-index * 9}s`
                }}
              >
                <g transform={`rotate(${orbit.rotate} ${orbit.cx} ${orbit.cy})`}>
                  <ellipse
                    cx={orbit.cx}
                    cy={orbit.cy}
                    rx={orbit.rx}
                    ry={orbit.ry}
                    fill="none"
                    stroke="#f4b8e8"
                    strokeOpacity={orbit.opacity}
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeDasharray={orbit.dash}
                  />
                  <circle cx={orbit.cx + orbit.rx} cy={orbit.cy} r="3.2" fill="#ffe6f7" opacity="0.8" />
                  <circle
                    cx={orbit.cx - orbit.rx * 0.74}
                    cy={orbit.cy + orbit.ry * 0.67}
                    r="2.2"
                    fill="#ffc9ef"
                    opacity="0.7"
                  />
                </g>
              </g>
            ))}
          </g>

          {/* Ground: soft aura, a little mound, contact shadow and grass behind the trunk */}
          <g className="tree-ground">
            <ellipse cx="260" cy="502" rx="232" ry="34" fill="url(#groundAura)" />
            <ellipse cx="260" cy="502" rx="202" ry="27" fill="url(#moundGrad)" />
            <ellipse cx="260" cy="497" rx="72" ry="9.5" fill="#130a24" opacity="0.55" />
            {renderGrass(GRASS_BACK)}
            <ellipse
              className="tree-ground-glow"
              cx="260"
              cy="495"
              rx="156"
              ry="20"
              fill="#ff9ee0"
              opacity="0.16"
            />
          </g>

          {/* Back canopy: deep foliage glow and dark heart leaves behind the wood */}
          <g className="canopy-layer canopy-back">
            <g className="canopy-sway canopy-sway-back">
              {renderBlobs(BACK_BLOBS)}
              {renderHeartLeaves(BACK_LEAVES)}
            </g>
          </g>

          {/* Tree of Life: spreading roots, gnarled trunk, fanning boughs */}
          <g className="tree-wood">
            <g
              className="tree-roots"
              fill="none"
              stroke="url(#rootGrad)"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {ROOTS.map((root, index) => (
                <path key={index} d={root.d} strokeWidth={root.w} />
              ))}
            </g>

            <g
              className="tree-roots-light"
              fill="none"
              stroke="#ffc3cd"
              strokeOpacity="0.24"
              strokeLinecap="round"
              strokeLinejoin="round"
              transform="translate(-1.6 -2)"
            >
              {ROOTS.slice(0, 4).map((root, index) => (
                <path key={index} d={root.d} strokeWidth="2.8" />
              ))}
            </g>

            <g className="tree-roots-fine" fill="none" stroke="url(#rootGrad)" strokeLinecap="round">
              {FINE_ROOTS.map((root, index) => (
                <path key={index} d={root.d} strokeWidth={root.w} />
              ))}
            </g>

            <path
              className="tree-trunk"
              d="M213 497
                 C222 483 229 466 231 448
                 C233 430 226 411 226 393
                 C226 374 233 356 243 340
                 C248 331 254 323 260 316
                 C266 323 272 332 278 341
                 C288 358 292 376 287 395
                 C282 413 274 430 277 449
                 C280 468 290 484 307 497
                 C290 504 271 506 260 506
                 C247 506 228 503 213 497 Z"
              fill="url(#trunkGrad)"
            />

            <g className="tree-bark" fill="none" strokeLinecap="round">
              <path
                d="M238 492 C231 468 236 450 234 431 C232 412 238 391 246 370 C250 358 254 345 258 332"
                stroke="#ffd9df"
                strokeOpacity="0.3"
                strokeWidth="3.2"
              />
              <path
                d="M257 495 C252 471 257 451 253 431 C249 412 258 392 255 372 C253 359 258 346 260 336"
                stroke="#170b20"
                strokeOpacity="0.36"
                strokeWidth="3.2"
              />
              <path
                d="M271 491 C266 469 271 451 268 432 C264 413 272 393 270 374"
                stroke="#f6c3cd"
                strokeOpacity="0.24"
                strokeWidth="2.4"
              />
              <path
                d="M231 489 C236 470 237 454 235 439 C232 423 231 407 233 393"
                stroke="#170b20"
                strokeOpacity="0.32"
                strokeWidth="2.6"
              />
              <path
                d="M247 473 C250 464 249 456 247 448"
                stroke="#170b20"
                strokeOpacity="0.36"
                strokeWidth="1.6"
              />
              <path
                d="M280 478 C277 465 278 455 281 444"
                stroke="#170b20"
                strokeOpacity="0.3"
                strokeWidth="1.5"
              />
              <ellipse cx="250" cy="431" rx="3.6" ry="6.4" fill="#2b162f" opacity="0.55" />
              <ellipse cx="250.5" cy="431" rx="1.6" ry="3.1" fill="#180c20" opacity="0.75" />
              <ellipse cx="270" cy="405" rx="2.2" ry="4" fill="#2b162f" opacity="0.45" />
              <path
                d="M246 490 C243 480 241 472 240 462"
                stroke="#170b20"
                strokeOpacity="0.42"
                strokeWidth="2"
              />
              <path
                d="M275 484 C273 472 272 462 274 452"
                stroke="#f6c3cd"
                strokeOpacity="0.2"
                strokeWidth="2"
              />
              <path
                d="M262 470 C261 460 262 451 265 442"
                stroke="#170b20"
                strokeOpacity="0.3"
                strokeWidth="1.7"
              />
              <path
                d="M236 416 C239 404 243 393 250 382"
                stroke="#f6c3cd"
                strokeOpacity="0.18"
                strokeWidth="2.2"
              />
              <path
                d="M284 446 C280 437 278 428 279 420"
                stroke="#170b20"
                strokeOpacity="0.3"
                strokeWidth="1.6"
              />
              {/* Sunlit rim on the left contour, soft shade on the right */}
              <path
                d="M215.5 493.5 C223.5 481 229 466 231 449 C233 431 227 412 227.5 394 C228 376 234 359 243.5 343"
                stroke="#ffd2da"
                strokeOpacity="0.42"
                strokeWidth="2.2"
              />
              <path
                d="M304.5 495 C291 484 281 468 278 449 C275 431 282 413 287 396"
                stroke="#140a1e"
                strokeOpacity="0.45"
                strokeWidth="2.6"
              />
              {/* Faint bounce light picked up from the glowing ground */}
              <path
                d="M296 487 C286 476 280 465 277 451 C274 437 279 422 284 407"
                stroke="#ffc4d4"
                strokeOpacity="0.22"
                strokeWidth="1.8"
              />
            </g>

            {/* A glowing heart set into the trunk */}
            <g transform="translate(263 412)" className="tree-trunk-heart">
              <circle r="34" fill="url(#heartHaloPink)" />
              <ellipse cx="0" cy="1.5" rx="21.5" ry="23.5" fill="#1a0b22" opacity="0.34" />
              <g className="tree-trunk-heart-pulse">
                <path d={HEART_PATH} transform="scale(1.42)" fill="url(#heartGrad)" />
                <ellipse
                  cx="-4.8"
                  cy="-4.6"
                  rx="2"
                  ry="3.1"
                  fill="#ffffff"
                  opacity="0.55"
                  transform="rotate(-28 -4.8 -4.6)"
                />
              </g>
            </g>

            <g
              className="tree-branches-back"
              fill="none"
              stroke="url(#branchGrad)"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.82"
            >
              {BACK_BRANCHES.map((branch, index) => (
                <path key={index} d={branch.d} strokeWidth={branch.w} />
              ))}
            </g>

            <g
              className="tree-branches"
              fill="none"
              stroke="url(#branchGrad)"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {BRANCHES.map((branch, index) => (
                <path key={index} d={branch.d} strokeWidth={branch.w} />
              ))}
            </g>

            <g
              className="tree-branches-light"
              fill="none"
              stroke="#ffd6de"
              strokeOpacity="0.26"
              strokeLinecap="round"
              strokeLinejoin="round"
              transform="translate(-2 -2)"
            >
              {BRANCHES.filter((branch) => branch.hi).map((branch, index) => (
                <path key={index} d={branch.d} strokeWidth="2.3" />
              ))}
            </g>
          </g>

          {/* Middle canopy: recessed heart leaves and the body of the crown */}
          <g className="canopy-layer canopy-mid">
            <g className="canopy-sway canopy-sway-mid">
              {renderBlobs(MID_BLOBS)}
              {renderHeartLeaves(MID_LEAVES)}
            </g>
          </g>

          {/* Front canopy: sunlit heart leaves and glowing blossom hearts */}
          <g className="canopy-layer canopy-front">
            <g className="canopy-sway canopy-sway-front">
              {renderBlobs(FRONT_BLOBS)}
              {renderHeartLeaves(FRONT_LEAVES)}
              {renderHeartLeaves(BLOSSOM_SPRIGS.map((leaf) => ({ ...leaf, layer: "front" })))}
              {GLOW_HEARTS.map(renderGlowHeart)}
            </g>
          </g>

          {/* Front grass and tiny glowing blossoms over the root tips */}
          <g className="tree-ground tree-ground-front">
            {renderGrass(GRASS_FRONT)}
            {GROUND_FLOWERS.map((flower, index) => (
              <g key={`flower-${index}`} transform={`translate(${flower.x} ${flower.y})`}>
                <g
                  className="tree-flower"
                  style={{
                    "--flower-duration": flower.duration,
                    "--flower-delay": flower.delay
                  }}
                >
                  <circle r={flower.r * 4} fill="url(#fireflyGrad)" opacity="0.85" />
                  <circle r={flower.r * 1.2} fill={flower.tone} />
                </g>
              </g>
            ))}
          </g>

          {/* Sparkles drifting around the crown */}
          <g className="tree-sparkles" aria-hidden="true">
            {SPARKLES.map((sparkle, index) => (
              <g key={`sparkle-${index}`} transform={`translate(${sparkle.x} ${sparkle.y})`}>
                <g
                  className="tree-sparkle"
                  style={{
                    "--twinkle-duration": `${sparkle.duration}s`,
                    "--twinkle-delay": `${sparkle.delay}s`
                  }}
                >
                  <path
                    d={SPARKLE_PATH}
                    transform={`scale(${sparkle.scale})`}
                    fill={sparkle.fill}
                  />
                </g>
              </g>
            ))}
          </g>

          {/* Drifting petals and fireflies */}
          <g className="tree-ambient" aria-hidden="true">
            {PETALS.map((petal, index) => (
              <g key={index} transform={`translate(${petal.x} ${petal.y})`}>
                <g
                  className="tree-petal"
                  style={{
                    "--petal-duration": `${petal.duration}s`,
                    "--petal-delay": `${petal.delay}s`,
                    "--petal-sway": petal.sway
                  }}
                >
                  <path
                    d={PETAL_PATH}
                    transform={`scale(${petal.scale})`}
                    fill={petal.fill}
                  />
                </g>
              </g>
            ))}

            {FIREFLIES.map((firefly, index) => (
              <g key={index} transform={`translate(${firefly.x} ${firefly.y})`}>
                <g
                  className="tree-firefly"
                  style={{
                    "--fly-duration": `${4.6 + (index % 5) * 0.8}s`,
                    "--fly-delay": `${-((index * 0.9) % 4.5)}s`
                  }}
                >
                  <circle r={firefly.size * 8} fill="url(#fireflyGrad)" />
                  <circle r={firefly.size * 1.5} fill="#fff4fc" />
                </g>
              </g>
            ))}
          </g>
        </svg>
      </motion.div>

      {show && (
        <motion.div
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 24
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
            delay: reduceMotion ? 0 : 0.5
          }}
        >
          <p className="magic-label">
            TODAY THE UNIVERSE CELEBRATES YOU
          </p>

          <h2>HAPPY BIRTHDAY!</h2>

          <h1>ANOOSHA</h1>
          <h2>My One And Only</h2>

          <p>
            May your life always bloom with happiness.
          </p>

          <button type="button" onClick={onComplete}>
            Enter our memories
          </button>
        </motion.div>
      )}
    </section>
  );
}
