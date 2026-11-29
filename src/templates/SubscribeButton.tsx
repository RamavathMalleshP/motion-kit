import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {Background, fade, useEnter, useExit} from "../anim";
import {BrandProps, getBrand} from "../brands";

export type SubscribeProps = BrandProps & {label?: string; doneLabel?: string};

export const SubscribeButton: React.FC<SubscribeProps> = (p) => {
  const b = getBrand(p);
  const frame = useCurrentFrame();
  const pop = useEnter(0, 12);
  const out = useExit(15);
  const click = frame >= 55;
  const press = interpolate(frame, [50, 55, 62], [1, 0.9, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const cx = interpolate(frame, [20, 52], [260, 40], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const cy = interpolate(frame, [20, 52], [200, 30], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const bell = frame > 62 ? Math.sin((frame - 62) * 0.9) * 22 * Math.max(0, 1 - (frame - 62) / 35) : 0;
  return (
    <AbsoluteFill style={{fontFamily: b.font, opacity: out}}>
      <Background brand={b} transparent={p.transparent} />
      <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
        <div style={{display: "flex", alignItems: "center", gap: 28, transform: `scale(${(0.5 + pop * 0.5) * press})`, opacity: pop}}>
          <div
            style={{
              background: click ? b.bg2 : b.accent,
              color: click ? b.text : b.bg,
              border: `4px solid ${b.accent}`,
              fontSize: 64,
              fontWeight: 700,
              padding: "26px 64px",
              borderRadius: 18,
              boxShadow: "0 14px 40px rgba(0,0,0,0.35)",
            }}
          >
            {click ? `✓ ${p.doneLabel ?? "Subscribed"}` : p.label ?? "Subscribe"}
          </div>
          <div style={{fontSize: 84, transform: `rotate(${bell}deg)`, transformOrigin: "50% 10%", opacity: fade(frame, 56, 66)}}>🔔</div>
        </div>
        <svg
          width="70"
          height="70"
          viewBox="0 0 24 24"
          style={{position: "absolute", left: `calc(50% + ${cx}px)`, top: `calc(50% + ${cy}px)`, opacity: fade(frame, 18, 26) * (frame > 90 ? 0 : 1)}}
        >
          <path d="M4 2 L4 19 L8.5 15 L11.5 22 L14 21 L11 14 L17 14 Z" fill="#fff" stroke="#000" strokeWidth="1.2" />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
