import HeroCards from "./HeroCards.jsx";

export default function Hero() {
  return (
    <section className="relative isolate px-4 sm:px-6 lg:px-8 pt-16 pb-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(28,26,23,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(28,26,23,0.035) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          WebkitMaskImage: "linear-gradient(to bottom, #000 55%, transparent 100%)",
          maskImage: "linear-gradient(to bottom, #000 55%, transparent 100%)",
        }}
      />
      <div className="mx-auto w-full max-w-[1300px]">
        <div className="flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 text-[13px] font-medium text-ink-soft shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00CA8D]" />
            Inbound creator marketing, reinvented
          </span>
        </div>
        <h1 className="mt-5 font-sans font-medium text-[#161616] text-[56px] leading-[62px] tracking-tight text-center">
          Turn Creator Marketing into
          <br />
          #1 Growth Engine
        </h1>
        <p className="mt-6 mx-auto max-w-[760px] text-center text-ink-soft font-sans font-semibold text-[16px] leading-relaxed">
          The world's only inbound creator platform where creators apply to your brand
          <br />
          and deliver ready-to-use videos that drive real sales
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <button className="inline-flex items-center px-6 py-3 rounded-[10px] bg-ink text-surface text-sm font-medium hover:bg-brand-hover transition-colors cursor-pointer">
            Search Creators
          </button>
          <button className="inline-flex items-center px-6 py-3 rounded-[10px] border border-line text-ink text-sm font-medium hover:bg-ink/5 transition-colors cursor-pointer">
            Book a Demo
          </button>
        </div>
      </div>
      <HeroCards />
    </section>
  );
}
