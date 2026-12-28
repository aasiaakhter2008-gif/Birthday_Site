import { useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";

import FlowerArt from "./FlowerArt";
import { FLOWER_CENTER, PETAL_LAYERS } from "./flowerLayers";

const CENTER_ORIGIN = `${FLOWER_CENTER.x} ${FLOWER_CENTER.y}`;

export default function BloomingFlower({ onComplete }) {
  const stageRef = useRef(null);
  const [finished, setFinished] = useState(false);
  const reduceMotion = useReducedMotion();
  const isFinished = finished || Boolean(reduceMotion);

  useLayoutEffect(() => {
    if (reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      const stage = stageRef.current;
      const q = gsap.utils.selector(stage);
      const petals = q(".bloom-petal");
      const leaves = q(".bloom-leaf");
      const stemLines = q(".bloom-stem-line");
      const grass = q(".bloom-grass");
      const bud = q(".bloom-bud");
      const calyx = q(".bloom-calyx");
      const aura = q(".bloom-aura");
      const ground = q(".bloom-ground");
      const seed = q(".bloom-seed");
      const throat = q(".bloom-throat");
      const shades = q(".bloom-shade");
      const center = q(".bloom-center");
      const stamens = q(".bloom-stamen");
      const burstRing = q(".bloom-burst-ring");
      const sparkles = q(".bloom-burst");
      const motes = q(".bloom-mote");

      // Every animated group sits inside a positioned wrapper, so its own local
      // (0, 0) is the pivot GSAP should rotate and scale around.
      petals.forEach((petal) => {
        gsap.set(petal, {
          svgOrigin: "0 0",
          rotation: Number(petal.dataset.startRotation),
          scaleX: 0.3,
          scaleY: 0.22,
          opacity: 0
        });
      });

      leaves.forEach((leaf) => {
        gsap.set(leaf, {
          svgOrigin: "0 0",
          rotation: Number(leaf.dataset.startRotation),
          scale: 0.06,
          opacity: 0
        });
      });

      stamens.forEach((stamen) => {
        gsap.set(stamen, {
          svgOrigin: "0 0",
          rotation: 26,
          scale: 0.15,
          opacity: 0
        });
      });

      motes.forEach((mote) => {
        const x = Number(mote.dataset.x);
        const y = Number(mote.dataset.y);

        gsap.set(mote, {
          x: FLOWER_CENTER.x - x,
          y: FLOWER_CENTER.y - y,
          scale: 0.3,
          opacity: 0
        });
      });

      // Draw the stem on with a dash offset measured against each line's real length.
      stemLines.forEach((line) => {
        const length = line.getTotalLength();

        gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
      });

      gsap.set(seed, { scale: 0, opacity: 0 });
      gsap.set(ground, { opacity: 0, scaleX: 0.3, svgOrigin: "200 425" });
      gsap.set(grass, { scaleY: 0, opacity: 0, transformOrigin: "50% 100%" });
      gsap.set(aura, { opacity: 0, scale: 0.65, svgOrigin: CENTER_ORIGIN });
      gsap.set(calyx, { scale: 0, opacity: 0, svgOrigin: "0 0" });
      gsap.set(bud, { svgOrigin: "0 0", scaleX: 0.35, scaleY: 0.12, opacity: 0 });
      gsap.set(throat, { opacity: 0 });
      gsap.set(shades, { opacity: 0, scale: 0.55, svgOrigin: CENTER_ORIGIN });
      gsap.set(center, { scale: 0, opacity: 0, svgOrigin: "0 0" });
      gsap.set(burstRing, { opacity: 0, scale: 0.55, svgOrigin: CENTER_ORIGIN });
      gsap.set(sparkles, { opacity: 0, scale: 0, rotation: -35 });

      const timeline = gsap.timeline({
        defaults: { ease: "power2.out" },
        onComplete: () => setFinished(true)
      });

      // Ground wakes up, the seed stirs and sinks back as grass and stem rise.
      timeline
        .to(ground, { opacity: 1, scaleX: 1, duration: 0.7 }, 0)
        .to(seed, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(2.2)" }, 0.05)
        .to(seed, { scale: 0.2, opacity: 0, duration: 0.45, ease: "power1.in" }, 0.72)
        .to(
          grass,
          {
            scaleY: 1,
            opacity: 1,
            duration: 0.5,
            stagger: { each: 0.035, from: "center" },
            ease: "back.out(1.6)"
          },
          0.18
        )
        .to(stemLines, { strokeDashoffset: 0, duration: 1.15, ease: "power2.inOut" }, 0.4);

      // Leaves unfurl one after another while the stem is still climbing.
      leaves.forEach((leaf) => {
        timeline.to(
          leaf,
          {
            scale: 1,
            rotation: 0,
            opacity: 1,
            duration: 0.72,
            ease: "back.out(1.5)"
          },
          Number(leaf.dataset.delay)
        );
      });

      // A closed bud forms, then swells and yields to the opening petals.
      timeline
        .to(bud, { scaleX: 1, scaleY: 1, opacity: 1, duration: 0.62, ease: "back.out(1.7)" }, 1.4)
        .to(calyx, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.6)" }, 1.45)
        .to(aura, { opacity: 1, scale: 1, duration: 0.8, ease: "sine.out" }, 1.95)
        .to(bud, { scaleX: 1.22, scaleY: 1.18, opacity: 0, duration: 0.55, ease: "power1.in" }, 2.0)
        .to(throat, { opacity: 1, duration: 0.5, ease: "power1.out" }, 2.25);

      // Petals open layer by layer, outer to inner, each petal swirling outward.
      PETAL_LAYERS.forEach((layer) => {
        const layerPetals = petals.filter((petal) => petal.dataset.layer === layer.id);
        const shade = shades.find((node) => node.dataset.shade === layer.id);

        // A soft shadow settles under each new layer to give the bloom some depth.
        if (shade) {
          timeline.to(shade, { opacity: 1, scale: 1, duration: 0.55, ease: "power1.out" }, layer.delay - 0.04);
        }

        layerPetals.forEach((petal, index) => {
          const at = layer.delay + index * layer.stagger;

          timeline
            .to(
              petal,
              {
                rotation: 0,
                scaleX: 1,
                scaleY: 1,
                duration: layer.duration,
                ease: layer.ease
              },
              at
            )
            .to(petal, { opacity: 1, duration: 0.32, ease: "power2.out" }, at);
        });
      });

      // Golden heart, then a halo of stamens curling out around it.
      timeline.to(center, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(2)" }, 3.2);

      stamens.forEach((stamen, index) => {
        timeline.to(
          stamen,
          {
            rotation: 0,
            scale: 1,
            opacity: 1,
            duration: 0.5,
            ease: "back.out(1.8)"
          },
          3.36 + index * 0.016
        );
      });

      // A soft ring and sparkles burst outward as the flower finishes opening.
      timeline
        .to(burstRing, { opacity: 0.8, scale: 0.78, duration: 0.35, ease: "power1.out" }, 3.48)
        .to(burstRing, { opacity: 0, scale: 1.28, duration: 0.7, ease: "power2.out" }, 3.8);

      sparkles.forEach((sparkle, index) => {
        const at = 3.48 + index * 0.022;

        timeline
          .to(sparkle, { opacity: 1, scale: 1, rotation: 0, duration: 0.45, ease: "back.out(2.4)" }, at)
          .to(sparkle, { opacity: 0, scale: 0.5, y: -12, duration: 0.42, ease: "power1.in" }, at + 0.42);
      });

      // Pollen motes lift off the bloom and fade into the night.
      motes.forEach((mote) => {
        const start = Number(mote.dataset.start);
        const duration = Number(mote.dataset.duration);

        timeline
          .to(mote, { x: 0, y: 0, scale: 1, opacity: 1, duration, ease: "power2.out" }, start)
          .to(mote, { opacity: 0, y: -26, duration: 0.45, ease: "power1.in" }, start + duration * 0.72);
      });
    }, stageRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section className={`magic-screen flower-screen${isFinished ? " is-bloomed" : ""}`}>
      <p className="magic-label">HR KHUBSURTI KI SHURUAT CHOTI HOTI HAI</p>

      <div className={`bloom-stage${reduceMotion ? " is-static" : ""}`} ref={stageRef}>
        <FlowerArt />
      </div>

      <motion.div
        className="magic-caption"
        style={{ visibility: isFinished ? "visible" : "hidden" }}
        initial={false}
        animate={
          isFinished
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: reduceMotion ? 0 : 18 }
        }
        transition={{ duration: reduceMotion ? 0 : 0.6 }}
        aria-hidden={!isFinished}
      >
        <h1>Aese hi khilti raho, beautiful soul.</h1>

        <button type="button" onClick={onComplete} disabled={!isFinished} tabIndex={isFinished ? 0 : -1}>
          Thora sa or jaado
        </button>
      </motion.div>
    </section>
  );
}
