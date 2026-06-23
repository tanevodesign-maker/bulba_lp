import React, { useMemo } from "react";

const cx = (...classes) => classes.filter(Boolean).join(" ");

export default function Circles({
  rows = [
    [
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    ],
    [
      "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop",
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    ],
    [
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop",
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop",
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
    ],
  ],
  circleSize = 64,
  baseRadius = 120,
  orbitGap = 100,
  rotationDuration = 20,
  rowDelay = 0.5,
  direction = "clockwise",
  alternateDirection = false,
  fadeMode = "none",
  fadeBlur = false,
  showPaths = true,
  animate = true,
  animationDuration = 0.6,
  animationStagger = 0.15,
  staggerScaleFactor = 0,
  className,
}) {
  const stableRows = useMemo(() => rows.map((row) => [...row]), [rows]);

  const n = stableRows.length;
  const maxRadius = baseRadius + (n - 1) * orbitGap;
  const containerSize = (maxRadius + circleSize) * 2;

  const targetOpacity = (i) => {
    if (n <= 1 || fadeMode === "none") return 1;
    return fadeMode === "in"
      ? 0.2 + (i / (n - 1)) * 0.8
      : 0.2 + ((n - i - 1) / (n - 1)) * 0.8;
  };

  const targetBlurPx = (i) => {
    if (!(fadeBlur && fadeMode !== "none") || n <= 1) return "0px";
    return fadeMode === "in"
      ? `${((n - i - 1) / (n - 1)) * 8}px`
      : `${(i / (n - 1)) * 8}px`;
  };

  const blurFilter = (i) => {
    if (!(fadeBlur && fadeMode !== "none") || n <= 1) return "none";
    return `blur(${targetBlurPx(i).replace("px", "")}px)`;
  };

  const css = `
    @keyframes circles-container-fade-in {
      0% { opacity: 0; }
      100% { opacity: 1; }
    }
    @keyframes circles-path-entrance {
      0% { opacity: 0; stroke-dashoffset: 100; }
      100% { opacity: 0.5; stroke-dashoffset: 0; }
    }
    ${stableRows
      .map(
        (_, i) => `
      @keyframes circles-orbit-${i} {
        from { transform: translate(-50%, -50%) rotate(0deg); }
        to { transform: translate(-50%, -50%) rotate(360deg); }
      }
      @keyframes circles-counter-orbit-${i} {
        0% {
          transform: rotate(calc(-1 * var(--item-angle))) scale(1);
          opacity: ${targetOpacity(i)};
          filter: ${blurFilter(i)};
        }
        100% {
          transform: rotate(calc(-1 * var(--item-angle) - 360deg)) scale(1);
          opacity: ${targetOpacity(i)};
          filter: ${blurFilter(i)};
        }
      }
      @keyframes circles-entrance-${i} {
        0% {
          opacity: 0;
          transform: rotate(calc(-1 * var(--item-angle))) scale(0.6);
          filter: blur(10px);
        }
        60% {
          filter: ${blurFilter(i) === "none" ? "blur(0px)" : blurFilter(i)};
        }
        100% {
          opacity: ${targetOpacity(i)};
          transform: rotate(calc(-1 * var(--item-angle))) scale(1);
          filter: ${blurFilter(i) === "none" ? "blur(0px)" : blurFilter(i)};
        }
      }
    `,
      )
      .join("\n")}
  `;

  return (
    <div
      className={cx("relative", className)}
      style={{
        width: `${containerSize}px`,
        height: `${containerSize}px`,
        animation: animate
          ? "circles-container-fade-in 0.8s ease-out"
          : undefined,
      }}
    >
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        {showPaths && (
          <svg
            className="absolute left-1/2 top-1/2 pointer-events-none"
            style={{
              width: `${containerSize}px`,
              height: `${containerSize}px`,
              transform: "translate(-50%, -50%)",
            }}
          >
            {stableRows.map((_, rowIndex) => {
              const radius = baseRadius + rowIndex * orbitGap;
              return (
                <circle
                  key={rowIndex}
                  cx="50%"
                  cy="50%"
                  r={radius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray="8 8"
                  className="text-line"
                  style={{
                    opacity: 0.6,
                    animation: animate
                      ? `circles-path-entrance ${animationDuration}s ease-out ${rowIndex * animationStagger}s backwards`
                      : undefined,
                  }}
                />
              );
            })}
          </svg>
        )}

        {stableRows.map((row, rowIndex) => {
          const radius = baseRadius + rowIndex * orbitGap;
          const ringDuration = rotationDuration + rowIndex * rowDelay;

          let rowDirection = direction;
          if (alternateDirection && rowIndex % 2 === 1) {
            rowDirection =
              direction === "clockwise" ? "counterclockwise" : "clockwise";
          }
          const animationDirection =
            rowDirection === "clockwise" ? "normal" : "reverse";

          return (
            <ul
              key={rowIndex}
              className="absolute left-1/2 top-1/2 list-none p-0 m-0 rounded-full"
              style={{
                width: `${radius * 2}px`,
                height: `${radius * 2}px`,
                transform: "translate(-50%, -50%)",
                animation: `circles-orbit-${rowIndex} ${ringDuration}s linear infinite ${animationDirection}`,
              }}
            >
              {row.map((imageUrl, circleIndex) => {
                const angle = ((360 / row.length) * circleIndex - 90) % 360;
                const scaledCircleSize =
                  circleSize * (1 + rowIndex * staggerScaleFactor);

                return (
                  <li
                    key={circleIndex}
                    className="absolute block left-1/2 top-1/2"
                    style={{
                      width: `${scaledCircleSize}px`,
                      height: `${scaledCircleSize}px`,
                      margin: `-${scaledCircleSize / 2}px`,
                      transform: `rotate(${angle}deg) translateX(${radius}px)`,
                      "--item-angle": `${angle}deg`,
                      "--entrance-delay": `${rowIndex * animationStagger}s`,
                      "--target-opacity": targetOpacity(rowIndex),
                      "--target-blur": targetBlurPx(rowIndex),
                    }}
                  >
                    <div
                      className="w-full h-full rounded-full overflow-hidden shadow-lg border-2 border-white"
                      style={{
                        animation: animate
                          ? `circles-entrance-${rowIndex} ${animationDuration}s cubic-bezier(0.34, 1.56, 0.64, 1) ${rowIndex * animationStagger}s both, circles-counter-orbit-${rowIndex} ${ringDuration}s linear infinite ${rowIndex * animationStagger}s ${animationDirection}`
                          : `circles-counter-orbit-${rowIndex} ${ringDuration}s linear infinite ${animationDirection}`,
                      }}
                    >
                      <img
                        src={imageUrl}
                        alt={`Creator ${rowIndex}-${circleIndex}`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          );
        })}
      </div>
    </div>
  );
}
