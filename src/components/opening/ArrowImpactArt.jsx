import {
  AMBIENT_STARS,
  ARROW,
  BURST_DUST,
  BURST_HEARTS,
  BURST_SPARKLES,
  BURST_STREAKS,
  HEART_PATH,
  IMPACT_CENTER,
  IMPACT_VIEW,
  RAYS,
  SMALL_HEART_PATH,
  SPARKLE_PATH,
  STREAK_PATH,
  TRAIL_SPARKS,
  WAVES
} from "./arrowScene";

function ImpactDefs() {
  return (
    <defs>
      <radialGradient id="impactHorizon" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#5f2d7a" stopOpacity="0.42" />
        <stop offset="52%" stopColor="#3b1b59" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#120a24" stopOpacity="0" />
      </radialGradient>

      <radialGradient id="impactHalo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ff9bdc" stopOpacity="0.34" />
        <stop offset="46%" stopColor="#b05fe0" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#6e3bd0" stopOpacity="0" />
      </radialGradient>

      <radialGradient id="impactHaloInner" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ffd6ef" stopOpacity="0.42" />
        <stop offset="55%" stopColor="#ff7fcf" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#ff7fcf" stopOpacity="0" />
      </radialGradient>

      <radialGradient id="impactHeartGrad" cx="34%" cy="24%" r="88%">
        <stop offset="0%" stopColor="#fff0f8" />
        <stop offset="13%" stopColor="#ffb7e0" />
        <stop offset="36%" stopColor="#f65cae" />
        <stop offset="68%" stopColor="#c4267c" />
        <stop offset="100%" stopColor="#730b47" />
      </radialGradient>

      <linearGradient id="impactHeartRim" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#fff1fa" stopOpacity="0.95" />
        <stop offset="45%" stopColor="#ffa6da" stopOpacity="0.75" />
        <stop offset="100%" stopColor="#a51c64" stopOpacity="0.55" />
      </linearGradient>

      <radialGradient id="impactHeartShade" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#4b052e" stopOpacity="0.52" />
        <stop offset="62%" stopColor="#560736" stopOpacity="0.26" />
        <stop offset="100%" stopColor="#560736" stopOpacity="0" />
      </radialGradient>

      <radialGradient id="impactHeartCore" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ffe0f3" stopOpacity="0.55" />
        <stop offset="48%" stopColor="#ff88ce" stopOpacity="0.3" />
        <stop offset="100%" stopColor="#ff88ce" stopOpacity="0" />
      </radialGradient>

      <radialGradient id="impactHeartGloss" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
        <stop offset="52%" stopColor="#ffffff" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
      </radialGradient>

      <radialGradient id="impactEntryGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
        <stop offset="35%" stopColor="#ffbfe8" stopOpacity="0.75" />
        <stop offset="100%" stopColor="#ff7fcf" stopOpacity="0" />
      </radialGradient>

      <radialGradient id="impactCoreFlash" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
        <stop offset="26%" stopColor="#ffe2f6" stopOpacity="0.92" />
        <stop offset="55%" stopColor="#ff8bd3" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#ff7fcf" stopOpacity="0" />
      </radialGradient>

      <linearGradient id="impactBurstPink" x1="0" y1="0" x2="0.35" y2="1">
        <stop offset="0%" stopColor="#fff1fa" />
        <stop offset="30%" stopColor="#ffa1d8" />
        <stop offset="74%" stopColor="#ef5aaf" />
        <stop offset="100%" stopColor="#b32276" />
      </linearGradient>

      <linearGradient id="impactBurstRose" x1="0" y1="0" x2="0.35" y2="1">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="42%" stopColor="#ffd6ef" />
        <stop offset="100%" stopColor="#ff8dcd" />
      </linearGradient>

      <linearGradient id="impactBurstGold" x1="0" y1="0" x2="0.35" y2="1">
        <stop offset="0%" stopColor="#fffceb" />
        <stop offset="32%" stopColor="#ffe38f" />
        <stop offset="78%" stopColor="#f4b14b" />
        <stop offset="100%" stopColor="#c97c20" />
      </linearGradient>

      <linearGradient id="arrowShaft" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fff2c2" />
        <stop offset="38%" stopColor="#f4bf67" />
        <stop offset="72%" stopColor="#d38f32" />
        <stop offset="100%" stopColor="#8c4b15" />
      </linearGradient>

      <linearGradient
        id="arrowFeather"
        gradientUnits="userSpaceOnUse"
        x1="-88"
        y1="0"
        x2="-35"
        y2="-22"
      >
        <stop offset="0%" stopColor="#a93a84" />
        <stop offset="42%" stopColor="#ee6fb9" />
        <stop offset="78%" stopColor="#ffb7df" />
        <stop offset="100%" stopColor="#fff0fa" />
      </linearGradient>

      <linearGradient id="arrowHead" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fffbe9" />
        <stop offset="35%" stopColor="#ffe09a" />
        <stop offset="70%" stopColor="#e9a441" />
        <stop offset="100%" stopColor="#9a561b" />
      </linearGradient>

      <linearGradient id="arrowNock" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ffeab5" />
        <stop offset="100%" stopColor="#b56e24" />
      </linearGradient>

      <linearGradient
        id="arrowTrailFade"
        gradientUnits="userSpaceOnUse"
        x1="-92"
        y1="0"
        x2="-352"
        y2="0"
      >
        <stop offset="0%" stopColor="#ffe6f6" stopOpacity="0.85" />
        <stop offset="18%" stopColor="#ffa3dc" stopOpacity="0.5" />
        <stop offset="42%" stopColor="#d96ed8" stopOpacity="0.18" />
        <stop offset="70%" stopColor="#9a63ff" stopOpacity="0" />
        <stop offset="100%" stopColor="#9a63ff" stopOpacity="0" />
      </linearGradient>

      <filter
        id="arrowGlowBlur"
        filterUnits="userSpaceOnUse"
        x="-140"
        y="-60"
        width="280"
        height="120"
        colorInterpolationFilters="sRGB"
      >
        <feGaussianBlur stdDeviation="7" />
      </filter>

      <clipPath id="impactHeartClip">
        <path d={HEART_PATH} />
      </clipPath>
    </defs>
  );
}

function ArrowFeather() {
  return (
    <g>
      <path
        d="M -88 -2.5 C -79 -12.5 -61 -21 -35 -22 C -42 -15 -47 -8.5 -48 -2.5 C -60 -2 -75 -2.2 -88 -2.5 Z"
        fill="url(#arrowFeather)"
        stroke="#ffe3f5"
        strokeOpacity="0.5"
        strokeWidth="0.7"
      />
      <path
        d="M -86 -4 C -70 -11 -54 -18 -38 -21"
        fill="none"
        stroke="#fff0fa"
        strokeOpacity="0.55"
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      <g fill="none" stroke="#fff3fb" strokeOpacity="0.42" strokeWidth="0.9" strokeLinecap="round">
        <path d="M -82 -5.5 C -73 -9 -64 -13 -52 -17" />
        <path d="M -78 -8.5 C -68 -12 -58 -16 -47 -20" />
        <path d="M -76 -4 C -68 -5.5 -60 -7.5 -52 -10.5" />
      </g>
      <path
        d="M -82 -3.8 C -68 -5.4 -56 -6.2 -48 -5.6"
        fill="none"
        stroke="#9b2f78"
        strokeOpacity="0.4"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
    </g>
  );
}

function ArrowArt() {
  return (
    <>
      <g className="arrow-trail">
        <path
          d="M -92 -5 C -150 -16 -235 -22 -352 -24 C -250 -4 -160 3 -92 4 Z"
          fill="url(#arrowTrailFade)"
        />
        <path
          d="M -94 -1.5 C -150 -3 -210 -6 -286 -8"
          fill="none"
          stroke="url(#arrowTrailFade)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M -94 2.5 C -140 5 -190 10 -248 15"
          fill="none"
          stroke="url(#arrowTrailFade)"
          strokeOpacity="0.7"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {TRAIL_SPARKS.map((spark, index) => (
          <g key={index} transform={`translate(${spark.x} ${spark.y})`}>
            <path
              d={SPARKLE_PATH}
              transform={`scale(${spark.scale})`}
              fill={index % 3 === 0 ? "#ffe1a8" : "#ffe4f5"}
            />
          </g>
        ))}
      </g>

      <g className="arrow-glow-wrap">
        <path
          d="M -80 0 L 78 0"
          fill="none"
          stroke="#ff9fdd"
          strokeWidth="16"
          strokeLinecap="round"
          filter="url(#arrowGlowBlur)"
        />
      </g>

      <g transform="scale(1 -1)">
        <ArrowFeather />
      </g>
      <ArrowFeather />

      {/* Shaft */}
      <rect x="-84" y="-2.4" width="132" height="4.8" rx="2.4" fill="url(#arrowShaft)" />
      <path
        d="M -82 1.4 L 46 1.4"
        fill="none"
        stroke="#7c3f10"
        strokeOpacity="0.4"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M -82 -1.4 L 46 -1.4"
        fill="none"
        stroke="#fff8dd"
        strokeOpacity="0.65"
        strokeWidth="0.9"
        strokeLinecap="round"
      />

      {/* Nock and bindings */}
      <path
        d="M -93 -4.2 C -98 -2.4 -98 2.4 -93 4.2 L -83.5 3.4 L -83.5 -3.4 Z"
        fill="url(#arrowNock)"
        stroke="#9f5c1d"
        strokeOpacity="0.35"
        strokeWidth="0.6"
      />
      <path
        d="M -92 -2.4 C -90.4 -1 -90.4 1 -92 2.4"
        fill="none"
        stroke="#fff7dd"
        strokeOpacity="0.65"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <g fill="#ffe4a6" stroke="#a7631c" strokeOpacity="0.35" strokeWidth="0.5">
        <rect x="-58" y="-3.7" width="3.4" height="7.4" rx="1.7" />
        <rect x="-52.6" y="-3.7" width="3.4" height="7.4" rx="1.7" />
        <rect x="38.4" y="-3.5" width="3.2" height="7" rx="1.6" />
        <rect x="43.2" y="-3.5" width="3.2" height="7" rx="1.6" />
      </g>

      {/* Arrowhead */}
      <path
        d="M 86 0 L 62 -11.2 C 55.5 -9.2 50 -5.5 44.5 -2.4 L 44.5 2.4 C 50 5.5 55.5 9.2 62 11.2 Z"
        fill="url(#arrowHead)"
      />
      <path
        d="M 86 0 L 44.5 0 L 62 -11.2 C 55.5 -9.2 50 -5.5 44.5 -2.4 Z"
        fill="#fffbe8"
        opacity="0.3"
      />
      <path
        d="M 85.5 0 L 48 0"
        fill="none"
        stroke="#fffdf2"
        strokeOpacity="0.7"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M 86 0 L 62 11.2 C 55.5 9.2 50 5.5 44.5 2.4"
        fill="none"
        stroke="#955216"
        strokeOpacity="0.45"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
    </>
  );
}

export default function ArrowImpactArt() {
  return (
    <svg
      className="impact-svg"
      viewBox={`0 0 ${IMPACT_VIEW.width} ${IMPACT_VIEW.height}`}
      role="presentation"
      focusable="false"
      aria-hidden="true"
    >
      <ImpactDefs />

      {/* Deep violet horizon glow */}
      <ellipse
        cx={IMPACT_CENTER.x}
        cy={IMPACT_CENTER.y + 92}
        rx="275"
        ry="128"
        fill="url(#impactHorizon)"
      />

      {/* Twinkling edge stars */}
      <g className="impact-ambient">
        {AMBIENT_STARS.map((star) => (
          <g key={star.index} transform={`translate(${star.x} ${star.y})`}>
            <g
              className="impact-twinkle"
              style={{
                "--twinkle-duration": `${star.duration}s`,
                "--twinkle-delay": `${star.delay}s`
              }}
            >
              {star.kind === "star" ? (
                <path
                  d={SPARKLE_PATH}
                  transform={`scale(${star.scale})`}
                  fill={star.fill}
                  opacity={star.opacity}
                />
              ) : (
                <circle r={star.r} fill={star.fill} opacity={star.opacity} />
              )}
            </g>
          </g>
        ))}
      </g>

      {/* Soft aura behind the heart */}
      <g className="impact-aura-pulse">
        <ellipse
          cx={IMPACT_CENTER.x}
          cy={IMPACT_CENTER.y}
          rx="236"
          ry="212"
          fill="url(#impactHalo)"
        />
        <ellipse
          cx={IMPACT_CENTER.x}
          cy={IMPACT_CENTER.y}
          rx="150"
          ry="132"
          fill="url(#impactHaloInner)"
        />
      </g>

      {/* Slow orbit rings around the heart */}
      <g className="impact-orbit impact-orbit-one">
        <g transform={`rotate(-18 ${IMPACT_CENTER.x} ${IMPACT_CENTER.y})`}>
          <ellipse
            cx={IMPACT_CENTER.x}
            cy={IMPACT_CENTER.y}
            rx="152"
            ry="134"
            fill="none"
            stroke="#ffc7ea"
            strokeOpacity="0.32"
            strokeWidth="1.3"
            strokeDasharray="3 10"
            strokeLinecap="round"
          />
          <circle cx={IMPACT_CENTER.x + 152} cy={IMPACT_CENTER.y} r="3" fill="#ffe2f4" opacity="0.85" />
          <circle cx={IMPACT_CENTER.x} cy={IMPACT_CENTER.y - 134} r="2.2" fill="#ffd28f" opacity="0.8" />
        </g>
      </g>

      <g className="impact-orbit impact-orbit-two">
        <g transform={`rotate(24 ${IMPACT_CENTER.x} ${IMPACT_CENTER.y})`}>
          <ellipse
            cx={IMPACT_CENTER.x}
            cy={IMPACT_CENTER.y}
            rx="186"
            ry="160"
            fill="none"
            stroke="#d9b6ff"
            strokeOpacity="0.22"
            strokeWidth="1.1"
            strokeDasharray="1 13"
            strokeLinecap="round"
          />
          <circle cx={IMPACT_CENTER.x - 186} cy={IMPACT_CENTER.y} r="2.6" fill="#ffd9f0" opacity="0.75" />
          <circle cx={IMPACT_CENTER.x + 124} cy={IMPACT_CENTER.y + 108} r="2" fill="#ffe2b0" opacity="0.7" />
        </g>
      </g>

      {/* Rays and the gathering ring draw from behind the heart */}
      <g transform={`translate(${IMPACT_CENTER.x} ${IMPACT_CENTER.y})`}>
        {RAYS.map((ray) => (
          <g key={ray.index} transform={`rotate(${ray.angle})`}>
            <path
              className="impact-ray"
              d={`M 94 0 L ${94 + ray.length} 0`}
              stroke={ray.color}
              strokeWidth={ray.width}
            />
          </g>
        ))}

        <circle
          className="impact-gather"
          r="118"
          fill="none"
          stroke="#ffd1ee"
          strokeOpacity="0.8"
          strokeWidth="1.5"
          strokeDasharray="2 9"
          strokeLinecap="round"
        />
      </g>

      {/* The heart target */}
      <g transform={`translate(${IMPACT_CENTER.x} ${IMPACT_CENTER.y})`}>
        <g className="heart-idle">
          <g className="heart-rig">
            <path d={HEART_PATH} fill="url(#impactHeartGrad)" />

            <g clipPath="url(#impactHeartClip)">
              <ellipse cx="30" cy="42" rx="78" ry="62" fill="url(#impactHeartShade)" />
              <ellipse cx="0" cy="8" rx="52" ry="46" fill="url(#impactHeartCore)" />
              <path d="M -0.5 -56 L -82 -4 L -10 66 Z" fill="#ffffff" opacity="0.065" />
              <path d="M 0.5 -56 L 82 -4 L 10 66 Z" fill="#43042a" opacity="0.12" />
              <ellipse
                cx="-40"
                cy="-45"
                rx="33"
                ry="22"
                fill="url(#impactHeartGloss)"
                transform="rotate(-28 -40 -45)"
                opacity="0.9"
              />
              <path
                d="M -69 -29 C -68 -52 -48 -69 -25 -74"
                fill="none"
                stroke="#ffffff"
                strokeOpacity="0.58"
                strokeWidth="5.2"
                strokeLinecap="round"
              />
              <circle cx="-61" cy="-9" r="4.2" fill="#ffffff" opacity="0.5" />
              <path
                d={HEART_PATH}
                fill="none"
                stroke="#ffffff"
                strokeOpacity="0.16"
                strokeWidth="7"
              />
              <path className="heart-flash" d={HEART_PATH} fill="#ffffff" />
            </g>

            <path d={HEART_PATH} fill="none" stroke="url(#impactHeartRim)" strokeWidth="2" />
          </g>
        </g>
      </g>

      {/* Glow where the arrow enters, plus shockwave rings */}
      <g transform={`translate(${IMPACT_CENTER.x} ${IMPACT_CENTER.y})`}>
        <g className="impact-arrow-entry">
          <circle r="30" fill="url(#impactEntryGlow)" />
          <circle
            r="15"
            fill="none"
            stroke="#fff2fb"
            strokeOpacity="0.85"
            strokeWidth="2.2"
          />
          <circle r="6" fill="#fff9fd" />
        </g>

        {WAVES.map((wave) => (
          <ellipse
            key={wave.id}
            className="impact-wave"
            cx="0"
            cy="0"
            rx={wave.rx}
            ry={wave.ry}
            fill="none"
            stroke={wave.stroke}
            strokeWidth={wave.width}
            strokeOpacity={wave.opacity}
            strokeDasharray={wave.dash || undefined}
            strokeLinecap="round"
          />
        ))}
      </g>

      {/* Arrow, drawn from the shaft centre with its tip at +86 */}
      <g transform={`translate(${ARROW.startX} ${IMPACT_CENTER.y})`}>
        <g className="arrow-bob">
          <g className="arrow-rig">
            <ArrowArt />
          </g>
        </g>
      </g>

      {/* Impact flash and the burst of hearts, sparkles and light */}
      <g transform={`translate(${IMPACT_CENTER.x} ${IMPACT_CENTER.y})`}>
        <circle className="impact-core-flash" r="64" fill="url(#impactCoreFlash)" />

        <g className="impact-starburst">
          <path d={SPARKLE_PATH} transform="scale(7.6)" fill="#fff7fc" />
        </g>

        <g className="impact-burst">
          {BURST_HEARTS.map((particle) => (
            <g key={`heart-${particle.index}`} className="impact-burst-item impact-burst-heart">
              <path
                d={SMALL_HEART_PATH}
                transform={`scale(${particle.scale})`}
                fill={particle.fill}
              />
            </g>
          ))}

          {BURST_SPARKLES.map((particle) => (
            <g key={`sparkle-${particle.index}`} className="impact-burst-item impact-burst-sparkle">
              <path
                d={SPARKLE_PATH}
                transform={`scale(${particle.scale})`}
                fill={particle.fill}
              />
            </g>
          ))}

          {BURST_STREAKS.map((particle) => (
            <g key={`streak-${particle.index}`} className="impact-burst-item impact-burst-streak">
              <path
                d={STREAK_PATH}
                transform={`scale(${particle.scale})`}
                fill={particle.fill}
              />
            </g>
          ))}

          {BURST_DUST.map((particle) => (
            <g key={`dust-${particle.index}`} className="impact-burst-item impact-burst-dust">
              <circle r={particle.r} fill={particle.fill} />
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}
