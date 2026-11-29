import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {fade, useEnter} from "../anim";
import {BrandProps, getBrand} from "../brands";

export type LowerThirdProps = BrandProps & {name: string; role?: string};

export const LowerThird: React.FC<LowerThirdProps> = (p) => {
  const b = getBrand(p);
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const inn = useEnter(0);
  const outP = interpolate(frame, [durationInFrames - 20, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const slide = (1 - inn) * -700 + outP * -700;
  const text = fade(frame, 12, 28) * (1 - outP);
  return (
    <AbsoluteFill style={{fontFamily: b.font, justifyContent: "flex-end", padding: "0 0 130px 110px"}}>
      <div style={{display: "flex", alignItems: "stretch", transform: `translateX(${slide}px)`}}>
        <div style={{width: 12, background: b.accent, borderRadius: 4}} />
        <div
          style={{
            background: `${b.bg}f2`,
            padding: "22px 44px 22px 32px",
            borderRadius: "0 10px 10px 0",
            boxShadow: "0 12px 40px rgba(0,0,0,0.35)",
          }}
        >
          <div style={{fontSize: 56, fontWeight: 700, color: b.text, opacity: text}}>{p.name}</div>
          {p.role ? (
            <div style={{fontSize: 32, color: b.accent, marginTop: 4, opacity: text, letterSpacing: 2}}>
              {p.role}
            </div>
          ) : null}
        </div>
      </div>
    </AbsoluteFill>
  );
};
