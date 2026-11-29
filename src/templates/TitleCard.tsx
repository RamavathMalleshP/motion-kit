import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";
import {Background, Words, fade, useEnter, useExit} from "../anim";
import {BrandProps, getBrand} from "../brands";

export type TitleCardProps = BrandProps & {label?: string; title: string};

export const TitleCard: React.FC<TitleCardProps> = (p) => {
  const b = getBrand(p);
  const frame = useCurrentFrame();
  const bar = useEnter(0) * 220;
  const out = useExit(12);
  return (
    <AbsoluteFill style={{fontFamily: b.font, color: b.text, opacity: out}}>
      <Background brand={b} transparent={p.transparent} />
      <AbsoluteFill style={{alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 26}}>
        {p.label ? (
          <div style={{fontSize: 44, color: b.accent, opacity: fade(frame, 4, 20), letterSpacing: 10, fontWeight: 600}}>
            {p.label}
          </div>
        ) : null}
        <div style={{width: bar, height: 4, background: b.accent}} />
        <Words text={p.title} start={10} style={{fontSize: 96, fontWeight: 700, maxWidth: 1500, textAlign: "center"}} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
