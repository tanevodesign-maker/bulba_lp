import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";

const sections = [
  {
    badge: "Partnerships",
    badgeClass: "bg-blue-100 text-blue-600",
    title: "Brand deals made simple.",
    body: [
      "Forget the endless emails, vague expectations, and payment limbo.",
    ],
    bullets: [
      "Clear expectations and compensation, right from the start.",
      "Fast, guaranteed pay—usually within hours of completing a partnership.",
      "Completely free for creators, and with personal support on every deal (by actual people!).",
    ],
  },
  {
    badge: "Applications",
    badgeClass: "bg-red-100 text-red-500",
    title: "Campaigns that fit your audience",
    body: [
      "No endless searching, no random pitches. Discover opportunities matched to your profiles and apply in under a minute.",
    ],
  },
  {
    badge: "Media Kit",
    badgeClass: "bg-purple-100 text-purple-600",
    title: "A media kit that never goes stale",
    body: [
      "Show off your real reach and engagement with a media kit that updates itself. Brands see your latest numbers without you lifting a finger.",
    ],
  },
];

const PER_CARD_VH = 60; // scroll length (in vh) devoted to each card stacking

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

function getScrollParent(node) {
  let el = node?.parentElement;
  while (el) {
    const oy = getComputedStyle(el).overflowY;
    if ((oy === "auto" || oy === "scroll") && el.scrollHeight > el.clientHeight) {
      return el;
    }
    el = el.parentElement;
  }
  return window;
}

export default function Features7() {
  const trackRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [vh, setVh] = useState(() =>
    typeof window !== "undefined" ? window.innerHeight : 0
  );

  useEffect(() => {
    const scroller = getScrollParent(trackRef.current);
    const target = scroller === window ? window : scroller;
    const getVh = () =>
      scroller === window ? window.innerHeight : scroller.clientHeight;

    const update = () => {
      const el = trackRef.current;
      if (!el) return;
      const containerTop =
        scroller === window ? 0 : scroller.getBoundingClientRect().top;
      const rect = el.getBoundingClientRect();
      const top = rect.top - containerTop;
      const total = rect.height - getVh();
      setProgress(total > 0 ? clamp(-top / total, 0, 1) : 0);
    };
    const onResize = () => {
      setVh(getVh());
      update();
    };

    update();
    target.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      target.removeEventListener("scroll", update);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // The first card sits under the heading by default; only the rest slide in.
  const animatedCount = Math.max(sections.length - 1, 1);
  const step = 1 / animatedCount;

  return (
    <section className="w-full px-4 sm:px-6 lg:px-8">
      {/* Tall scroll track — its length controls how long the stage stays
          pinned while the cards stack. */}
      <div
        ref={trackRef}
        className="relative"
        style={{ height: `${100 + animatedCount * PER_CARD_VH}vh` }}
      >
        {/* Pinned stage: heading + card deck stay together, then release and
            scroll up as one unit when the track ends. */}
        <div className="sticky top-0 h-screen flex flex-col justify-center pt-[88px] pb-[52px]">
          <div className="mx-auto w-full max-w-[1300px]">
            <h2 className="text-center font-sans font-medium text-[32px] lg:text-[52px] leading-[1.1] tracking-tight text-ink">
              Brand Partnerships that
              <br />
              Actually Work for You
            </h2>

            <div className="relative mt-10">
              {sections.map((s, i) => {
                const flipped = i % 2 === 1;
                // All cards share the same top edge — they stack directly on
                // top of one another, aligned from the top.
                const stackedY = 0;
                // Card 0 is parked under the heading from the start; the rest
                // slide up and stack as you scroll through their segment.
                const cp =
                  i === 0
                    ? 1
                    : clamp((progress - (i - 1) * step) / step, 0, 1);
                const y = i === 0 ? stackedY : stackedY + (1 - cp) * vh;
                return (
                  <div
                    key={i}
                    className={`${
                      i === 0 ? "relative" : "absolute inset-0"
                    } flex items-start`}
                    style={{ zIndex: i }}
                  >
                    <div
                      className={`grid w-full grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center rounded-[24px] bg-white p-8 sm:p-10 ${
                        i === 0
                          ? "shadow-[0_0_24px_rgba(28,26,23,0.08),0_12px_36px_-14px_rgba(28,26,23,0.16)]"
                          : ""
                      }`}
                      style={{ transform: `translateY(${y}px)` }}
                    >
                      <div
                        className={`rounded-2xl border border-line overflow-hidden aspect-[4/3] bg-gradient-to-br from-gray-200 to-gray-300 ${
                          flipped ? "md:order-2" : ""
                        }`}
                      />

                      <div
                        className={`flex flex-col gap-3 ${
                          flipped ? "md:order-1" : ""
                        }`}
                      >
                        {s.badge && (
                          <span
                            className={`self-start inline-flex items-center rounded-lg px-3 py-1.5 text-sm font-medium ${s.badgeClass}`}
                          >
                            {s.badge}
                          </span>
                        )}
                        <h3 className="text-3xl sm:text-4xl font-medium text-ink tracking-tight leading-tight">
                          {s.title}
                        </h3>
                        {s.body.map((p, pi) => (
                          <p
                            key={pi}
                            className="text-sm sm:text-base text-ink-soft leading-relaxed"
                          >
                            {p}
                          </p>
                        ))}
                        {s.bullets && (
                          <ul className="mt-3 flex flex-col gap-4">
                            {s.bullets.map((b, bi) => (
                              <li key={bi} className="flex items-start gap-3">
                                <Check className="mt-0.5 h-5 w-5 shrink-0 text-blue-500" />
                                <span className="text-sm sm:text-base text-ink-soft leading-relaxed">
                                  {b}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
