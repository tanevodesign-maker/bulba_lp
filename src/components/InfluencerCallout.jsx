import Circles from "./circles.jsx";

const img = (id) =>
  `https://images.unsplash.com/${id}?w=160&h=160&fit=crop&crop=faces`;

const rows = [
  [
    img("photo-1535713875002-d1d0cf377fde"),
    img("photo-1494790108377-be9c29b29330"),
    img("photo-1527980965255-d3b416303d12"),
    img("photo-1438761681033-6461ffad8d80"),
  ],
  [
    img("photo-1500648767791-00dcc994a43e"),
    img("photo-1539571696357-5a69c17a67c6"),
    img("photo-1524504388940-b1c1722653e1"),
    img("photo-1517841905240-472988babdf9"),
    img("photo-1544005313-94ddf0286df2"),
    img("photo-1506794778202-cad84cf45f1d"),
  ],
  [
    img("photo-1531427186611-ecfd6d936c79"),
    img("photo-1521119989659-a83eee488004"),
    img("photo-1502685104226-ee32379fefbe"),
    img("photo-1488161628813-04466f872be2"),
    img("photo-1534528741775-53994a69daeb"),
    img("photo-1547425260-76bcadfb4f2c"),
    img("photo-1530268729831-4b0b9e170218"),
    img("photo-1463453091185-61582044d556"),
  ],
];

export default function InfluencerCallout() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-16 overflow-hidden">
      <div
        className="relative mx-auto flex h-[620px] w-full max-w-[1300px] items-center justify-center overflow-hidden"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, #000 22%, #000 78%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, #000 22%, #000 78%, transparent 100%)",
        }}
      >
        <div
          style={{
            WebkitMaskImage:
              "radial-gradient(circle, #000 45%, transparent 75%)",
            maskImage: "radial-gradient(circle, #000 45%, transparent 75%)",
          }}
        >
          <Circles
            rows={rows}
            circleSize={80}
            baseRadius={360}
            orbitGap={120}
            staggerScaleFactor={-0.15}
            showPaths
            rotationDuration={45}
            rowDelay={0.2}
            direction="clockwise"
            alternateDirection
            animate={false}
            animationDuration={0.6}
            animationStagger={0.15}
            fadeMode="none"
            fadeBlur={false}
          />
        </div>

        {/* Centered callout copy */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <h2 className="max-w-[760px] font-sans font-medium text-[#161616] text-[28px] md:text-[32px] leading-[1.1] tracking-tight">
            78% of Bulba creators outperform
            <br />
            industry ROAS, CTR, and Hook Rate
          </h2>
          <p className="mt-3 max-w-[600px] font-sans text-[16px] text-ink-soft">
            Bulba empowers influencers to monetise their creativity, while
            building portfolios and lasting brand connections.
          </p>
          <button className="pointer-events-auto mt-6 inline-flex items-center px-6 py-3 rounded-[10px] bg-ink text-surface text-sm font-medium hover:bg-brand-hover transition-colors cursor-pointer">
            Become an Influencer
          </button>
        </div>
      </div>
    </section>
  );
}
