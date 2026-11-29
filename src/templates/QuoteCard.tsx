import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";
import {Background, Words, fade, useEnter, useExit} from "../anim";
import {BrandProps, getBrand} from "../brands";

export type QuoteCardProps = BrandProps & {quote: string; author?: string};

export const QuoteCard: React.FC<QuoteCardProps> = (p) => {
  const b = getBrand(p);
  const frame = useCurrentFrame();
  const mark = useEnter(0, 14);
  const out = useExit(18);
  const words = p.quote.split(" ").length;
  return (
    <AbsoluteFill style={{fontFamily: b.font, color: b.text, opacity: out}}>
      <Background brand={b} transparent={p.transparent} />
      <AbsoluteFill style={{alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 30, padding: "0 200px"}}>
        <div style={{fontSize: 220, lineHeight: 0.6, color: b.accent, opacity: mark, transform: `scale(${0.5 + mark * 0.5})`}}>
          &ldquo;
        </div>
        <Words text={p.quote} start={10} stagger={3} style={{fontSize: 72, fontWeight: 600, textAlign: "center", lineHeight: 1.25}} />
        {p.author ? (
          <div style={{fontSize: 38, color: b.accent, opacity: fade(frame, 10 + words * 3 + 8, 10 + words * 3 + 28), letterSpacing: 4}}>
            &mdash; {p.author}
          </div>
        ) : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
