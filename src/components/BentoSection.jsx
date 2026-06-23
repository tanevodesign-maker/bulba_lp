import { motion } from "motion/react";

const cards = [
  {
    title: "UGC That Fuels Your Ads",
    desc: "Royalty-free UGC for Meta, TikTok, and YouTube. Brand-owned, full rights, scalable supply.",
  },
  {
    title: "Inbound, AI-Matched",
    desc: "Creators apply to your brand, perfectly filtered and AI-matched. No outreach, no chasing.",
  },
  {
    title: "Seamless Campaign Control",
    desc: "You can build targeted campaigns based on real-time influencer data such as audience age, gender, city, and more.",
  },
  {
    title: "Centralized UGC Library",
    desc: "You can see, download, and repurpose UGC content in one place, with performance insights.",
  },
];

export default function BentoSection() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-16">
      <div className="mx-auto w-full max-w-[1300px]">
        <h2 className="text-center font-sans font-medium text-[#161616] text-[32px] md:text-[52px] leading-[1.1] tracking-tight">
          What Makes Bulba Different?
        </h2>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex aspect-[4/3] flex-col justify-end rounded-[24px] border border-line bg-white p-6"
            >
              <h3 className="font-sans font-semibold text-[20px] text-ink">
                {card.title}
              </h3>
              <p className="mt-2 max-w-[420px] font-sans text-[14px] leading-snug text-ink-soft">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
