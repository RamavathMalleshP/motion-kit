import React from "react";
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {Background, useExit} from "../anim";
import {BrandProps, getBrand} from "../brands";

export type ChatProps = BrandProps & {
  // Array of {text, me?} OR a string: "Hey|Are you free?|>Yes, let's go" (start with > for your own messages)
  messages?: {text: string; me?: boolean}[] | string;
  gapFrames?: number | string;
};

const parse = (m: ChatProps["messages"]) => {
  if (!m) return [];
  if (Array.isArray(m)) return m;
  return m.split("|").map((s) => (s.startsWith(">") ? {text: s.slice(1).trim(), me: true} : {text: s.trim(), me: false}));
};

export const ChatMessages: React.FC<ChatProps> = (p) => {
  const b = getBrand(p);
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const msgs = parse(p.messages);
  const gap = Number(p.gapFrames ?? 28);
  const out = useExit(15);
  return (
    <AbsoluteFill style={{fontFamily: b.font, opacity: out}}>
      <Background brand={b} transparent={p.transparent} />
      <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
        <div style={{width: 900, display: "flex", flexDirection: "column", gap: 24}}>
          {msgs.map((m, i) => {
            const s = spring({frame: frame - 10 - i * gap, fps, config: {damping: 14}});
            return (
              <div key={i} style={{display: "flex", justifyContent: m.me ? "flex-end" : "flex-start"}}>
                <div
                  style={{
                    maxWidth: 680,
                    fontSize: 44,
                    padding: "22px 36px",
                    borderRadius: m.me ? "34px 34px 8px 34px" : "34px 34px 34px 8px",
                    background: m.me ? b.accent : b.bg2,
                    color: m.me ? b.bg : b.text,
                    transform: `scale(${0.4 + s * 0.6})`,
                    transformOrigin: m.me ? "100% 100%" : "0% 100%",
                    opacity: Math.min(1, s * 1.5),
                    boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
                  }}
                >
                  {m.text}
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
