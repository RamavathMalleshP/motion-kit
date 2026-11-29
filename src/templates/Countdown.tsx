import React from "react";
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from "remotion";
import {Background} from "../anim";
import {BrandProps, getBrand} from "../brands";

type CountdownProps = BrandProps & {
  from?: number | string;
  label?: string;
};

export const Countdown: React.FC<CountdownProps> = (p) => {
  const b = getBrand(p);
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const requested = Number(p.from ?? 5);
  const from = Number.isSafeInteger(requested) && requested >= 0 ? requested : 5;
  const value = frame === durationInFrames - 1
    ? 0
    : Math.max(0, from - Math.floor((frame / durationInFrames) * (from + 1)));

  return (
    <AbsoluteFill style={{fontFamily: b.font, color: b.text}}>
      <Background brand={b} transparent={p.transparent} />
      <AbsoluteFill style={{alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 18}}>
        <div style={{fontSize: 220, fontWeight: 700, fontVariantNumeric: "tabular-nums", color: b.accent}}>
          {value}
        </div>
        {p.label ? <div style={{fontSize: 52, color: b.muted}}>{p.label}</div> : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
