import React from "react";
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from "remotion";
import {Background, fade, useEnter, useExit} from "../anim";
import {BrandProps, getBrand} from "../brands";

export type LogoRevealProps = BrandProps & {name?: string; tagline?: string; logoSrc?: string};

export const LogoReveal: React.FC<LogoRevealProps> = (p) => {
  const b = getBrand(p);
  const frame = useCurrentFrame();
  const ring = useEnter(0, 200);
  const logo = useEnter(14, 12);
  const out = useExit(15);
  const spacing = interpolate(frame, [20, 70], [30, 6], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{fontFamily: b.font, color: b.text, opacity: out}}>
      <Background brand={b} transparent={p.transparent} />
      <AbsoluteFill style={{alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 34}}>
        <div style={{position: "relative", width: 300, height: 300, display: "flex", alignItems: "center", justifyContent: "center"}}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              border: `6px solid ${b.accent}`,
              transform: `scale(${0.2 + ring * 0.8}) rotate(${(1 - ring) * 180}deg)`,
              opacity: ring,
              borderTopColor: "transparent",
            }}
          />
          {p.logoSrc ? (
            <Img src={staticFile(p.logoSrc)} style={{height: 170, transform: `scale(${logo})`, opacity: logo}} />
          ) : (
            <div style={{fontSize: 130, fontWeight: 700, color: b.accent, transform: `scale(${logo})`, opacity: logo}}>
              {(p.name ?? "A").slice(0, 1)}
            </div>
          )}
        </div>
        {p.name ? (
          <div style={{fontSize: 78, fontWeight: 700, letterSpacing: spacing, opacity: fade(frame, 20, 40), textTransform: "uppercase"}}>
            {p.name}
          </div>
        ) : null}
        {p.tagline ? <div style={{fontSize: 36, color: b.muted, opacity: fade(frame, 50, 72), letterSpacing: 5}}>{p.tagline}</div> : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
