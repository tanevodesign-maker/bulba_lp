import { useState } from "react";
import { motion } from "motion/react";
import numph from "../assets/hero/numph.mp4";
import riman from "../assets/hero/riman.mp4";
import eden from "../assets/hero/eden.mp4";

const cards = [
  { type: "video", src: numph, rotate: "-8deg" },
  {
    type: "stat",
    bg: "#00CA8D",
    stat: "11M+",
    desc: "Database of Verified Global creators",
    rotate: "-4deg",
  },
  { type: "video", src: eden, rotate: "1deg" },
  {
    type: "stat",
    bg: "#FFB4FE",
    stat: "2.8x",
    desc: "Higher Organic Reach Generated Monthly",
    rotate: "4deg",
  },
  { type: "video", src: riman, rotate: "8deg" },
];

const PUSH = 40; // px each side neighbours move away from the hovered card

export default function HeroCards() {
  const [hovered, setHovered] = useState(null);

  return (
    <div className="mt-8 overflow-x-clip">
      <div className="flex items-center justify-center pt-8 pb-12">
        {cards.map((c, i) => {
          const isHovered = hovered === i;
          let transform;
          let zIndex = i;

          if (isHovered) {
            transform = "rotate(0deg) translateY(0px) scale(1.06)";
            zIndex = 50;
          } else if (hovered !== null) {
            const push = i < hovered ? -PUSH : PUSH;
            transform = `rotate(${c.rotate}) translateX(${push}px)`;
          } else {
            transform = `rotate(${c.rotate})`;
          }

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 90 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="shrink-0"
              style={{ marginLeft: i === 0 ? 0 : "-12px", zIndex }}
            >
              <div
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className={`relative w-[225px] ${
                  c.type === "stat" ? "aspect-[9/13]" : "aspect-[9/16]"
                } rounded-3xl overflow-hidden shadow-[0_18px_40px_-16px_rgba(28,26,23,0.28)] transition-transform duration-300 ease-out cursor-pointer`}
                style={{ transform }}
              >
                {c.type === "stat" ? (
                  <div
                    className="flex h-full flex-col justify-between items-start text-left p-5"
                    style={{ backgroundColor: c.bg }}
                  >
                    <div className="font-sans font-semibold text-[40px] leading-none text-[#161616]">
                      {c.stat}
                    </div>
                    <div className="font-sans font-medium text-[15px] leading-snug text-[#161616]">
                      {c.desc}
                    </div>
                  </div>
                ) : (
                  <video
                    className="h-full w-full object-cover"
                    src={c.src}
                    autoPlay
                    muted
                    loop
                    playsInline
                  />
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
