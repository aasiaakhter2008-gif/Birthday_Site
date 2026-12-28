import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CONFIG } from "../config";

// How long the stack keeps its shifted pose after a card switch starts.
const SWITCH_POSE_MS = 560;

function ReasonCard({
  reason,
  index,
  total,
  direction,
  variants
}) {
  const [flipped, setFlipped] = useState(false);

  const toggleFlip = () => setFlipped((value) => !value);

  return (
    <motion.div
      className={`love-flashcard ${flipped ? "is-flipped" : ""}`}
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={`Reason ${index + 1} of ${total}: ${reason.title}. ${
        flipped ? "Showing the reason." : "Activate to reveal the reason."
      }`}
      custom={direction}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
      whileTap={{ scale: 0.97 }}
      onClick={toggleFlip}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggleFlip();
        }
      }}
    >
      <div className="flashcard-inner">
        <div className="flashcard-face flashcard-front">
          <span className="card-number">
            {String(index + 1).padStart(2, "0")}
            <span> / {String(total).padStart(2, "0")}</span>
          </span>

          <div className="card-star" aria-hidden="true">✧</div>

          <h2>{reason.title}</h2>

          <div className="card-divider" aria-hidden="true" />

          <p>Something special about you.</p>

          <span className="flip-instruction">
            TAP TO REVEAL ♥
          </span>
        </div>

        <div className="flashcard-face flashcard-back">
          <span className="back-heart" aria-hidden="true">♥</span>

          <p>{reason.reason}</p>

          <span className="back-note">
            AND THAT'S WHY YOU'RE SPECIAL.
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Reasons({ onNext }) {
  const reasons = CONFIG.reasons;
  const reduceMotion = useReducedMotion();
  const [activeCard, setActiveCard] = useState(0);
  const [direction, setDirection] = useState(1);
  const [switching, setSwitching] = useState(0);
  const switchTimer = useRef(null);

  useEffect(() => () => clearTimeout(switchTimer.current), []);

  // Cards slide out in the travel direction and the next one slides in behind.
  const distance = reduceMotion ? 0 : 86;
  const tilt = reduceMotion ? 0 : 5;
  const variants = {
    enter: (step) => ({
      x: step >= 0 ? distance : -distance,
      y: reduceMotion ? 0 : 10,
      rotate: step >= 0 ? tilt : -tilt,
      scale: reduceMotion ? 1 : 0.9,
      opacity: 0
    }),
    center: {
      x: 0,
      y: 0,
      rotate: 0,
      scale: 1,
      opacity: 1,
      transition: {
        duration: reduceMotion ? 0 : 0.4,
        ease: [0.2, 0.8, 0.2, 1]
      }
    },
    exit: (step) => ({
      x: step >= 0 ? -distance : distance,
      y: reduceMotion ? 0 : -8,
      rotate: step >= 0 ? -tilt : tilt,
      scale: reduceMotion ? 1 : 0.9,
      transition: {
        duration: reduceMotion ? 0 : 0.22,
        ease: "easeIn"
      }
    })
  };

  const changeCard = (step) => {
    if (!reasons.length) return;

    clearTimeout(switchTimer.current);
    setDirection(step);
    setActiveCard((previous) => (previous + step + reasons.length) % reasons.length);
    setSwitching(step);
    switchTimer.current = setTimeout(() => setSwitching(0), SWITCH_POSE_MS);
  };

  const current = reasons[activeCard];

  if (!current) return null;

  return (
    <div className="section-screen reasons-screen">
      <p className="eyebrow">A LITTLE CONFESSION</p>

      <h1>Things I love about you.</h1>

      <p className="section-subtitle">
        There are a million reasons. Here are a few.
      </p>

      <div className="flashcard-area">
        <div
          className={`card-stack ${
            switching > 0 ? "switch-next" : switching < 0 ? "switch-prev" : ""
          }`}
        >
          {reasons.length > 2 && (
            <div className="stack-card stack-card-three" aria-hidden="true" />
          )}

          {reasons.length > 1 && (
            <div className="stack-card stack-card-two" aria-hidden="true" />
          )}

          <AnimatePresence mode="wait" custom={direction}>
            <ReasonCard
              key={activeCard}
              reason={current}
              index={activeCard}
              total={reasons.length}
              direction={direction}
              variants={variants}
            />
          </AnimatePresence>
        </div>
      </div>

      <div className="card-nav-area">
        <div className="card-controls">
          <button
            type="button"
            className="card-nav"
            onClick={() => changeCard(-1)}
            aria-label="Previous card"
          >
            ←
          </button>

          <span className="card-counter" aria-live="polite">
            <motion.span
              key={activeCard}
              className="card-counter-value"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.25 }}
            >
              {activeCard + 1} of {reasons.length}
            </motion.span>
          </span>

          <button
            type="button"
            className="card-nav"
            onClick={() => changeCard(1)}
            aria-label="Next card"
          >
            →
          </button>
        </div>

        <div className="card-dots" aria-hidden="true">
          {reasons.map((_, index) => (
            <span
              key={index}
              className={`card-dot ${index === activeCard ? "is-active" : ""}`}
            />
          ))}
        </div>
      </div>

      <p className="flashcard-note">
        Every card is a little reminder of how amazing you are.
      </p>

      <button type="button" onClick={onNext}>
        Now, come here for a hug
      </button>
    </div>
  );
}
