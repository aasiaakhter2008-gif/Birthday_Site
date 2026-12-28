import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Howl } from "howler";

import StarField, { StarFieldProvider } from "./components/StarField";
import Countdown from "./components/Countdown";
import PasswordGate from "./components/PasswordGate";
import MagicalOpening from "./components/MagicalOpening";
import Memories from "./components/Memories";
import Reasons from "./components/Reasons";
import VirtualHug from "./components/VirtualHug";
import BirthdayCake from "./components/BirthdayCake";
import BirthdayLetter from "./components/BirthdayLetter";
import GrandFinale from "./components/GrandFinale";

import { CONFIG } from "./config";
import "./style.css";

// Evaluated once when the page loads; avoids impure calls during render.
const INITIAL_UNLOCKED = Date.now() >= new Date(CONFIG.birthday).getTime();

// The five main scenes shown after the opening, in order.
const SCENES = [Memories, Reasons, VirtualHug, BirthdayCake, BirthdayLetter];

export default function App() {
  const [unlocked, setUnlocked] = useState(INITIAL_UNLOCKED);
  const [verified, setVerified] = useState(false);
  const [openingComplete, setOpeningComplete] = useState(false);
  const [scene, setScene] = useState(0);
  const [musicOn, setMusicOn] = useState(false);

  const sound = useRef(null);

  useEffect(() => {
    sound.current = new Howl({
      src: [CONFIG.music],
      loop: true,
      volume: 0.35,
      html5: true
    });

    return () => sound.current?.unload();
  }, []);

  const unlock = useCallback(() => setUnlocked(true), []);

  // The password button click is a user gesture, so the music can start right away.
  const handleVerified = useCallback(() => {
    setVerified(true);

    if (sound.current && !sound.current.playing()) {
      sound.current.play();
      setMusicOn(true);
    }
  }, []);

  const toggleMusic = () => {
    const player = sound.current;

    if (!player) return;

    if (musicOn) {
      player.pause();
      setMusicOn(false);
    } else {
      player.play();
      setMusicOn(true);
    }
  };

  const next = useCallback(() => {
    setScene((previous) => previous + 1);
  }, []);

  const finishOpening = useCallback(() => {
    setOpeningComplete(true);
    setScene(0);
  }, []);

  const replay = useCallback(() => {
    setScene(0);
    setOpeningComplete(false);
  }, []);

  const ActiveScene = SCENES[scene] ?? null;

  return (
    <MotionConfig reducedMotion="user">
      <StarFieldProvider>
        <main className="universe">
          <StarField />

          {unlocked && verified && (
            <button
              type="button"
              className="music-button"
              onClick={toggleMusic}
              aria-pressed={musicOn}
              aria-label={musicOn ? "Turn music off" : "Turn music on"}
            >
              {musicOn ? "♫ Music on" : "♫ Music off"}
            </button>
          )}

          {!unlocked ? (
            <Countdown onUnlock={unlock} />
          ) : !verified ? (
            <PasswordGate onSuccess={handleVerified} />
          ) : !openingComplete ? (
            <MagicalOpening onComplete={finishOpening} />
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={scene}
                className="scene"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.8 }}
              >
                {ActiveScene ? (
                  <ActiveScene onNext={next} />
                ) : (
                  <GrandFinale onReplay={replay} />
                )}
              </motion.div>
            </AnimatePresence>
          )}
        </main>
      </StarFieldProvider>
    </MotionConfig>
  );
}
