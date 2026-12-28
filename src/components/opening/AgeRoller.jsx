import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CONFIG } from "../../config";

const TICK_MS = 120;

export default function AgeRoller({ onComplete }) {
  const target = CONFIG.age;
  const [number, setNumber] = useState(0);
  const [finished, setFinished] = useState(false);
  const reduceMotion = useReducedMotion();

  const displayNumber = reduceMotion ? target : number;
  const isFinished = finished || Boolean(reduceMotion);

  useEffect(() => {
    if (reduceMotion || target <= 0) return undefined;

    let current = 0;

    const interval = setInterval(() => {
      current += 1;
      setNumber(current);

      if (current >= target) {
        clearInterval(interval);
        setFinished(true);
      }
    }, TICK_MS);

    return () => clearInterval(interval);
  }, [reduceMotion, target]);

  return (
    <section className="magic-screen">
      <p className="magic-label">
        AIK BOHT KHAS NUMBER
      </p>

      <div className="age-glow" aria-label={`${target} years`}>
        <AnimatePresence mode="wait">
          <motion.span
            key={displayNumber}
            aria-hidden="true"
            initial={{
              y: reduceMotion ? 0 : -30,
              opacity: 0,
              filter: reduceMotion ? "blur(0px)" : "blur(8px)"
            }}
            animate={{
              y: 0,
              opacity: 1,
              filter: "blur(0px)"
            }}
            exit={{
              y: reduceMotion ? 0 : 25,
              opacity: 0
            }}
            transition={{ duration: reduceMotion ? 0 : 0.12 }}
          >
            {String(displayNumber).padStart(2, "0")}
          </motion.span>
        </AnimatePresence>
      </div>

      <h1>beautiful years.</h1>

      <p>You collected this Beautiful years.</p>

      {isFinished && (
        <button type="button" onClick={onComplete}>
          Plant a little magic ✿
        </button>
      )}
    </section>
  );
}
