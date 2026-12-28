import { useState } from "react";
import { motion } from "framer-motion";

const HEART_PATH =
  "M0 14C-3 10-13 3-13-4C-13-10-8-13-4-13C-1.5-13 0-11.2 0-9C0-11.2 1.5-13 4-13C8-13 13-10 13-4C13 3 3 10 0 14Z";

const PALETTES = {
  left: {
    furTop: "#fff2e6",
    furMid: "#f9c4ae",
    furLow: "#e99497",
    earTop: "#ffd6dd",
    earLow: "#f59db6",
    bellyTop: "#fffaf5",
    bellyLow: "#ffe2d5",
    paw: "#fff4ea",
    outline: "#8a4c60",
    heartTop: "#ffc4d5",
    heartLow: "#ff7ea6",
    blush: "#ff8da3"
  },
  right: {
    furTop: "#f5efff",
    furMid: "#cfbbf7",
    furLow: "#9d82da",
    earTop: "#ecdeff",
    earLow: "#c7a6f6",
    bellyTop: "#fcf9ff",
    bellyLow: "#e9ddff",
    paw: "#f8f3ff",
    outline: "#57448a",
    heartTop: "#ffc4e6",
    heartLow: "#f47ec2",
    blush: "#ff97b8"
  }
};

function HugCharacter({ side, name }) {
  const palette = PALETTES[side];
  const id = side;
  const mirror = side === "right" ? "translate(160 0) scale(-1 1)" : undefined;
  const earTilt = side === "left" ? { left: -24, right: 18 } : { left: -14, right: 14 };

  return (
    <div className={`hug-character character-${side}`}>
      <div className="character-figure">
        <svg
          className="character-svg"
          viewBox="0 0 160 220"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient id={`bunnyFur-${id}`} x1="0.2" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor={palette.furTop} />
              <stop offset="52%" stopColor={palette.furMid} />
              <stop offset="100%" stopColor={palette.furLow} />
            </linearGradient>

            <linearGradient id={`bunnyBelly-${id}`} x1="0" y1="0" x2="0.35" y2="1">
              <stop offset="0%" stopColor={palette.bellyTop} />
              <stop offset="100%" stopColor={palette.bellyLow} />
            </linearGradient>

            <linearGradient id={`bunnyEar-${id}`} x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0%" stopColor={palette.earTop} />
              <stop offset="100%" stopColor={palette.earLow} />
            </linearGradient>

            <radialGradient id={`bunnyBlush-${id}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={palette.blush} stopOpacity="0.85" />
              <stop offset="100%" stopColor={palette.blush} stopOpacity="0" />
            </radialGradient>

            <linearGradient id={`bunnyHeart-${id}`} x1="0" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor={palette.heartTop} />
              <stop offset="100%" stopColor={palette.heartLow} />
            </linearGradient>
          </defs>

          <g transform={mirror}>
            {/* Soft floor shadow */}
            <ellipse cx="80" cy="210" rx="50" ry="8.5" fill="#05030c" opacity="0.5" />
            <ellipse cx="80" cy="210" rx="31" ry="4.5" fill="#05030c" opacity="0.42" />

            {/* Body */}
            <path
              d="M52 148 C39 160 33 182 40 196 C49 208 68 209 80 209 C92 209 111 208 120 196 C127 182 121 160 108 148 Z"
              fill={`url(#bunnyFur-${id})`}
              stroke={palette.outline}
              strokeOpacity="0.18"
              strokeWidth="1.6"
            />

            {/* Belly */}
            <ellipse
              cx="80"
              cy="180"
              rx="27"
              ry="24"
              fill={`url(#bunnyBelly-${id})`}
              opacity="0.96"
            />

            {/* Feet */}
            <ellipse
              cx="58"
              cy="203"
              rx="19"
              ry="10.5"
              fill={`url(#bunnyBelly-${id})`}
              stroke={palette.outline}
              strokeOpacity="0.14"
              strokeWidth="1.4"
            />
            <ellipse
              cx="102"
              cy="203"
              rx="19"
              ry="10.5"
              fill={`url(#bunnyBelly-${id})`}
              stroke={palette.outline}
              strokeOpacity="0.14"
              strokeWidth="1.4"
            />
            <path
              d="M52 204 C52 207 53 210 55 212 M60 204 C60 207 61 210 62 212 M100 204 C100 207 101 210 102 212 M108 204 C108 207 109 210 110 212"
              fill="none"
              stroke={palette.outline}
              strokeOpacity="0.35"
              strokeWidth="1.6"
              strokeLinecap="round"
            />

            {/* Little heart on the chest */}
            <g transform="translate(80 180)">
              <path
                d={HEART_PATH}
                transform="scale(0.68)"
                fill={`url(#bunnyHeart-${id})`}
              />
              <circle cx="-3.8" cy="-4.4" r="1.8" fill="#ffffff" opacity="0.65" />
            </g>

            {/* Arms: outer arm hangs at the side, inner arm wraps around the other bunny */}
            <g transform="translate(46 154)">
              <g className="bunny-arm arm-outer">
                <rect
                  x="-11"
                  y="-2"
                  width="22"
                  height="62"
                  rx="11"
                  fill={`url(#bunnyFur-${id})`}
                  stroke={palette.outline}
                  strokeOpacity="0.16"
                  strokeWidth="1.5"
                />
                <ellipse cx="0" cy="53" rx="8" ry="8.6" fill={palette.paw} opacity="0.9" />
              </g>
            </g>

            <g transform="translate(114 154)">
              <g className="bunny-arm arm-inner">
                <rect
                  x="-11"
                  y="-2"
                  width="22"
                  height="62"
                  rx="11"
                  fill={`url(#bunnyFur-${id})`}
                  stroke={palette.outline}
                  strokeOpacity="0.16"
                  strokeWidth="1.5"
                />
                <ellipse cx="0" cy="53" rx="8" ry="8.6" fill={palette.paw} opacity="0.9" />
              </g>
            </g>

            {/* Head + ears */}
            <g className="bunny-head">
              <g transform={`translate(54 84) rotate(${earTilt.left})`}>
                <g className="bunny-ear bunny-ear-left">
                  <path
                    d="M-13 2 C-18 -20 -16 -50 -8 -65 C-4 -73 8 -73 12 -64 C19 -47 17 -20 13 2 Z"
                    fill={`url(#bunnyFur-${id})`}
                    stroke={palette.outline}
                    strokeOpacity="0.18"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M-6 0 C-10 -18 -9 -42 -4 -53 C-1 -59 5 -59 8 -52 C11 -39 10 -18 6 0 Z"
                    fill={`url(#bunnyEar-${id})`}
                  />
                  <path
                    d="M-3 -8 C-5 -15 -1 -21 4 -17"
                    fill="none"
                    stroke={palette.paw}
                    strokeOpacity="0.7"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </g>
              </g>

              <g transform={`translate(106 84) rotate(${earTilt.right})`}>
                <g className="bunny-ear bunny-ear-right">
                  <path
                    d="M-13 2 C-18 -20 -16 -50 -8 -65 C-4 -73 8 -73 12 -64 C19 -47 17 -20 13 2 Z"
                    fill={`url(#bunnyFur-${id})`}
                    stroke={palette.outline}
                    strokeOpacity="0.18"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M-6 0 C-10 -18 -9 -42 -4 -53 C-1 -59 5 -59 8 -52 C11 -39 10 -18 6 0 Z"
                    fill={`url(#bunnyEar-${id})`}
                  />
                  <path
                    d="M3 -8 C5 -15 1 -21 -4 -17"
                    fill="none"
                    stroke={palette.paw}
                    strokeOpacity="0.7"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </g>
              </g>

              {/* Head shape */}
              <path
                d="M24 108 C24 80 49 61 80 61 C111 61 136 80 136 108 C136 134 112 156 80 156 C48 156 24 134 24 108 Z"
                fill={`url(#bunnyFur-${id})`}
                stroke={palette.outline}
                strokeOpacity="0.2"
                strokeWidth="1.8"
              />

              {/* Forehead fluff */}
              <path
                d="M72 66 C72 57 80 53 85 60 C89 54 97 55 97 64"
                fill={`url(#bunnyFur-${id})`}
                stroke={palette.outline}
                strokeOpacity="0.16"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />

              {/* Glossy top highlight */}
              <ellipse
                cx="64"
                cy="86"
                rx="25"
                ry="9"
                fill="#ffffff"
                opacity="0.26"
                transform="rotate(-18 64 86)"
              />

              {/* Blush */}
              <circle cx="47" cy="131" r="14" fill={`url(#bunnyBlush-${id})`} />
              <circle cx="113" cy="131" r="14" fill={`url(#bunnyBlush-${id})`} />

              {/* Sparkly open eyes */}
              <g className="bunny-eyes-open">
                <ellipse cx="62" cy="113" rx="6.8" ry="8.6" fill="#35203f" />
                <ellipse cx="98" cy="113" rx="6.8" ry="8.6" fill="#35203f" />
                <circle cx="59.6" cy="109.4" r="2.6" fill="#ffffff" opacity="0.95" />
                <circle cx="95.6" cy="109.4" r="2.6" fill="#ffffff" opacity="0.95" />
                <circle cx="64.6" cy="116.6" r="1.25" fill="#ffffff" opacity="0.6" />
                <circle cx="100.6" cy="116.6" r="1.25" fill="#ffffff" opacity="0.6" />
              </g>

              {/* Happy closed eyes for the hug */}
              <g className="bunny-eyes-happy">
                <path
                  d="M53 116 Q62 105 71 116"
                  fill="none"
                  stroke="#35203f"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                />
                <path
                  d="M89 116 Q98 105 107 116"
                  fill="none"
                  stroke="#35203f"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                />
              </g>

              {/* Nose */}
              <path
                d="M74.5 121 Q80 117.5 85.5 121 Q83 126.5 80 126.5 Q77 126.5 74.5 121 Z"
                fill="#e26a87"
              />
              <ellipse cx="78.4" cy="120.6" rx="1.7" ry="0.8" fill="#ffffff" opacity="0.55" />

              {/* Idle mouth */}
              <g className="bunny-mouth-idle">
                <path
                  d="M80 126.5 Q80 133 72.5 133 M80 126.5 Q80 133 87.5 133"
                  fill="none"
                  stroke="#6b3a55"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </g>

              {/* Happy open smile */}
              <g className="bunny-mouth-happy">
                <path
                  d="M69 129 Q80 134 91 129 Q89 144 80 144 Q71 144 69 129 Z"
                  fill="#7b2f4a"
                />
                <path
                  d="M75 139 Q80 143 85 139 Q82 136.5 80 138 Q78 136.5 75 139 Z"
                  fill="#ff8fa6"
                />
              </g>

              {/* Heart clip at the ear base */}
              <g transform="translate(40 82) rotate(-16)">
                <path
                  d={HEART_PATH}
                  transform="scale(0.72)"
                  fill={`url(#bunnyHeart-${id})`}
                  stroke="#ffffff"
                  strokeOpacity="0.55"
                  strokeWidth="1.4"
                />
                <circle cx="-3.4" cy="-4.2" r="1.7" fill="#ffffff" opacity="0.7" />
              </g>
            </g>
          </g>
        </svg>
      </div>

      <span className="character-name">{name}</span>
    </div>
  );
}

export default function VirtualHug({ onNext }) {
  const [hug, setHug] = useState(false);

  const startHug = () => {
    if (hug) return;

    setHug(true);
  };

  return (
    <div className="center-screen hug-screen">
      <p className="eyebrow">A HUG ACROSS THE DISTANCE</p>

      <h1>Agar me abhi Apke paas moujood hoti...</h1>

      <p className="section-subtitle">
        Me sb bhool kr apko gale lgana chahti hun.
      </p>

      <div className={`hug-stage ${hug ? "hug-active" : ""}`}>
        <HugCharacter side="left" name="AP" />
        <HugCharacter side="right" name="HUM" />

        {hug && (
          <div className="hug-hearts" aria-hidden="true">
            {Array.from({ length: 16 }, (_, index) => (
              <span
                key={index}
                style={{
                  "--heart-x": `${((index * 37) % 180) - 90}px`,
                  "--heart-delay": `${(index % 6) * 0.2}s`
                }}
              >
                ♥
              </span>
            ))}
          </div>
        )}
      </div>

      {!hug ? (
        <button type="button" onClick={startHug}>
          Give me a big hug 🤗
        </button>
      ) : (
        <motion.div
          className="hug-message"
          role="status"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <h2>Come here, you! ❤️</h2>

          <p>Sending you the warmest, tightest hug ever.</p>

          <button type="button" onClick={onNext}>
            Let's make a birthday wish
          </button>
        </motion.div>
      )}
    </div>
  );
}
