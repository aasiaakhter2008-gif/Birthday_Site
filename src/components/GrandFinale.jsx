import { motion, useReducedMotion } from "framer-motion";
import { CONFIG } from "../config";
import { numberToWord } from "../utils/text";

export default function GrandFinale({ onReplay }) {
  const reduceMotion = useReducedMotion();
  const ageWord = numberToWord(CONFIG.age);

  return (
    <div className="finale-screen">
      <div className="finale-stars" aria-hidden="true">
        {Array.from({ length: 35 }, (_, index) => (
          <span
            key={index}
            style={{
              "--x": `${(index * 37) % 100}%`,
              "--y": `${(index * 53) % 100}%`,
              "--delay": `${(index % 8) * 0.4}s`
            }}
          >
            ✦
          </span>
        ))}
      </div>

      <motion.div
        className="finale-content"
        initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reduceMotion ? 0 : 1.2 }}
      >
        <div className="finale-heart" aria-hidden="true">♥</div>

        <p className="eyebrow">
          A WISH FROM MY HEART
        </p>

        <h1>Happy Birthday, My Person.</h1>

        <p className="finale-message">
          {ageWord} looks beautiful on you.
          Never stop shining, never stop dreaming,
          and never forget how special you are.
        </p>

        <h2>Here's to forever and always. ✨</h2>

        <div className="finale-divider" aria-hidden="true">
          ───── ♥ ─────
        </div>

        <p className="finale-small">
          Thank you for being a part of my universe.
        </p>

        <button type="button" onClick={onReplay}>
          Relive the magic ↻
        </button>
      </motion.div>
    </div>
  );
}
