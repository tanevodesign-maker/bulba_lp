import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";

// Animates the numeric part of a value (e.g. "3.2x", "–45%", "4 hrs") from 0
// up to its target when it scrolls into view, preserving prefix/suffix.
function CountUp({ value, duration = 1.4 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const match = String(value).match(/^(\D*)([\d.]+)(.*)$/);
  const prefix = match ? match[1] : "";
  const numStr = match ? match[2] : "0";
  const suffix = match ? match[3] : "";
  const target = parseFloat(numStr);
  const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf;
    let start;
    const dur = duration * 1000;
    const tick = (t) => {
      if (start === undefined) start = t;
      const p = Math.min((t - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      setDisplay(target * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setDisplay(target);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

const cards = [
  { title: "Average ROAS lift", value: "3.2x", bg: "#c7e8d4", tint: "#4a8f6b" },
  { title: "Drop in CAC", value: "–45%", bg: "#dcd0f5", tint: "#6b5aa3" },
  {
    title: "Creators beat benchmarks",
    value: "78%",
    bg: "#ffd4b8",
    tint: "#b86535",
  },
  {
    title: "Avg time to first application",
    value: "4 hrs",
    bg: "#ffd0f3",
    tint: "#b8559e",
  },
];

const avatars = [
  "https://i.pravatar.cc/64?img=11",
  "https://i.pravatar.cc/64?img=32",
  "https://i.pravatar.cc/64?img=45",
  "https://i.pravatar.cc/64?img=68",
];

export default function Results90() {
  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-[1300px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-stretch">
          {/* Left — heading top, button + social proof bottom */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-left flex flex-col justify-between"
          >
            <div>
              <h2 className="font-sans font-medium text-[#161616] text-[32px] md:text-[52px] leading-[1.1] tracking-tight">
                What brands see after
                <br />
                90 days on Bulba.
              </h2>
              <p className="mt-4 text-base sm:text-lg text-ink-soft max-w-md">
                Real performance data from brands running campaigns with vetted
                creators on Bulba.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button className="inline-flex items-center px-6 py-3 rounded-[10px] bg-ink text-surface text-sm font-medium hover:bg-brand-hover transition-colors cursor-pointer">
                Book a Demo
              </button>

              <div className="inline-flex items-center gap-3 rounded-full px-4 py-2">
                <div className="flex -space-x-2">
                  {avatars.map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt=""
                      className="h-8 w-8 rounded-full border-2 border-white object-cover"
                    />
                  ))}
                </div>
                <span className="text-sm text-ink-soft">
                  Trusted by <span className="font-semibold text-ink">60K+</span>{" "}
                  developers.
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right — 2x2 stat grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
            {cards.map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * i }}
                style={{ backgroundColor: "#ffffff" }}
                className="rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-10 min-h-[200px] text-[#171717] border border-line"
              >
                <span className="text-lg sm:text-xl font-medium leading-snug">
                  {c.title}
                </span>
                <span className="text-4xl sm:text-5xl font-semibold tracking-tight">
                  <CountUp value={c.value} />
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
