import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { gsap } from "gsap";

import ArrowImpactArt from "./ArrowImpactArt";
import {
  ARROW,
  BURST_DUST,
  BURST_HEARTS,
  BURST_SPARKLES,
  BURST_STREAKS,
  IMPACT_TIMING,
  RAYS,
  WAVES
} from "./arrowScene";

export default function ArrowImpact({ onComplete }) {
  const stageRef = useRef(null);
  const startedRef = useRef(false);
  const flightRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [hit, setHit] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => () => flightRef.current?.kill(), []);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(stage);

      // Arrow rotates around its tip so it stays buried in the heart while it quivers.
      gsap.set(q(".arrow-rig"), {
        svgOrigin: `${ARROW.tipX} 0`,
        x: 0,
        y: 0,
        rotation: 0,
        scaleX: 1,
        scaleY: 1
      });
      gsap.set(q(".heart-rig"), {
        svgOrigin: "0 0",
        x: 0,
        y: 0,
        rotation: 0,
        scaleX: 1,
        scaleY: 1
      });
      gsap.set(q(".arrow-glow-wrap"), { opacity: 0.78 });
      gsap.set(q(".arrow-trail"), { opacity: 0 });
      gsap.set(q(".heart-flash"), { opacity: 0 });
      gsap.set(q(".impact-flash"), { opacity: 0 });
      gsap.set(q(".impact-gather"), { opacity: 0, scale: 1.08, svgOrigin: "0 0" });
      gsap.set(q(".impact-core-flash"), { opacity: 0, scale: 0.2, svgOrigin: "0 0" });
      gsap.set(q(".impact-starburst"), {
        opacity: 0,
        scale: 0.2,
        rotation: -25,
        svgOrigin: "0 0"
      });
      gsap.set(q(".impact-wave"), { opacity: 0, scale: 0.2, svgOrigin: "0 0" });
      gsap.set(q(".impact-burst-item"), {
        svgOrigin: "0 0",
        x: 0,
        y: 0,
        scale: 0,
        opacity: 0
      });

      // Each ray is drawn on with a dash offset measured against its real length.
      q(".impact-ray").forEach((ray) => {
        const length = ray.getTotalLength();

        gsap.set(ray, { strokeDasharray: length, strokeDashoffset: length, opacity: 0 });
      });

      // Give each burst particle its own starting angle.
      const hearts = q(".impact-burst-heart");
      BURST_HEARTS.forEach((particle, index) => {
        if (hearts[index]) gsap.set(hearts[index], { rotation: particle.startRotation });
      });

      const sparkles = q(".impact-burst-sparkle");
      BURST_SPARKLES.forEach((particle, index) => {
        if (sparkles[index]) gsap.set(sparkles[index], { rotation: particle.startRotation });
      });

      const streaks = q(".impact-burst-streak");
      BURST_STREAKS.forEach((particle, index) => {
        if (streaks[index]) gsap.set(streaks[index], { rotation: particle.startRotation });
      });
    }, stage);

    return () => ctx.revert();
  }, []);

  const shoot = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    setStarted(true);

    if (reduceMotion) {
      setHit(true);
      onComplete();
      return;
    }

    const stage = stageRef.current;
    if (!stage) return;

    const q = gsap.utils.selector(stage);
    const arrow = q(".arrow-rig")[0];
    const arrowGlow = q(".arrow-glow-wrap")[0];
    const arrowTrail = q(".arrow-trail")[0];
    const heart = q(".heart-rig")[0];
    const heartFlash = q(".heart-flash")[0];
    const flash = q(".impact-flash")[0];
    const gather = q(".impact-gather")[0];
    const rays = q(".impact-ray");
    const waves = q(".impact-wave");
    const coreFlash = q(".impact-core-flash")[0];
    const starburst = q(".impact-starburst")[0];
    const hearts = q(".impact-burst-heart");
    const sparkles = q(".impact-burst-sparkle");
    const streaks = q(".impact-burst-streak");
    const dust = q(".impact-burst-dust");

    if (!arrow || !heart) return;

    const { draw, flight, beat, total } = IMPACT_TIMING;
    const timeline = gsap.timeline({
      defaults: { ease: "power2.out" },
      onComplete
    });

    flightRef.current = timeline;

    // 1. Draw back: the arrow slides away from the heart while a ring of light gathers.
    timeline
      .to(arrow, { x: ARROW.pullback, duration: draw, ease: "power2.out" }, 0)
      .to(arrowGlow, { opacity: 1, duration: draw, ease: "power1.out" }, 0)
      .to(gather, { opacity: 0.9, scale: 0.93, duration: draw, ease: "power2.in" }, 0)
      .to(gather, { opacity: 0, duration: 0.1, ease: "power1.out" }, draw);

    // 2. Release: the arrow stretches, streaks forward and leaves a trail of sparks.
    timeline
      .to(arrow, { x: ARROW.impactX, duration: flight, ease: "power3.in" }, draw)
      .to(arrow, { scaleX: 1.06, scaleY: 0.95, duration: 0.1, ease: "power1.out" }, draw)
      .to(arrow, { scaleX: 1, scaleY: 1, duration: 0.2, ease: "power1.out" }, draw + 0.1)
      .to(arrowTrail, { opacity: 1, duration: 0.16, ease: "power1.out" }, draw + 0.05)
      .to(arrowTrail, { opacity: 0, duration: 0.2, ease: "power1.out" }, beat)
      .call(() => setHit(true), [], beat);

    // 3. Impact: screen flash, camera shake, heart jolt and a quivering arrow.
    timeline
      .to(flash, { opacity: 1, duration: 0.045, ease: "power2.in" }, beat)
      .to(flash, { opacity: 0, duration: 0.62, ease: "power2.out" }, beat + 0.05)
      .to(
        stage,
        {
          keyframes: [
            { x: -9, y: 5, duration: 0.055, ease: "power1.out" },
            { x: 7, y: -4, duration: 0.06, ease: "power1.inOut" },
            { x: -5, y: 3, duration: 0.06, ease: "power1.inOut" },
            { x: 3.5, y: -2, duration: 0.06, ease: "power1.inOut" },
            { x: -1.5, y: 1, duration: 0.06, ease: "power1.inOut" },
            { x: 0, y: 0, duration: 0.08, ease: "power1.out" }
          ]
        },
        beat
      )
      .to(
        heart,
        { scaleX: 1.15, scaleY: 0.84, rotation: -2.2, duration: 0.07, ease: "power2.out" },
        beat
      )
      .to(
        heart,
        { scaleX: 0.95, scaleY: 1.07, rotation: 1.2, duration: 0.12, ease: "power1.inOut" },
        beat + 0.07
      )
      .to(
        heart,
        { scaleX: 1, scaleY: 1, rotation: 0, duration: 0.72, ease: "elastic.out(1, 0.36)" },
        beat + 0.19
      )
      .to(heartFlash, { opacity: 0.9, duration: 0.045, ease: "power2.in" }, beat)
      .to(heartFlash, { opacity: 0, duration: 0.42, ease: "power2.out" }, beat + 0.05)
      .to(arrow, { x: ARROW.impactX + ARROW.sink, duration: 0.075, ease: "power2.out" }, beat)
      .to(arrow, { rotation: -4.5, duration: 0.065, ease: "power2.out" }, beat)
      .to(arrow, { rotation: 0, duration: 1, ease: "elastic.out(1, 0.24)" }, beat + 0.065);

    // 4. Burst of light: rays, shockwaves, core flash and starburst.
    rays.forEach((ray, index) => {
      const at = beat + index * 0.007;

      timeline
        .to(
          ray,
          { opacity: RAYS[index].opacity, strokeDashoffset: 0, duration: 0.24, ease: "power2.out" },
          at
        )
        .to(ray, { opacity: 0, duration: 0.34, ease: "power1.in" }, at + 0.24);
    });

    waves.forEach((wave, index) => {
      const waveData = WAVES[index];
      const at = beat + waveData.delay;

      timeline
        .to(wave, { opacity: waveData.opacity, duration: 0.06, ease: "power1.out" }, at)
        .to(wave, { scale: waveData.endScale, duration: waveData.duration, ease: "power2.out" }, at)
        .to(
          wave,
          {
            opacity: 0,
            duration: waveData.duration * 0.68,
            ease: "power2.in"
          },
          at + waveData.duration * 0.32
        );
    });

    timeline
      .to(coreFlash, { opacity: 0.95, duration: 0.05, ease: "power1.out" }, beat)
      .to(coreFlash, { scale: 1.55, duration: 0.46, ease: "power2.out" }, beat)
      .to(coreFlash, { opacity: 0, duration: 0.38, ease: "power2.in" }, beat + 0.07)
      .to(
        starburst,
        { opacity: 1, scale: 1.15, rotation: 8, duration: 0.16, ease: "power2.out" },
        beat
      )
      .to(
        starburst,
        { opacity: 0, scale: 1.75, rotation: 26, duration: 0.42, ease: "power2.out" },
        beat + 0.16
      );

    // 5. A thousand hearts (and sparkles, streaks and dust) fly out and float away.
    const launchBurst = (element, particle) => {
      if (!element) return;

      const at = beat + particle.delay;

      timeline
        .to(
          element,
          {
            x: particle.x,
            y: particle.y,
            scale: 1,
            rotation: particle.midRotation,
            opacity: particle.opacity,
            duration: particle.flight,
            ease: "power2.out"
          },
          at
        )
        .to(
          element,
          {
            x: particle.x + particle.driftX,
            y: particle.y + particle.driftY,
            scale: particle.endScale,
            rotation: particle.endRotation,
            opacity: 0,
            duration: particle.float,
            ease: "power1.out"
          },
          at + particle.flight
        );
    };

    BURST_HEARTS.forEach((particle, index) => launchBurst(hearts[index], particle));
    BURST_SPARKLES.forEach((particle, index) => launchBurst(sparkles[index], particle));
    BURST_STREAKS.forEach((particle, index) => launchBurst(streaks[index], particle));
    BURST_DUST.forEach((particle, index) => launchBurst(dust[index], particle));

    // Hold the afterglow briefly before handing over to the heart tree.
    timeline.to({}, { duration: 0.01 }, total - 0.01);
  };

  return (
    <section
      className={`magic-screen impact-screen${started ? " is-armed" : ""}${hit ? " is-hit" : ""}`}
    >
      <p className="magic-label">AIK CHOTA SA SURPRISE</p>

      <div className="impact-stage" ref={stageRef}>
        <ArrowImpactArt />
        <div className="impact-flash" aria-hidden="true" />
      </div>

      <div className="impact-copy">
        <div
          className={`impact-intro${started ? " is-dismissed" : ""}`}
          aria-hidden={started || undefined}
        >
          <h1>One little arrow, a thousand hearts.</h1>

          <button type="button" onClick={shoot} disabled={started}>
            Release the magic ✨
          </button>
        </div>

        <h1 className={`impact-message${hit ? " is-visible" : ""}`} aria-hidden={!hit}>
          Straight from my heart to yours.
        </h1>
      </div>
    </section>
  );
}
