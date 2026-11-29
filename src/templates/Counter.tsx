import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {Background, fade, useExit} from "../anim";
import {BrandProps, getBrand} from "../brands";

export type CounterProps = BrandProps & {
  from?: number | string;
  to?: number | string;
  prefix?: string;
  suffix?: string;
  label?: string;
  locale?: string;
};

export const Counter: React.FC<CounterProps> = (p) => {
  const b = getBrand(p);
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const from = Number(p.from ?? 0);
  const to = Number(p.to ?? 1000);
  const end = durationInFrames - 40;
  const t = interpolate(frame, [10, end], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const eased = 1 - Math.pow(1 - t, 3);
  const value = Math.round(from + (to - from) * eased);
  const out = useExit(15);
  return (
    <AbsoluteFill style={{fontFamily: b.font, color: b.text, opacity: out}}>
      <Background brand={b} transparent={p.transparent} />
      <AbsoluteFill style={{alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 18}}>
        <div style={{fontSize: 220, fontWeight: 700, fontVariantNumeric: "tabular-nums", color: b.text}}>
          <span style={{color: b.accent}}>{p.prefix ?? ""}</span>
          {value.toLocaleString(p.locale ?? "en-US")}
          <span style={{color: b.accent}}>{p.suffix ?? ""}</span>
        </div>
        {p.label ? (
          <div style={{fontSize: 52, color: b.muted, letterSpacing: 8, textTransform: "uppercase", opacity: fade(frame, 14, 34)}}>
            {p.label}
          </div>
        ) : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
