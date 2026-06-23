import { useState } from "react";
import { motion } from "motion/react";
import {
  Utensils,
  Heart,
  Sparkles,
  ShoppingBag,
  Smartphone,
  PawPrint,
  Users,
  Cpu,
  Home,
  Store,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const COLLAPSED_COUNT = 6; // pills shown in the first row before "Show more"

const categories = [
  { name: "Food & Beverage", Icon: Utensils },
  { name: "Health & Wellness", Icon: Heart },
  { name: "Cosmetics & Beauty", Icon: Sparkles },
  { name: "Apparel & Fashion", Icon: ShoppingBag },
  { name: "Apps & Digital Services", Icon: Smartphone },
  { name: "Pets", Icon: PawPrint },
  { name: "Children & Family", Icon: Users },
  { name: "Technology & Gadgets", Icon: Cpu },
  { name: "Home & Lifestyle", Icon: Home },
  { name: "Restaurants & Venues", Icon: Store },
];

// Mock creator sets — cycled across the categories.
const creatorPool = [
  [
    { name: "Gina Russo", handle: "@ginaeats", followers: "1.9M", engagement: "8.6%" },
    { name: "Theo Blake", handle: "@theocooks", followers: "1.0M", engagement: "9.0%" },
    { name: "Anya Volk", handle: "@anyabakes", followers: "720K", engagement: "10.4%" },
    { name: "Raj Malik", handle: "@rajspice", followers: "1.3M", engagement: "7.8%" },
    { name: "Cleo Marin", handle: "@cleobites", followers: "560K", engagement: "11.0%" },
    { name: "Pia Costa", handle: "@piakitchen", followers: "980K", engagement: "8.2%" },
    { name: "Dom Rivera", handle: "@domgrills", followers: "1.1M", engagement: "8.9%" },
    { name: "Fen Lowe", handle: "@fenferments", followers: "640K", engagement: "10.1%" },
    { name: "Sol Ramos", handle: "@solsavory", followers: "870K", engagement: "9.2%" },
    { name: "Bea Ortiz", handle: "@beabrunch", followers: "610K", engagement: "10.7%" },
  ],
  [
    { name: "Marcus Hill", handle: "@marcuslifts", followers: "1.6M", engagement: "9.7%" },
    { name: "Tara Singh", handle: "@tarafit", followers: "890K", engagement: "11.2%" },
    { name: "Leo Mendez", handle: "@leomoves", followers: "740K", engagement: "8.3%" },
    { name: "Nora Beck", handle: "@norastrong", followers: "1.0M", engagement: "10.0%" },
    { name: "Sam Okoro", handle: "@samgains", followers: "455K", engagement: "12.1%" },
    { name: "Ivy Chen", handle: "@ivyflow", followers: "1.4M", engagement: "7.9%" },
    { name: "Cole Vance", handle: "@colewell", followers: "830K", engagement: "9.3%" },
    { name: "Rhea Das", handle: "@rheamoves", followers: "590K", engagement: "11.6%" },
    { name: "Max Bauer", handle: "@maxendure", followers: "720K", engagement: "9.9%" },
    { name: "Lena Ford", handle: "@lenacore", followers: "505K", engagement: "11.8%" },
  ],
  [
    { name: "Ava Bennett", handle: "@avabeauty", followers: "1.2M", engagement: "8.4%" },
    { name: "Lina Park", handle: "@linaglow", followers: "840K", engagement: "9.1%" },
    { name: "Maya Cruz", handle: "@mayaskincare", followers: "612K", engagement: "7.2%" },
    { name: "Zoe Adler", handle: "@zoeglam", followers: "1.5M", engagement: "6.8%" },
    { name: "Priya Nair", handle: "@priyabeauty", followers: "430K", engagement: "10.3%" },
    { name: "Chloe Kim", handle: "@chloetint", followers: "977K", engagement: "8.0%" },
    { name: "Talia Rein", handle: "@taliagloss", followers: "1.1M", engagement: "7.6%" },
    { name: "Noor Aziz", handle: "@noorradiance", followers: "505K", engagement: "9.8%" },
    { name: "Remy Cole", handle: "@remyglow", followers: "690K", engagement: "8.5%" },
    { name: "Suki Tan", handle: "@sukibeauty", followers: "445K", engagement: "10.9%" },
  ],
  [
    { name: "Noah Reed", handle: "@noahfits", followers: "2.1M", engagement: "5.9%" },
    { name: "Isla Moore", handle: "@islastyle", followers: "1.1M", engagement: "7.5%" },
    { name: "Diego Sol", handle: "@diegowears", followers: "660K", engagement: "8.8%" },
    { name: "Emma Lane", handle: "@emmacloset", followers: "1.8M", engagement: "6.2%" },
    { name: "Kai Tanaka", handle: "@kaidrip", followers: "520K", engagement: "9.4%" },
    { name: "Sara Vidal", handle: "@saravogue", followers: "1.3M", engagement: "7.1%" },
    { name: "Milo Reyes", handle: "@milothreads", followers: "910K", engagement: "8.6%" },
    { name: "June Park", handle: "@junefit", followers: "480K", engagement: "10.1%" },
    { name: "Ada Wynn", handle: "@adacouture", followers: "1.0M", engagement: "7.3%" },
    { name: "Rex Hale", handle: "@rexfits", followers: "560K", engagement: "9.6%" },
  ],
  [
    { name: "Ryan Cole", handle: "@ryanreviews", followers: "2.4M", engagement: "5.1%" },
    { name: "Hana Sato", handle: "@hanatech", followers: "1.2M", engagement: "6.7%" },
    { name: "Omar Faruk", handle: "@omarbuilds", followers: "680K", engagement: "8.0%" },
    { name: "Beth Carr", handle: "@bethbytes", followers: "510K", engagement: "9.2%" },
    { name: "Jude Park", handle: "@judegadgets", followers: "1.7M", engagement: "5.8%" },
    { name: "Mira Roy", handle: "@miracode", followers: "390K", engagement: "10.6%" },
    { name: "Dev Shah", handle: "@devunboxed", followers: "1.3M", engagement: "6.5%" },
    { name: "Lola Frey", handle: "@lolatests", followers: "560K", engagement: "8.7%" },
    { name: "Ravi Patel", handle: "@ravigear", followers: "950K", engagement: "7.0%" },
    { name: "Tess Yoon", handle: "@tessbytes", followers: "420K", engagement: "9.5%" },
  ],
  [
    { name: "Elena Voss", handle: "@elenaroams", followers: "2.0M", engagement: "6.4%" },
    { name: "Finn Walsh", handle: "@finnwanders", followers: "1.1M", engagement: "7.7%" },
    { name: "Tess Aro", handle: "@tessabroad", followers: "640K", engagement: "9.5%" },
    { name: "Hugo Lima", handle: "@hugotravels", followers: "1.5M", engagement: "6.9%" },
    { name: "Nia Bello", handle: "@niaonthego", followers: "470K", engagement: "10.8%" },
    { name: "Owen Frost", handle: "@owenoutdoors", followers: "1.2M", engagement: "8.1%" },
    { name: "Cara Lund", handle: "@caraventures", followers: "880K", engagement: "9.0%" },
    { name: "Yuki Mori", handle: "@yukiroams", followers: "530K", engagement: "10.4%" },
    { name: "Ian Boyd", handle: "@ianoffmap", followers: "770K", engagement: "9.7%" },
    { name: "Mae Lind", handle: "@maewander", followers: "500K", engagement: "11.1%" },
  ],
];

function initials(name) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function TopCreators() {
  const [active, setActive] = useState(categories[0].name);
  const [expanded, setExpanded] = useState(false);
  const activeIndex = categories.findIndex((c) => c.name === active);
  const creators = creatorPool[activeIndex % creatorPool.length];
  const visibleChips = expanded
    ? categories
    : categories.slice(0, COLLAPSED_COUNT);

  return (
    <section className="px-4 sm:px-6 lg:px-8 pt-28 pb-16">
      <div className="mx-auto w-full max-w-[1300px]">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-[24px] bg-white p-6 sm:p-8 shadow-[0_24px_60px_-30px_rgba(28,26,23,0.25)]"
        >
          <span className="absolute left-[14px] sm:left-[22px] top-0 -translate-y-1/2 -rotate-6 inline-flex items-center rounded-[10px] bg-[#FFB4FE] px-5 py-2 text-[15px] font-semibold tracking-wide text-[#161616] shadow-sm">
            Top Creators
          </span>
          <div className="mt-4 flex items-start justify-between gap-4">
            <h2 className="text-left font-sans font-medium text-[36px] leading-[1.2] text-[#161616]">
              Creators handpicked to match your
              <br />
              Product, Audience &amp; Goals
            </h2>
            <button className="shrink-0 inline-flex items-center px-6 py-3 rounded-[10px] bg-ink text-surface text-sm font-medium hover:bg-brand-hover transition-colors cursor-pointer">
              Explore Creators
            </button>
          </div>

          {/* Niche chips */}
          <div className="mt-8 flex flex-wrap items-center justify-start gap-2">
            {visibleChips.map(({ name, Icon }) => {
              const isActive = name === active;
              return (
                <button
                  key={name}
                  onClick={() => setActive(name)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "border border-ink bg-ink text-surface"
                      : "border border-line text-ink-soft hover:bg-ink/5 hover:text-ink"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {name}
                </button>
              );
            })}

            <button
              onClick={() => setExpanded((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-[13px] font-medium text-ink-soft transition-colors hover:bg-ink/5 hover:text-ink cursor-pointer"
            >
              {expanded ? "Show less" : "Show more"}
              {expanded ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          {/* Creator grid */}
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3"
          >
            {creators.slice(0, 8).map((c) => (
              <div
                key={c.handle}
                className="group relative aspect-[9/16] overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-gray-200 to-gray-300 transition-shadow hover:shadow-[0_16px_40px_-20px_rgba(28,26,23,0.35)]"
              >
                <div className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/70 text-[13px] font-semibold text-[#161616] backdrop-blur">
                  {initials(c.name)}
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 via-black/25 to-transparent p-4 pt-10">
                  <div className="truncate font-sans font-semibold text-[15px] text-white">
                    {c.name}
                  </div>
                  <div className="truncate font-sans text-[13px] text-white/75">
                    {c.handle}
                  </div>
                  <div className="mt-2 flex items-center gap-3 text-white">
                    <span className="font-sans font-semibold text-[14px]">
                      {c.followers}
                    </span>
                    <span className="font-sans text-[12px] text-white/75">
                      {c.engagement} eng.
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
