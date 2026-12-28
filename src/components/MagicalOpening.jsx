import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import HeartStars from "./opening/HeartStars";
import AgeRoller from "./opening/AgeRoller";
import BloomingFlower from "./opening/BloomingFlower";
import ArrowImpact from "./opening/ArrowImpact";
import HeartTreeReveal from "./opening/HeartTreeReveal";

// Plays the five opening scenes in order, then hands control up with onComplete.
export default function MagicalOpening({ onComplete }) {
  const [step, setStep] = useState(0);

  const next = useCallback(() => {
    setStep((previous) => previous + 1);
  }, []);

  const scenes = [
    <HeartStars key="stars" onComplete={next} />,
    <AgeRoller key="age" onComplete={next} />,
    <BloomingFlower key="flower" onComplete={next} />,
    <ArrowImpact key="arrow" onComplete={next} />,
    <HeartTreeReveal key="tree" onComplete={onComplete} />
  ];

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={step}
        className="opening-wrapper"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6 }}
      >
        {scenes[step]}
      </motion.div>
    </AnimatePresence>
  );
}
