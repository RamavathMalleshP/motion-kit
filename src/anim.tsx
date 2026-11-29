import React from "react";
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import type {Brand} from "./brands";

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

/** 0 -> 1 smooth entrance starting at `delay` frames. */
export const useEnter = (delay = 0, damping = 200) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - delay, fps, config: {damping}});
};

/** 1 -> 0 fade at the end of the clip. */
export const useExit = (frames = 15) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  return interpolate(frame, [durationInFrames - frames, durationInFrames], [1, 0], clamp);
};

export const fade = (frame: number, from: number, to: number) =>
  interpolate(frame, [from, to], [0, 1], clamp);

/** Solid brand background with slow drifting glows. Skipped when transparent. */
export const Background: React.FC<{brand: Brand; transparent?: boolean}> = ({brand, transparent}) => {
  const frame = useCurrentFrame();
  if (transparent) return null;
  if (brand.bgImage) {
    return (
      <AbsoluteFill>
        <Img src={staticFile(brand.bgImage)} style={{width: "100%", height: "100%", objectFit: "cover"}} />
      </AbsoluteFill>
    );
  }
  const x = 50 + Math.sin(frame / 55) * 12;
  const y = 50 + Math.cos(frame / 70) * 10;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at ${x}% ${y}%, ${brand.bg2} 0%, ${brand.bg} 70%)`,
      }}
    />
  );
};

/** Word-by-word staggered reveal. */
export const Words: React.FC<{
  text: string;
  start?: number;
  stagger?: number;
  style?: React.CSSProperties;
}> = ({text, start = 0, stagger = 4, style}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <div style={{display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0 0.3em", ...style}}>
      {text.split(" ").map((w, i) => {
        const s = spring({frame: frame - start - i * stagger, fps, config: {damping: 18}});
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity: s,
              transform: `translateY(${(1 - s) * 40}px)`,
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};
