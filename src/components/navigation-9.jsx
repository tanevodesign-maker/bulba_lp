import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import logoUrl from "../assets/logo.svg";
import Hero from "./Hero.jsx";
import SocialProof9 from "./social-proof-9.jsx";
import TopCreators from "./TopCreators.jsx";
import Features7 from "./features-7.jsx";
import BentoSection from "./BentoSection.jsx";
import InfluencerCallout from "./InfluencerCallout.jsx";
import Testimonials from "./Testimonials.jsx";
import HowItWorks from "./HowItWorks.jsx";
import Faq5 from "./faq-5.jsx";
import Results90 from "./Results90.jsx";
import CtaDemo from "./CtaDemo.jsx";
import Footer8 from "./footer-8.jsx";

export default function Navigation9() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const scrollRef = useRef(null);
  const lastY = useRef(0);
  const links = ["Products", "Platform", "Pricing", "Company"];

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => {
      const y = el.scrollTop;
      setScrolled(y > 8);

      // Ignore tiny scrolls to avoid jitter.
      if (Math.abs(y - lastY.current) > 6) {
        const goingDown = y > lastY.current;
        // Hide when scrolling down past the nav; always reveal on scroll up.
        setHidden(goingDown && y > 90);
        lastY.current = y;
      }
    };
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      ref={scrollRef}
      className="w-full h-screen overflow-y-auto overscroll-y-none pt-4"
    >
      <div
        className={`sticky top-4 z-[100] px-4 sm:px-6 lg:px-8 transition-transform duration-300 ease-out ${
          hidden ? "-translate-y-[150%]" : "translate-y-0"
        }`}
      >
        <div className="mx-auto w-full max-w-[1100px]">
          <motion.nav
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className={`relative min-h-[72px] py-1.5 flex items-center justify-between rounded-2xl border pl-4 pr-4 transition-[background-color,backdrop-filter,border-color,box-shadow] duration-300 ease-out ${
              scrolled
                ? "bg-white/55 backdrop-blur-xl border-white/60 shadow-[0_8px_30px_-10px_rgba(28,26,23,0.18)]"
                : "bg-transparent border-transparent shadow-none"
            }`}
          >
            <div className="flex items-center gap-8">
              <a href="#" className="flex items-center">
                <img src={logoUrl} alt="Bulba" className="h-7 w-auto" />
              </a>

              <div className="hidden md:flex items-center gap-8">
                {links.map((link) => (
                  <a
                    key={link}
                    href="#"
                    className="text-sm text-ink-soft hover:text-ink transition-colors"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button className="hidden sm:inline-flex items-center px-5 py-2.5 rounded-[10px] text-ink text-sm font-medium hover:bg-ink/5 transition-colors cursor-pointer">
                For Influencer
              </button>
              <button className="hidden sm:inline-flex items-center px-5 py-2.5 rounded-[10px] border border-line text-ink text-sm font-medium hover:bg-ink/5 transition-colors cursor-pointer">
                Login
              </button>
              <button className="hidden sm:inline-flex items-center px-5 py-2.5 rounded-[10px] bg-ink text-surface text-sm font-medium hover:bg-brand-hover transition-colors cursor-pointer">
                Book a Demo
              </button>
              <button
                onClick={() => setOpen((v) => !v)}
                className="md:hidden grid place-items-center h-10 w-10 rounded-[10px] border border-line text-ink cursor-pointer"
                aria-label="Toggle menu"
              >
                {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </motion.nav>

          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="md:hidden mt-2 rounded-2xl border border-white/60 bg-white/70 backdrop-blur-xl p-4 flex flex-col gap-1"
              >
                {links.map((l) => (
                  <a key={l} href="#" className="text-sm text-ink py-2">
                    {l}
                  </a>
                ))}
                <button className="mt-2 w-full px-4 py-2.5 rounded-[10px] bg-ink text-surface text-sm font-medium cursor-pointer">
                  Book a Demo
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <Hero />

      <SocialProof9 />

      <TopCreators />

      <Features7 />

      <BentoSection />

      <InfluencerCallout />

      <Testimonials />

      <HowItWorks />

      <Faq5 />

      <Results90 />

      <CtaDemo />

      <Footer8 />
    </div>
  );
}
