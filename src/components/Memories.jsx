import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CONFIG } from "../config";

// Resting offsets for the scattered scrapbook look.
const LAYOUT = [
  { y: 0, rotate: -5 },
  { y: 14, rotate: 5 },
  { y: -12, rotate: -4 },
  { y: 14, rotate: 6 },
  { y: -10, rotate: 4 },
  { y: 12, rotate: -6 },
  { y: -12, rotate: 5 },
  { y: 12, rotate: -4 }
];

export default function Memories({ onNext }) {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelected(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selected]);

  const openMemory = (item) => setSelected(item);

  const handleKeyOpen = (event, item) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openMemory(item);
    }
  };

  return (
    <div className="section-screen scrapbook-screen">
      <p className="eyebrow">MERI CHOTI SI DUNYA</p>

      <h1>Little moments, endless memories.</h1>

      <p className="section-subtitle">
        Every picture holds a little piece of happiness.
      </p>

      <div className="scrapbook">
        {CONFIG.memories.map((item, index) => {
          const layout = LAYOUT[index % LAYOUT.length];

          return (
            <motion.div
              className={`memory-polaroid memory-${index + 1}`}
              key={index}
              role="button"
              tabIndex={0}
              aria-label={`Open memory: ${item.caption}`}
              initial={{
                opacity: 0,
                y: 100,
                rotate: index % 2 === 0 ? -15 : 15,
                scale: 0.7
              }}
              whileInView={{
                opacity: 1,
                y: layout.y,
                rotate: layout.rotate,
                scale: 1
              }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{
                scale: 1.08,
                rotate: 0,
                y: layout.y - 14,
                zIndex: 10
              }}
              whileFocus={{
                scale: 1.08,
                rotate: 0,
                y: layout.y - 14,
                zIndex: 10
              }}
              transition={{
                type: "spring",
                stiffness: 90,
                damping: 16,
                delay: (index % 4) * 0.1 + Math.floor(index / 4) * 0.08
              }}
              onClick={() => openMemory(item)}
              onKeyDown={(event) => handleKeyOpen(event, item)}
            >
              <div className="memory-photo">
                <img src={item.image} alt={item.caption} />

                <span className="photo-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="memory-caption">
                {item.caption}
              </div>

              <span className="memory-heart" aria-hidden="true">♥</span>
            </motion.div>
          );
        })}
      </div>

      <p className="scrapbook-note">
        Agr me Ap k sath guzare hr lamhe ko mehfoz kr sakti to, why not I would. ♡
      </p>

      <button type="button" onClick={onNext}>
        Baten jo Apke bare me pasand h hame
      </button>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="memory-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="memory-modal-content"
              role="dialog"
              aria-modal="true"
              aria-label={selected.caption}
              initial={{ scale: 0.7, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.7 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close"
                aria-label="Close memory"
                onClick={() => setSelected(null)}
              >
                ×
              </button>

              <img src={selected.image} alt={selected.caption} />

              <h2>{selected.caption}</h2>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
