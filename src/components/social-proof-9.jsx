import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useTransform,
} from "motion/react";
import { useState } from "react";

// Import every logo in assets/scroll_logo as a URL.
const logoModules = import.meta.glob("../assets/scroll_logo/*.svg", {
  eager: true,
  query: "?url",
  import: "default",
});
const allLogos = Object.keys(logoModules)
  .sort()
  .map((key) => logoModules[key]);

const half = Math.ceil(allLogos.length / 2);
const logos1 = allLogos.slice(0, half);
const logos2 = allLogos.slice(half);

function Marquee({ items, direction = "left", speed = 2 }) {
  const [isHovered, setIsHovered] = useState(false);
  const xPercent = useMotionValue(0);
  const x = useTransform(xPercent, (v) => `${v}%`);

  useAnimationFrame((time, delta) => {
    if (isHovered) return;

    const moveBy = (speed * delta) / 1000;

    if (direction === "left") {
      const newX = xPercent.get() - moveBy;
      xPercent.set(newX <= -50 ? 0 : newX);
    } else {
      const newX = xPercent.get() + moveBy;
      xPercent.set(newX >= 0 ? -50 : newX);
    }
  });

  const row = (key) => (
    <motion.div
      className="flex shrink-0 gap-12 sm:gap-20 pr-12 sm:pr-20 min-w-full items-center justify-around"
      style={{ x }}
      aria-hidden={key === "dup" ? "true" : undefined}
    >
      {[...items, ...items].map((src, idx) => (
        <span
          key={`${key}-${idx}`}
          className="flex shrink-0 items-center justify-center opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition duration-300"
        >
          <img
            src={src}
            alt=""
            className="h-8 md:h-10 w-auto object-contain"
          />
        </span>
      ))}
    </motion.div>
  );

  return (
    <div
      className="flex overflow-hidden w-full group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {row("main")}
      {row("dup")}
    </div>
  );
}

export default function SocialProof9() {
  return (
    <section className="py-16 overflow-hidden">
      <div className="mx-auto px-4 mb-12 text-center">
        <h3 className="text-sm font-medium tracking-widest uppercase text-ink-soft">
          Connecting the world's greatest companies to their creators
        </h3>
      </div>

      <div className="relative flex flex-col gap-16">
        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
          <Marquee items={logos1} direction="left" speed={2} />

          <div className="h-8" />

          <Marquee items={logos2} direction="right" speed={2} />

          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-linear-to-r from-[#fbf4eb] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-linear-to-l from-[#fbf4eb] to-transparent" />
        </div>
      </div>
    </section>
  );
}
