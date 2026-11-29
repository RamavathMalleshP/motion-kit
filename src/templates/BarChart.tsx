import React from "react";
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {Background, fade, useExit} from "../anim";
import {BrandProps, getBrand} from "../brands";

export type BarChartProps = BrandProps & {
  title?: string;
  // Array of {label, value} OR a string like "Sleep:8,Work:9,Play:3"
  items?: {label: string; value: number}[] | string;
};

const parse = (items: BarChartProps["items"]) => {
  if (!items) return [];
  if (Array.isArray(items)) return items;
  return items.split(",").map((s) => {
    const [label, value] = s.split(":");
    return {label: label.trim(), value: Number(value)};
  });
};

export const BarChart: React.FC<BarChartProps> = (p) => {
  const b = getBrand(p);
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const data = parse(p.items);
  const max = Math.max(1, ...data.map((d) => d.value));
  const out = useExit(15);
  return (
    <AbsoluteFill style={{fontFamily: b.font, color: b.text, opacity: out}}>
      <Background brand={b} transparent={p.transparent} />
      <AbsoluteFill style={{padding: "100px 220px", flexDirection: "column", justifyContent: "center", gap: 40}}>
        {p.title ? (
          <div style={{fontSize: 70, fontWeight: 700, opacity: fade(frame, 0, 18), textAlign: "center"}}>{p.title}</div>
        ) : null}
        <div style={{display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 50, height: 560}}>
          {data.map((d, i) => {
            const g = spring({frame: frame - 14 - i * 7, fps, config: {damping: 20}});
            const h = (d.value / max) * 480 * g;
            return (
              <div key={i} style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 14, width: 190}}>
                <div style={{fontSize: 46, fontWeight: 700, color: b.accent, opacity: g}}>{Math.round(d.value * g)}</div>
                <div style={{width: "100%", height: h, background: `linear-gradient(${b.accent}, ${b.accent}99)`, borderRadius: "14px 14px 0 0"}} />
                <div style={{fontSize: 36, color: b.muted, textAlign: "center"}}>{d.label}</div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
