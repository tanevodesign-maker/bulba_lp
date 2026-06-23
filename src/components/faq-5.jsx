import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Plus, Minus, ArrowRight } from "lucide-react";

const faqs = [
  {
    q: "What types of content can I run on Bulba?",
    a: "UGC video, static ads, influencer posts, and combinations of all three — managed inside one campaign workflow.",
  },
  {
    q: "How fast do creators respond?",
    a: "Most briefs receive applications within the same day. Your campaign is live the moment you approve.",
  },
  {
    q: "Can I reach macro influencers?",
    a: "Yes. Bulba's outbound engine reaches into 11M+ verified creators for larger names not yet on the platform — automated from your inbox.",
  },
  {
    q: "How is this different from a UGC agency?",
    a: "No middlemen. No markup. You own the brief, the creator relationship, and the content — with AI doing the work an agency charges for.",
  },
  {
    q: "Does it connect to my ad account?",
    a: "Yes. Bulba connects to Meta and TikTok. Approved content gets pushed directly into your ad sets.",
  },
];

export default function Faq5() {
  const [open, setOpen] = useState(0);

  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="font-sans font-medium text-[#161616] text-[32px] md:text-[52px] leading-[1.1] tracking-tight">
            Frequently asked questions
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink-soft">
            Not finding what you were looking for?{" "}
            <a
              href="#"
              className="inline-flex items-center gap-1 font-medium text-ink hover:underline"
            >
              Talk to us <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </p>
        </motion.div>

        <div className="mt-10 flex flex-col gap-3">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: 0.04 * i }}
                className={`rounded-2xl border border-line transition-colors ${
                  isOpen
                    ? "bg-white shadow-[0_12px_36px_-18px_rgba(28,26,23,0.2)]"
                    : "bg-white/50"
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer"
                >
                  <span
                    className={`flex-1 text-sm sm:text-base ${
                      isOpen ? "font-semibold text-ink" : "font-normal text-ink-soft"
                    }`}
                  >
                    {faq.q}
                  </span>
                  {isOpen ? (
                    <Minus className="h-4 w-4 shrink-0 text-ink" />
                  ) : (
                    <Plus className="h-4 w-4 shrink-0 text-ink-muted" />
                  )}
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-sm sm:text-base leading-relaxed text-ink-soft">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
