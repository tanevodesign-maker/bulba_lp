import { motion } from "motion/react";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";

const weekdays = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
const dates = Array.from({ length: 30 }, (_, i) => i + 1);

export default function CtaDemo() {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="mx-auto w-full max-w-[1300px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[32px] bg-[#E8CEFF] p-6 sm:p-10 lg:p-14"
        >
          {/* Dot grid overlay */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(rgba(28,26,23,0.05) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            {/* Left — portrait with floating widgets */}
            <div className="relative mx-auto w-full max-w-[460px]">
              <div className="relative aspect-[5/6] rounded-3xl bg-white/40 overflow-hidden shadow-[0_24px_60px_-24px_rgba(28,26,23,0.35)]">
                <img
                  src="https://i.pravatar.cc/600?img=12"
                  alt="Jeremy"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Meeting Confirmed pill */}
              <div className="absolute top-6 right-4 sm:right-0 sm:translate-x-6 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 shadow-[0_10px_30px_-12px_rgba(28,26,23,0.4)]">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-[#b388ff] text-white">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm font-semibold text-[#161616]">
                  Meeting Confirmed
                </span>
              </div>

              {/* Calendar widget */}
              <div className="absolute -bottom-4 -left-2 sm:-left-6 w-[230px] rounded-2xl bg-white/95 backdrop-blur p-4 shadow-[0_18px_50px_-18px_rgba(28,26,23,0.45)]">
                <div className="flex items-center gap-2 mb-3">
                  <button className="grid h-6 w-6 place-items-center rounded-md text-ink-soft hover:bg-ink/5 cursor-pointer">
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <div className="h-3 flex-1 rounded-full bg-[#b388ff]" />
                  <button className="grid h-6 w-6 place-items-center rounded-md text-ink-soft hover:bg-ink/5 cursor-pointer">
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid grid-cols-7 gap-y-2 text-center">
                  {weekdays.map((d) => (
                    <span
                      key={d}
                      className="text-[9px] font-medium text-ink-soft"
                    >
                      {d}
                    </span>
                  ))}
                  {dates.map((n) => (
                    <span
                      key={n}
                      className={`mx-auto grid h-6 w-6 place-items-center rounded-full text-[11px] ${
                        n === 23
                          ? "bg-[#b388ff] text-white font-semibold"
                          : "text-[#161616]"
                      }`}
                    >
                      {n}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right — copy */}
            <div>
              <h2 className="font-sans font-medium text-[#161616] text-[32px] md:text-[48px] leading-[1.1] tracking-tight">
                Want to see Bulba in action? Get a quick demo.
              </h2>
              <p className="mt-6 text-base sm:text-lg text-[#1c1a17]/70 leading-relaxed max-w-xl">
                Hey, I&rsquo;m Jeremy! If you&rsquo;re curious about Bulba,
                let&rsquo;s hop on a brief demo call. I&rsquo;ll show you how to
                turn any product link into instant video briefs and find
                creators for your category. Just pick a time that works for you
                and let&rsquo;s get started.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-2">
                <button className="inline-flex items-center px-5 py-2.5 rounded-[10px] bg-ink text-surface text-sm font-medium hover:bg-brand-hover transition-colors cursor-pointer">
                  Book a call
                </button>
                <button className="inline-flex items-center px-5 py-2.5 rounded-[10px] bg-transparent text-ink text-sm font-medium hover:bg-ink/5 transition-colors cursor-pointer">
                  I&rsquo;ll start on my own
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
