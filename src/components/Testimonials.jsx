import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Testimonials() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-16">
      <div className="mx-auto w-full max-w-[1300px]">
        <h2 className="text-center font-sans font-medium text-[#161616] text-[32px] md:text-[52px] leading-[1.1] tracking-tight">
          Brand success,
          <br />
          powered by Bulba
        </h2>
        <p className="mx-auto mt-4 max-w-[560px] text-center font-sans text-[16px] text-ink-soft">
          See how brands use Bulba to boost ROAS, cut CPAs, and scale faster with
          creator UGC ads.
        </p>

        <div className="relative mt-12">
          <div className="h-[572px] w-full rounded-[24px] border border-line bg-white shadow-[0_24px_60px_-30px_rgba(28,26,23,0.25)]" />

          <button
            aria-label="Previous"
            className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 grid h-12 w-12 place-items-center rounded-full border border-line bg-white text-ink shadow-sm transition-colors hover:bg-ink/5 cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            aria-label="Next"
            className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 grid h-12 w-12 place-items-center rounded-full border border-line bg-white text-ink shadow-sm transition-colors hover:bg-ink/5 cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
