import React from "react";
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from "remotion";
import {Background, Words, fade, useEnter, useExit} from "../anim";
import {BrandProps, getBrand} from "../brands";

export type IntroProps = BrandProps & {title: string; subtitle?: string; logoSrc?: string};

export const Intro: React.FC<IntroProps> = (p) => {
  const b = getBrand(p);
  const frame = useCurrentFrame();
  const line = useEnter(5) * 560;
  const logo = useEnter(0, 14);
  const out = useExit(15);
  const sub = fade(frame, 45, 65);
  return (
    <AbsoluteFill style={{fontFamily: b.font, color: b.text, opacity: out}}>
      <Background brand={b} transparent={p.transparent} />
      <AbsoluteFill style={{alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 28}}>
        {p.logoSrc ? (
          <Img
            src={staticFile(p.logoSrc)}
            style={{height: 150, transform: `scale(${0.6 + logo * 0.4})`, opacity: logo}}
          />
        ) : null}
        <Words text={p.title} start={12} style={{fontSize: 110, fontWeight: 700, letterSpacing: 2, maxWidth: 1500}} />
        <div style={{width: line, height: 5, background: b.accent, borderRadius: 3}} />
        {p.subtitle ? (
          <div
            style={{
              fontSize: 40,
              color: b.muted,
              opacity: sub,
              transform: `translateY(${interpolate(sub, [0, 1], [20, 0])}px)`,
              letterSpacing: 6,
              textTransform: "uppercase",
            }}
          >
            {p.subtitle}
          </div>
        ) : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
