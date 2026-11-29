import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {BrandProps, getBrand} from "../brands";

export type TransitionProps = BrandProps & {bars?: number};

/** Panels sweep in, cover the screen at the midpoint, then sweep out. Always transparent behind the bars. */
export const Transition: React.FC<TransitionProps> = (p) => {
  const b = getBrand(p);
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const n = p.bars ?? 4;
  const half = durationInFrames / 2;
  return (
    <AbsoluteFill>
      {Array.from({length: n}).map((_, i) => {
        const d = (i * (half * 0.6)) / n;
        const inP = interpolate(frame, [d, d + half * 0.6], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
        const outP = interpolate(frame, [half + d, half + d + half * 0.6], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
        const x = (1 - inP) * -100 + outP * 100;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              top: `${(i * 100) / n}%`,
              height: `${100 / n + 0.2}%`,
              width: "100%",
              transform: `translateX(${x}%)`,
              background: i % 2 === 0 ? b.accent : b.bg,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
