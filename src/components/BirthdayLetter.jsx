import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CONFIG } from "../config";
import { fillTemplate } from "../utils/text";

const PARAGRAPH_STAGGER = 0.28;
const PARAGRAPH_DURATION = 0.5;

export default function BirthdayLetter({ onNext }) {
  const [opened, setOpened] = useState(false);
  const [finished, setFinished] = useState(false);
  const reduceMotion = useReducedMotion();

  const paragraphs = useMemo(
    () =>
      fillTemplate(CONFIG.letter, CONFIG.age)
        .split(/\n\s*\n/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean),
    []
  );

  // Show the signature and continue button once every paragraph has faded in.
  useEffect(() => {
    if (!opened) return undefined;

    const revealTime = reduceMotion
      ? 0
      : 200 + (paragraphs.length - 1) * PARAGRAPH_STAGGER * 1000 + PARAGRAPH_DURATION * 1000 + 250;

    const timer = setTimeout(() => setFinished(true), revealTime);

    return () => clearTimeout(timer);
  }, [opened, paragraphs.length, reduceMotion]);

  const openLetter = () => setOpened(true);

  const handleEnvelopeKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openLetter();
    }
  };

  return (
    <div className="letter-screen">
      {!opened ? (
        <motion.div
          className="sealed-envelope"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.7 }}
        >
          <p className="eyebrow">SOMETHING FROM MY HEART</p>

          <h1>A little letter for you.</h1>

          <p>Written with all my love.</p>

          <div
            className="envelope"
            role="button"
            tabIndex={0}
            aria-label="Open your letter"
            onClick={openLetter}
            onKeyDown={handleEnvelopeKeyDown}
          >
            <div className="envelope-paper" />
            <div className="envelope-flap" />

            <div className="wax-seal" aria-hidden="true">
              ♥
            </div>

            <span className="envelope-label">
              TO MY FAVORITE PERSON
            </span>
          </div>

          <p className="envelope-hint">
            Tap the heart to open your letter ✨
          </p>
        </motion.div>
      ) : (
        <motion.div
          className="letter-paper"
          initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.92, y: reduceMotion ? 0 : 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.8, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <div className="letter-decoration" aria-hidden="true">✧</div>

          <motion.div
            className="letter-body"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: reduceMotion ? 0 : PARAGRAPH_STAGGER,
                  delayChildren: reduceMotion ? 0 : 0.2
                }
              }
            }}
          >
            {paragraphs.map((paragraph, index) => (
              <motion.p
                key={index}
                className={index === 0 ? "letter-heading" : "letter-paragraph"}
                variants={{
                  hidden: { opacity: 0, y: reduceMotion ? 0 : 14 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: reduceMotion ? 0 : PARAGRAPH_DURATION, ease: "easeOut" }
                  }
                }}
              >
                {paragraph}
              </motion.p>
            ))}
          </motion.div>

          {finished && (
            <motion.p
              className="letter-signature"
              initial={{ opacity: 0, x: reduceMotion ? 0 : 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.6 }}
            >
              Forever your person. ❤️
            </motion.p>
          )}

          {finished && (
            <motion.button
              type="button"
              onClick={onNext}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.5 }}
            >
              One last surprise
            </motion.button>
          )}
        </motion.div>
      )}
    </div>
  );
}
