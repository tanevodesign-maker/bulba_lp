import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect, useRef } from "react";
import { Code2, Palette, Zap, Shield } from "lucide-react";

export default function HowItWorks({ autoPlay = true, autoPlayDelay = 5000 }) {
  const [activeTab, setActiveTab] = useState(0);
  const intervalRef = useRef(null);

  // Active icon fill per card: pink, blue, green (brand palette).
  const activeColors = ["bg-[#FFB4FE]", "bg-[#4DA6FF]", "bg-[#00CA8D]"];

  const tabs = [
    {
      icon: Code2,
      title: "Developer Friendly",
      description:
        "Built with modern technologies and best practices for seamless integration.",
      features: [
        "Clean, well-documented code",
        "Comprehensive API documentation",
        "TypeScript support included",
        "Regular updates and maintenance",
      ],
    },
    {
      icon: Palette,
      title: "Fully Customizable",
      description:
        "Tailor every aspect to match your brand and design requirements perfectly.",
      features: [
        "Theme customization system",
        "CSS variables for quick changes",
        "Component composition patterns",
        "Flexible styling options",
      ],
    },
    {
      icon: Zap,
      title: "Performance First",
      description:
        "Optimized for speed with lazy loading, code splitting, and efficient rendering.",
      features: [
        "Bundle size optimization",
        "Lazy loading components",
        "Server-side rendering ready",
        "Minimal runtime overhead",
      ],
    },
  ];

  useEffect(() => {
    if (!autoPlay) return;

    const startAutoPlay = () => {
      intervalRef.current = setInterval(() => {
        setActiveTab((prev) => (prev + 1) % tabs.length);
      }, autoPlayDelay);
    };

    startAutoPlay();

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [autoPlay, autoPlayDelay, tabs.length]);

  const handleTabClick = (index) => {
    setActiveTab(index);

    if (autoPlay && intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = setInterval(() => {
        setActiveTab((prev) => (prev + 1) % tabs.length);
      }, autoPlayDelay);
    }
  };

  return (
    <section className="w-full py-16 sm:py-20 md:py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1300px] mx-auto">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center font-sans font-medium text-[#161616] text-[32px] md:text-[52px] leading-[1.1] tracking-tight mb-4"
          >
            Get Started in 3 Simple Steps
          </motion.h2>
        </div>

        {/* Tabbed Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Tab Navigation */}
          <div className="lg:col-span-4 flex flex-col justify-center gap-4">
            {tabs.map((tab, index) => {
              const Icon = tab.icon;
              const isActive = activeTab === index;

              return (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  onClick={() => handleTabClick(index)}
                  className={`w-full text-left p-4 md:p-6 rounded-2xl transition-[border-color,background-color] duration-200 flex items-start cursor-pointer ${
                    isActive ? "bg-white" : "bg-transparent"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`shrink-0 w-10 h-10 rounded-lg flex items-center justify-center transition-colors duration-200 ${
                        isActive
                          ? `${activeColors[index]} text-white`
                          : "bg-transparent text-neutral-900"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3
                        className={`text-base md:text-lg font-semibold mb-1 ${
                          isActive ? "text-neutral-900" : "text-neutral-700"
                        }`}
                      >
                        {tab.title}
                      </h3>
                      <p
                        className={`text-sm line-clamp-2 ${
                          isActive ? "text-neutral-600" : "text-neutral-500"
                        }`}
                      >
                        {tab.description}
                      </p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div className="lg:col-span-8 flex">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="rounded-3xl border border-neutral-200 bg-white p-6 md:p-8 lg:p-10 flex-1 min-h-[524px]"
              />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
