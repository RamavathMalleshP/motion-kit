import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";
import {Background, Words, fade, useEnter, useExit} from "../anim";
import {BrandProps, getBrand} from "../brands";

export type OutroProps = BrandProps & {headline: string; cta?: string; handle?: string};

export const Outro: React.FC<OutroProps> = (p) => {
  const b = getBrand(p);
  const frame = useCurrentFrame();
  const pill = useEnter(40, 14);
  const out = useExit(18);
  return (
    <AbsoluteFill style={{fontFamily: b.font, color: b.text, opacity: out}}>
      <Background brand={b} transparent={p.transparent} />
      <AbsoluteFill style={{alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 36}}>
        <Words text={p.headline} start={6} style={{fontSize: 90, fontWeight: 700, maxWidth: 1500, textAlign: "center"}} />
        {p.cta ? (
          <div
            style={{
              background: b.accent,
              color: b.bg,
              fontSize: 44,
              fontWeight: 700,
              padding: "20px 56px",
              borderRadius: 999,
              transform: `scale(${0.7 + pill * 0.3})`,
              opacity: pill,
            }}
          >
            {p.cta}
          </div>
        ) : null}
        {p.handle ? (
          <div style={{fontSize: 36, color: b.muted, opacity: fade(frame, 60, 80), letterSpacing: 3}}>{p.handle}</div>
        ) : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
