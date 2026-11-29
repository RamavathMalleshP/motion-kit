import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {Background} from "../anim";
import {BrandProps, getBrand} from "../brands";

type SocialHandlesProps = BrandProps & {
  youtube?: string;
  instagram?: string;
  x?: string;
  website?: string;
};

const platforms = [
  {key: "youtube", label: "YouTube", icon: "M3 6h18v12H3z M10 9l5 3-5 3z"},
  {key: "instagram", label: "Instagram", icon: "M3 3h18v18H3z M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M17 7h.01"},
  {key: "x", label: "X", icon: "M5 4l14 16h-4L4 4z M19 4l-6 7 M11 13l-6 7"},
  {key: "website", label: "Website", icon: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M2 12h20 M12 2c6 5 6 15 0 20-6-5-6-15 0-20z"},
] as const;

const examples = {youtube: "@yourchannel", instagram: "@yourhandle", x: "@yourhandle", website: "example.com"};

export const SocialHandles: React.FC<SocialHandlesProps> = (p) => {
  const b = getBrand(p);
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const input = platforms.map((platform) => ({...platform, value: String(p[platform.key] ?? "").trim()}));
  const supplied = input.filter(({value}) => value.length > 0);
  const rows = supplied.length ? supplied : input.map((row) => ({...row, value: examples[row.key]}));
  const stagger = Math.max(1, Math.min(10, Math.floor(durationInFrames / (rows.length + 1))));

  return (
    <AbsoluteFill style={{fontFamily: b.font, color: b.text, alignItems: "center", justifyContent: "center"}}>
      <Background brand={b} transparent={p.transparent} />
      <div style={{position: "relative", width: 1000, display: "flex", flexDirection: "column", gap: 18}}>
        {rows.map(({key, label, icon, value}, index) => {
          const start = index * stagger;
          const progress = interpolate(frame, [start, start + stagger + 2], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <div key={key} style={{display: "flex", alignItems: "center", gap: 24, padding: "16px 30px", background: b.bg, borderRadius: 12, borderLeft: `8px solid ${b.accent}`, opacity: progress, transform: `translateX(${(progress - 1) * 160}px)`}}>
              <svg aria-hidden="true" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke={b.accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{flexShrink: 0}}>
                <path d={icon} />
              </svg>
              <div style={{width: 210, flexShrink: 0, color: b.muted, fontSize: 32}}>{label}</div>
              <div style={{fontSize: 42, fontWeight: 700, minWidth: 0, overflowWrap: "anywhere"}}>{value}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
