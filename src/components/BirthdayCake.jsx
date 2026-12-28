import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { CONFIG } from "../config";
import { fillTemplate } from "../utils/text";

const WISH_DELAY_MS = 1500;
// Time-domain loudness threshold on the microphone waveform.
const BLOW_VOLUME_THRESHOLD = 17;
const BLOW_FRAMES_NEEDED = 7;

export default function BirthdayCake({ onNext }) {
  const [blown, setBlown] = useState(false);
  const [listening, setListening] = useState(false);
  const [error, setError] = useState("");
  const [wish, setWish] = useState(false);

  const streamRef = useRef(null);
  const audioContextRef = useRef(null);
  const animationRef = useRef(null);
  const wishTimerRef = useRef(null);
  const blownRef = useRef(false);
  const startingRef = useRef(false);

  const stopMicrophone = () => {
    cancelAnimationFrame(animationRef.current);
    animationRef.current = null;

    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;

    const audioContext = audioContextRef.current;
    audioContextRef.current = null;

    if (audioContext && audioContext.state !== "closed") {
      audioContext.close().catch(() => {});
    }

    startingRef.current = false;
    setListening(false);
  };

  const blowOut = () => {
    if (blownRef.current) return;

    blownRef.current = true;
    setBlown(true);
    setError("");
    stopMicrophone();

    wishTimerRef.current = setTimeout(() => {
      setWish(true);
    }, WISH_DELAY_MS);
  };

  const startMicrophone = async () => {
    if (startingRef.current || listening || blownRef.current) return;

    if (!navigator.mediaDevices?.getUserMedia) {
      setError("Microphone isn't available here. Use \"Blow manually\" below.");
      return;
    }

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) {
      setError("Your browser can't listen for a blow. Use \"Blow manually\" below.");
      return;
    }

    startingRef.current = true;
    setError("");

    let audioContext = null;

    try {
      // Create/resume the context first, while we still have the click gesture.
      audioContext = new AudioContextClass();
      audioContextRef.current = audioContext;
      await audioContext.resume().catch(() => {});

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      // The candles may have been blown manually while the prompt was open.
      if (blownRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      streamRef.current = stream;

      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 512;

      const source = audioContext.createMediaStreamSource(stream);
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      let loudFrames = 0;

      startingRef.current = false;

      if (audioContext.state === "closed") {
        stopMicrophone();
        return;
      }

      setListening(true);

      const detectBlow = () => {
        if (blownRef.current) return;

        analyser.getByteTimeDomainData(data);

        let sum = 0;

        for (const value of data) {
          sum += (value - 128) ** 2;
        }

        const volume = Math.sqrt(sum / data.length);

        if (volume > BLOW_VOLUME_THRESHOLD) {
          loudFrames += 1;
        } else {
          loudFrames = Math.max(0, loudFrames - 1);
        }

        if (loudFrames >= BLOW_FRAMES_NEEDED) {
          blowOut();
          return;
        }

        animationRef.current = requestAnimationFrame(detectBlow);
      };

      detectBlow();
    } catch {
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;

      if (audioContext && audioContext.state !== "closed") {
        audioContext.close().catch(() => {});
      }

      audioContextRef.current = null;
      startingRef.current = false;
      setListening(false);

      if (!blownRef.current) {
        setError("I couldn't use the microphone. Allow access and try again, or blow the candles manually.");
      }
    }
  };

  useEffect(() => {
    return () => {
      cancelAnimationFrame(animationRef.current);

      streamRef.current?.getTracks().forEach((track) => track.stop());

      const audioContext = audioContextRef.current;

      if (audioContext && audioContext.state !== "closed") {
        audioContext.close().catch(() => {});
      }

      clearTimeout(wishTimerRef.current);
    };
  }, []);

  const birthdayLine = fillTemplate("Happy {ageOrdinal} Birthday! ❤️", CONFIG.age);

  return (
    <div className={`cake-experience${blown && !wish ? " is-smoking" : ""}`}>
      <p className="eyebrow">A WISH JUST FOR YOU</p>

      <h1>Make a wish, birthday girl.</h1>

      <p className="cake-subtitle">
        Ankhen band kren or apni beautiful wish mange.
      </p>

      <div className="realistic-cake" aria-hidden="true">
        <div className="candle-row">
          {[1, 2, 3, 4, 5].map((n) => (
            <div className="cake-candle" key={n}>
              {!blown && <div className="candle-flame" />}

              {blown && (
                <div className="candle-smoke">
                  <i />
                  <i />
                  <i />
                </div>
              )}

              <div className="candle-wick" />
              <div className="candle-stick" />
            </div>
          ))}
        </div>

        <div className="cake-layer cake-top-layer">
          <div className="cake-icing">
            <i /><i /><i /><i /><i />
          </div>
        </div>

        <div className="cake-layer cake-middle-layer">
          <div className="cake-decoration">
            ♥ ♥ ♥ ♥ ♥
          </div>
        </div>

        <div className="cake-layer cake-bottom-layer">
          <div className="cake-decoration">
            ✧ ✧ ✧ ✧ ✧
          </div>
        </div>

        <div className="cake-plate" />
      </div>

      {!blown ? (
        <>
          <div className="cake-instruction">
            ✦ Close your eyes. Think of your wish. ✦
          </div>

          <div className="cake-actions">
            <button
              type="button"
              onClick={startMicrophone}
              disabled={listening}
            >
              {listening
                ? "Listening... blow gently! 🎙"
                : "🎙 Blow the candles"}
            </button>

            {listening && (
              <button
                type="button"
                className="text-button"
                onClick={stopMicrophone}
              >
                Stop listening
              </button>
            )}

            <button
              type="button"
              className="text-button"
              onClick={blowOut}
            >
              Blow manually
            </button>
          </div>

          {error && (
            <p className="error cake-error" role="alert">
              {error}
            </p>
          )}
        </>
      ) : (
        wish && (
          <motion.div
            className="wish-reveal"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="eyebrow">
              YOUR WISH IS WITH THE UNIVERSE
            </p>

            <h1>May all your wishes come true. ✨</h1>

            <p>
              May your life always be filled with happiness,
              laughter, love and beautiful surprises.
            </p>

            <h2>{birthdayLine}</h2>

            <button type="button" onClick={onNext}>
              There's one more thing for you
            </button>
          </motion.div>
        )
      )}
    </div>
  );
}
