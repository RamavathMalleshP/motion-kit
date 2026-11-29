// Original Motion Kit templates covering common motion-graphics categories.
import React from "react";
import {AbsoluteFill, Img, OffthreadVideo, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {Background, fade, useEnter, useExit} from "../anim";
import {getBrand} from "../brands";

type P = Record<string, any>;
const C = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
const useT = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames: dur, width, height} = useVideoConfig();
  return {frame, fps, dur, width, height};
};
const Wrap: React.FC<{p: P; children: React.ReactNode; center?: boolean; noExit?: boolean}> = ({p, children, center = true, noExit}) => {
  const b = getBrand(p);
  const out = useExit(15);
  return (
    <AbsoluteFill style={{fontFamily: b.font, color: b.text, opacity: noExit ? 1 : out}}>
      <Background brand={b} transparent={p.transparent} />
      <AbsoluteFill style={center ? {alignItems: "center", justifyContent: "center", flexDirection: "column"} : {}}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 00 + 01: Gradients & Backgrounds ---------- */
export const GRADIENTS: Record<string, string[]> = {
  dusk: ["#2b1055", "#d53369"], ocean: ["#0f2027", "#2c5364"], sunrise: ["#ff7e5f", "#feb47b"],
  forest: ["#134e5e", "#71b280"], steel: ["#bdc3c7", "#2c3e50"], ember: ["#3a0d0d", "#c94b4b"],
  mint: ["#1d976c", "#93f9b9"], royal: ["#141e30", "#243b55"], peach: ["#ed4264", "#ffedbc"],
  night: ["#0f0c29", "#302b63"], gold: ["#3e2c10", "#d4a64a"], aqua: ["#00b4db", "#0083b0"],
  candy: ["#fc5c7d", "#6a82fb"], slate: ["#232526", "#414345"], lime: ["#a8e063", "#56ab2f"],
  violet: ["#41295a", "#2f0743"], sand: ["#c2b280", "#f2e6c9"], ice: ["#e0eafc", "#cfdef3"],
};
import {MORE_GRADIENTS} from "./pack2";
Object.assign(GRADIENTS, MORE_GRADIENTS);
export const GradientBg: React.FC<P> = (p) => {
  const {frame} = useT();
  const [a, c] = GRADIENTS[p.style ?? "dusk"] ?? GRADIENTS.dusk;
  const ang = (p.angle ? Number(p.angle) : 135) + (p.animate === false ? 0 : frame * 0.3);
  return <AbsoluteFill style={{background: `linear-gradient(${ang}deg, ${p.from ?? a}, ${p.to ?? c})`}} />;
};
export const AnimatedBg: React.FC<P> = (p) => {
  const b = getBrand(p);
  const {frame, width, height} = useT();
  const s = p.style ?? "particles";
  if (s === "grid") {
    const off = (frame * 1.5) % 80;
    return <AbsoluteFill style={{background: b.bg, backgroundImage: `linear-gradient(${b.accent}55 2px, transparent 2px), linear-gradient(90deg, ${b.accent}55 2px, transparent 2px)`, backgroundSize: "80px 80px", backgroundPosition: `${off}px ${off}px`}} />;
  }
  if (s === "waves") {
    return (
      <AbsoluteFill style={{background: b.bg}}>
        <svg width={width} height={height}>
          {[0, 1, 2, 3].map((i) => {
            let d = `M 0 ${height}`;
            for (let x = 0; x <= width; x += 40) d += ` L ${x} ${height * 0.55 + i * 70 + Math.sin(x / 220 + frame / 25 + i) * 40}`;
            d += ` L ${width} ${height} Z`;
            return <path key={i} d={d} fill={b.accent} opacity={0.12 + i * 0.08} />;
          })}
        </svg>
      </AbsoluteFill>
    );
  }
  if (s === "bokeh" || s === "particles") {
    const n = s === "bokeh" ? 18 : 60;
    return (
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 50%, ${b.bg2}, ${b.bg})`}}>
        {Array.from({length: n}).map((_, i) => {
          const r = s === "bokeh" ? 40 + random(`r${i}`) * 120 : 3 + random(`r${i}`) * 5;
          const x = random(`x${i}`) * width;
          const y = (random(`y${i}`) * height - frame * (0.3 + random(`v${i}`))) % height;
          return <div key={i} style={{position: "absolute", left: x, top: (y + height) % height, width: r, height: r, borderRadius: "50%", background: b.accent, opacity: s === "bokeh" ? 0.12 : 0.5, filter: s === "bokeh" ? "blur(8px)" : undefined}} />;
        })}
      </AbsoluteFill>
    );
  }
  if (s === "stripes") {
    return <AbsoluteFill style={{background: `repeating-linear-gradient(45deg, ${b.bg}, ${b.bg} 40px, ${b.bg2} 40px, ${b.bg2} 80px)`, backgroundPosition: `${frame * 2}px 0`}} />;
  }
  if (s === "rays") {
    return <AbsoluteFill style={{background: `repeating-conic-gradient(from ${frame * 0.5}deg at 50% 50%, ${b.bg} 0deg 10deg, ${b.bg2} 10deg 20deg)`}} />;
  }
  // "glow"
  return <Background brand={b} />;
};

/* ---------- 03 + 09 + 10 + 15: Text animations ---------- */
export const TEXT_STYLES = ["letters", "typewriter", "blur", "slide-up", "scale", "wipe", "split", "wave", "glitch", "highlight", "underline", "boxed", "flip", "tracking", "stagger-lines", "neon", "outline", "gradient", "shadow-3d", "stamp"];
export const TextAnim: React.FC<P> = (p) => {
  const b = getBrand(p);
  const {frame, fps} = useT();
  const text: string = String(p.text ?? "Your text here");
  const s = p.style ?? "letters";
  const size = Number(p.size ?? 110);
  const base: React.CSSProperties = {fontSize: size, fontWeight: 700, textAlign: "center", maxWidth: 1600, lineHeight: 1.15};
  const e = spring({frame, fps, config: {damping: 200}});
  const chars = text.split("");
  let el: React.ReactNode;
  switch (s) {
    case "letters":
      el = <div style={base}>{chars.map((c, i) => { const k = spring({frame: frame - i * 2, fps, config: {damping: 14}}); return <span key={i} style={{display: "inline-block", opacity: k, transform: `translateY(${(1 - k) * 50}px)`, whiteSpace: "pre"}}>{c}</span>; })}</div>;
      break;
    case "typewriter": {
      const n = Math.floor(interpolate(frame, [5, 5 + chars.length * 2], [0, chars.length], C));
      el = <div style={{...base, fontFamily: "monospace"}}>{text.slice(0, n)}<span style={{opacity: Math.floor(frame / 15) % 2, color: b.accent}}>|</span></div>;
      break;
    }
    case "blur":
      el = <div style={{...base, filter: `blur(${(1 - e) * 30}px)`, opacity: e, transform: `scale(${1.2 - e * 0.2})`}}>{text}</div>;
      break;
    case "slide-up":
      el = <div style={{overflow: "hidden"}}><div style={{...base, transform: `translateY(${(1 - e) * 120}%)`}}>{text}</div></div>;
      break;
    case "scale": {
      const k = spring({frame, fps, config: {damping: 10}});
      el = <div style={{...base, transform: `scale(${k})`}}>{text}</div>;
      break;
    }
    case "wipe":
      el = <div style={{...base, clipPath: `inset(0 ${(1 - e) * 100}% 0 0)`}}>{text}</div>;
      break;
    case "split":
      el = (
        <div style={{position: "relative"}}>
          <div style={{...base, clipPath: "inset(0 0 50% 0)", transform: `translateX(${(1 - e) * -300}px)`}}>{text}</div>
          <div style={{...base, position: "absolute", inset: 0, clipPath: "inset(50% 0 0 0)", transform: `translateX(${(1 - e) * 300}px)`}}>{text}</div>
        </div>
      );
      break;
    case "wave":
      el = <div style={base}>{chars.map((c, i) => <span key={i} style={{display: "inline-block", whiteSpace: "pre", transform: `translateY(${Math.sin(frame / 6 - i / 2) * 18}px)`, opacity: fade(frame, i, i + 10)}}>{c}</span>)}</div>;
      break;
    case "glitch": {
      const j = frame < 25 || frame % 40 < 3;
      const dx = j ? (random(`g${frame}`) - 0.5) * 30 : 0;
      el = (
        <div style={{position: "relative"}}>
          <div style={{...base, position: "absolute", inset: 0, color: "#ff004c", transform: `translateX(${dx}px)`, opacity: j ? 0.8 : 0}}>{text}</div>
          <div style={{...base, position: "absolute", inset: 0, color: "#00e5ff", transform: `translateX(${-dx}px)`, opacity: j ? 0.8 : 0}}>{text}</div>
          <div style={{...base, position: "relative"}}>{text}</div>
        </div>
      );
      break;
    }
    case "highlight":
      el = <div style={{...base, position: "relative", padding: "0 20px", opacity: fade(frame, 0, 10)}}><div style={{position: "absolute", left: 0, bottom: "8%", height: "45%", width: `${interpolate(frame, [10, 35], [0, 100], C)}%`, background: b.accent, opacity: 0.6, zIndex: -1}} />{text}</div>;
      break;
    case "underline":
      el = <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 14}}><div style={{...base, opacity: e}}>{text}</div><div style={{height: 8, width: `${interpolate(frame, [12, 40], [0, 100], C)}%`, background: b.accent, borderRadius: 4}} /></div>;
      break;
    case "boxed":
      el = <div style={{border: `6px solid ${b.accent}`, padding: "20px 50px", clipPath: `inset(0 ${(1 - e) * 100}% 0 0)`}}><div style={base}>{text}</div></div>;
      break;
    case "flip":
      el = <div style={{perspective: 800}}><div style={{...base, transform: `rotateX(${(1 - e) * 90}deg)`, transformOrigin: "50% 100%"}}>{text}</div></div>;
      break;
    case "tracking":
      el = <div style={{...base, letterSpacing: interpolate(frame, [0, 60], [60, 4], C), opacity: e}}>{text}</div>;
      break;
    case "stagger-lines":
      el = <div style={{display: "flex", flexDirection: "column", alignItems: "center"}}>{text.split("|").map((l, i) => { const k = spring({frame: frame - i * 10, fps, config: {damping: 16}}); return <div key={i} style={{...base, opacity: k, transform: `translateX(${(1 - k) * (i % 2 ? 200 : -200)}px)`}}>{l}</div>; })}</div>;
      break;
    case "neon": {
      const flick = frame < 20 ? (random(`n${frame}`) > 0.5 ? 1 : 0.2) : 1;
      el = <div style={{...base, color: "#fff", opacity: flick, textShadow: `0 0 10px ${b.accent}, 0 0 30px ${b.accent}, 0 0 60px ${b.accent}`}}>{text}</div>;
      break;
    }
    case "outline":
      el = <div style={{...base, color: "transparent", WebkitTextStroke: `3px ${b.accent}`, opacity: e, transform: `scale(${0.9 + e * 0.1})`}}>{text}</div>;
      break;
    case "gradient":
      el = <div style={{...base, backgroundImage: `linear-gradient(90deg, ${b.accent}, ${b.text}, ${b.accent})`, backgroundSize: "200% 100%", backgroundPosition: `${frame * 2}% 0`, WebkitBackgroundClip: "text", color: "transparent", opacity: e}}>{text}</div>;
      break;
    case "shadow-3d":
      el = <div style={{...base, opacity: e, textShadow: Array.from({length: 8}).map((_, i) => `${i + 1}px ${i + 1}px 0 ${b.accent}`).join(",")}}>{text}</div>;
      break;
    case "stamp": {
      const k = spring({frame, fps, config: {damping: 8, mass: 0.6}});
      el = <div style={{...base, border: `8px solid ${b.accent}`, color: b.accent, padding: "10px 40px", textTransform: "uppercase", transform: `rotate(-8deg) scale(${3 - k * 2})`, opacity: Math.min(1, k * 2)}}>{text}</div>;
      break;
    }
    default:
      el = <div style={base}>{text}</div>;
  }
  return <Wrap p={p}>{el}{p.subtitle ? <div style={{fontSize: size * 0.38, color: b.muted, marginTop: 24, opacity: fade(frame, 25, 45), letterSpacing: 4}}>{p.subtitle}</div> : null}</Wrap>;
};

/* ---------- 05: Locations ---------- */
export const Location: React.FC<P> = (p) => {
  const b = getBrand(p);
  const {frame, fps} = useT();
  const drop = spring({frame, fps, config: {damping: 9}});
  const ring = interpolate(frame % 45, [0, 45], [0, 1]);
  const s = p.style ?? "pin";
  return (
    <Wrap p={p}>
      <div style={{display: "flex", flexDirection: s === "side" ? "row" : "column", alignItems: "center", gap: 30}}>
        <div style={{position: "relative", width: 140, height: 170}}>
          <div style={{position: "absolute", left: 70 - 60 * ring, top: 150 - 15 * ring, width: 120 * ring, height: 30 * ring, borderRadius: "50%", border: `3px solid ${b.accent}`, opacity: 1 - ring}} />
          <svg width="140" height="170" viewBox="0 0 24 30" style={{transform: `translateY(${(1 - drop) * -300}px)`}}>
            <path d="M12 0C5.4 0 0 5.2 0 11.7 0 20.5 12 30 12 30s12-9.5 12-18.3C24 5.2 18.6 0 12 0z" fill={b.accent} />
            <circle cx="12" cy="11.5" r="4.5" fill={b.bg} />
          </svg>
        </div>
        <div style={{textAlign: s === "side" ? "left" : "center"}}>
          <div style={{fontSize: 90, fontWeight: 700, opacity: fade(frame, 15, 30)}}>{p.place ?? "Hyderabad"}</div>
          {p.detail ? <div style={{fontSize: 40, color: b.muted, letterSpacing: 6, opacity: fade(frame, 25, 40), textTransform: "uppercase"}}>{p.detail}</div> : null}
          {p.coords ? <div style={{fontSize: 30, color: b.accent, fontFamily: "monospace", opacity: fade(frame, 35, 50)}}>{p.coords}</div> : null}
        </div>
      </div>
    </Wrap>
  );
};

/* ---------- 06: Time & Dates ---------- */
export const DateStamp: React.FC<P> = (p) => {
  const b = getBrand(p);
  const {frame} = useT();
  const s = p.style ?? "stamp";
  const date = String(p.date ?? "24 November 2026");
  const time = p.time ? String(p.time) : "";
  if (s === "calendar") {
    const [d, ...rest] = date.split(" ");
    const e = useEnter(0, 14);
    return (
      <Wrap p={p}>
        <div style={{width: 380, borderRadius: 24, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,.4)", transform: `scale(${e})`}}>
          <div style={{background: b.accent, color: b.bg, fontSize: 44, fontWeight: 700, textAlign: "center", padding: 18}}>{rest.join(" ")}</div>
          <div style={{background: "#fff", color: "#111", fontSize: 200, fontWeight: 700, textAlign: "center", lineHeight: 1.2}}>{d}</div>
        </div>
        {time ? <div style={{fontSize: 50, marginTop: 30, opacity: fade(frame, 20, 35)}}>{time}</div> : null}
      </Wrap>
    );
  }
  if (s === "digital") {
    return <Wrap p={p}><div style={{fontFamily: "monospace", fontSize: 150, color: b.accent, textShadow: `0 0 20px ${b.accent}`, opacity: fade(frame, 0, 10)}}>{time || "09:41"}</div><div style={{fontSize: 46, color: b.muted, letterSpacing: 8, opacity: fade(frame, 12, 25)}}>{date.toUpperCase()}</div></Wrap>;
  }
  if (s === "clock") {
    const [h, m] = (time || "10:10").split(":").map(Number);
    const sweep = interpolate(frame, [0, 40], [0, 1], C);
    const ha = ((h % 12) + m / 60) * 30 * sweep, ma = m * 6 * sweep;
    return (
      <Wrap p={p}>
        <svg width="360" height="360" viewBox="-100 -100 200 200">
          <circle r="92" fill="none" stroke={b.accent} strokeWidth="6" />
          {Array.from({length: 12}).map((_, i) => <line key={i} x1="0" y1="-80" x2="0" y2="-70" stroke={b.text} strokeWidth="4" transform={`rotate(${i * 30})`} />)}
          <line x1="0" y1="0" x2="0" y2="-45" stroke={b.text} strokeWidth="7" strokeLinecap="round" transform={`rotate(${ha})`} />
          <line x1="0" y1="0" x2="0" y2="-68" stroke={b.accent} strokeWidth="4" strokeLinecap="round" transform={`rotate(${ma})`} />
        </svg>
        <div style={{fontSize: 50, marginTop: 20, opacity: fade(frame, 20, 35)}}>{date}</div>
      </Wrap>
    );
  }
  if (s === "flip") {
    return <Wrap p={p}><div style={{display: "flex", gap: 16}}>{date.split(" ").map((part, i) => { const k = interpolate(frame, [i * 8, i * 8 + 15], [90, 0], C); return <div key={i} style={{background: b.bg2, padding: "20px 34px", borderRadius: 14, fontSize: 90, fontWeight: 700, transform: `perspective(600px) rotateX(${k}deg)`}}>{part}</div>; })}</div></Wrap>;
  }
  // stamp
  return <Wrap p={p}><div style={{fontSize: 40, color: b.accent, letterSpacing: 10, opacity: fade(frame, 0, 12)}}>{time || "DATE"}</div><div style={{fontSize: 110, fontWeight: 700, clipPath: `inset(0 ${interpolate(frame, [8, 35], [100, 0], C)}% 0 0)`}}>{date}</div></Wrap>;
};

/* ---------- 08 + 13: Call to action & Social ---------- */
export const SocialFollow: React.FC<P> = (p) => {
  const b = getBrand(p);
  const {frame, fps} = useT();
  const s = p.style ?? "pill";
  const k = spring({frame, fps, config: {damping: 12}});
  const platform = String(p.platform ?? "YouTube");
  const handle = String(p.handle ?? "@yourhandle");
  const badge = (
    <div style={{width: 110, height: 110, borderRadius: s === "square" ? 24 : "50%", background: b.accent, color: b.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 60, fontWeight: 700}}>
      {p.iconSrc ? <Img src={staticFile(p.iconSrc)} style={{width: 70, height: 70, objectFit: "contain"}} /> : platform.slice(0, 1)}
    </div>
  );
  if (s === "stack") {
    const list = String(p.handles ?? `YouTube ${handle}|Instagram ${handle}|X ${handle}`).split("|");
    return <Wrap p={p}><div style={{display: "flex", flexDirection: "column", gap: 28}}>{list.map((l, i) => { const q = spring({frame: frame - i * 8, fps, config: {damping: 14}}); const [pl, ...h] = l.split(" "); return <div key={i} style={{display: "flex", alignItems: "center", gap: 28, opacity: q, transform: `translateX(${(1 - q) * -200}px)`}}><div style={{width: 80, height: 80, borderRadius: "50%", background: b.accent, color: b.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 42, fontWeight: 700}}>{pl.slice(0, 1)}</div><div style={{fontSize: 56, fontWeight: 600}}>{h.join(" ")}</div></div>; })}</div></Wrap>;
  }
  return (
    <Wrap p={p}>
      <div style={{display: "flex", alignItems: "center", gap: 30, background: s === "card" ? b.bg2 : `${b.bg}ee`, padding: s === "card" ? "40px 60px" : "20px 60px 20px 20px", borderRadius: s === "card" ? 30 : 999, transform: `scale(${k})`, boxShadow: "0 20px 50px rgba(0,0,0,.35)"}}>
        {badge}
        <div>
          <div style={{fontSize: 34, color: b.muted, letterSpacing: 4, textTransform: "uppercase", opacity: fade(frame, 10, 22)}}>{p.label ?? `Follow on ${platform}`}</div>
          <div style={{fontSize: 64, fontWeight: 700, opacity: fade(frame, 14, 26)}}>{handle}</div>
        </div>
      </div>
    </Wrap>
  );
};
export const CallToAction: React.FC<P> = (p) => {
  const b = getBrand(p);
  const {frame, fps} = useT();
  const s = p.style ?? "button";
  const k = spring({frame, fps, config: {damping: 11}});
  const pulse = 1 + Math.sin(frame / 6) * 0.03 * fade(frame, 20, 30);
  const text = String(p.text ?? "Link in description");
  if (s === "banner") return <Wrap p={p}><div style={{background: b.accent, color: b.bg, width: "100%", textAlign: "center", fontSize: 80, fontWeight: 700, padding: "40px 0", transform: `scaleY(${k})`}}>{text}</div></Wrap>;
  if (s === "arrow-down") return <Wrap p={p}><div style={{fontSize: 70, fontWeight: 700, opacity: k}}>{text}</div><svg width="120" height="120" viewBox="0 0 24 24" style={{transform: `translateY(${Math.sin(frame / 5) * 20}px)`, marginTop: 20}}><path d="M12 4v14M5 11l7 7 7-7" stroke={b.accent} strokeWidth="2.5" fill="none" strokeLinecap="round" /></svg></Wrap>;
  if (s === "like") return <Wrap p={p}><div style={{display: "flex", gap: 40, transform: `scale(${k})`}}>{["👍 Like", "💬 Comment", "🔁 Share"].map((t, i) => <div key={i} style={{background: b.bg2, padding: "24px 44px", borderRadius: 20, fontSize: 54, fontWeight: 600, opacity: fade(frame, i * 8, i * 8 + 12)}}>{t}</div>)}</div></Wrap>;
  return <Wrap p={p}><div style={{background: b.accent, color: b.bg, fontSize: 70, fontWeight: 700, padding: "30px 80px", borderRadius: s === "square" ? 12 : 999, transform: `scale(${k * pulse})`, boxShadow: `0 0 ${40 * fade(frame, 20, 30)}px ${b.accent}`}}>{text}</div></Wrap>;
};

/* ---------- 11 + 12 + 19: Callouts, Arrows, Pointers ---------- */
export const Callout: React.FC<P> = (p) => {
  const b = getBrand(p);
  const {frame, width, height} = useT();
  const x = Number(p.x ?? 0.4) * width, y = Number(p.y ?? 0.55) * height;
  const s = p.style ?? "line";
  const dir = x > width / 2 ? -1 : 1;
  const ex = x + dir * 260, ey = y - 200;
  const draw = interpolate(frame, [6, 24], [0, 1], C);
  const dot = useEnter(0, 12);
  const mark = s === "circle" ? <circle cx={x} cy={y} r={70 * dot} fill="none" stroke={b.accent} strokeWidth="6" /> : s === "box" ? <rect x={x - 120} y={y - 70} width={240 * dot} height={140} fill="none" stroke={b.accent} strokeWidth="6" rx="12" /> : <circle cx={x} cy={y} r={14 * dot} fill={b.accent} />;
  const len = Math.hypot(ex - x, ey - y) + 200;
  return (
    <Wrap p={p} center={false}>
      <svg width={width} height={height} style={{position: "absolute"}}>
        {mark}
        <path d={`M ${x} ${y} L ${ex} ${ey} L ${ex + dir * 200} ${ey}`} fill="none" stroke={b.accent} strokeWidth="5" strokeDasharray={len} strokeDashoffset={len * (1 - draw)} />
      </svg>
      <div style={{position: "absolute", left: dir > 0 ? ex + 10 : undefined, right: dir < 0 ? width - ex + 10 : undefined, top: ey - 90, fontSize: 50, fontWeight: 700, opacity: fade(frame, 20, 32), textAlign: dir > 0 ? "left" : "right"}}>
        {p.text ?? "Look here"}
        {p.subtext ? <div style={{fontSize: 30, color: b.muted, fontWeight: 400}}>{p.subtext}</div> : null}
      </div>
    </Wrap>
  );
};
export const Arrow: React.FC<P> = (p) => {
  const b = getBrand(p);
  const {frame, width, height} = useT();
  const s = p.style ?? "curved";
  const x1 = Number(p.fromX ?? 0.3) * width, y1 = Number(p.fromY ?? 0.7) * height;
  const x2 = Number(p.toX ?? 0.65) * width, y2 = Number(p.toY ?? 0.35) * height;
  const draw = interpolate(frame, [0, 22], [0, 1], C);
  const mx = (x1 + x2) / 2 + (s === "curved" ? 150 : 0), my = (y1 + y2) / 2 + (s === "curved" ? 150 : 0);
  const d = s === "straight" ? `M ${x1} ${y1} L ${x2} ${y2}` : `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`;
  const ang = Math.atan2(y2 - (s === "straight" ? y1 : my), x2 - (s === "straight" ? x1 : mx)) * 180 / Math.PI;
  const head = fade(frame, 18, 24);
  return (
    <Wrap p={p} center={false}>
      <svg width={width} height={height} style={{position: "absolute"}}>
        <path d={d} fill="none" stroke={b.accent} strokeWidth="10" strokeLinecap="round" pathLength={1} strokeDasharray={s === "dashed" ? "0.03 0.02" : "1"} strokeDashoffset={s === "dashed" ? 0 : 1 - draw} style={s === "dashed" ? {clipPath: `inset(0 ${(1 - draw) * 100}% 0 0)`} : undefined} />
        <g transform={`translate(${x2} ${y2}) rotate(${ang})`} opacity={head}><path d="M 0 0 L -40 -22 L -40 22 Z" fill={b.accent} /></g>
      </svg>
      {p.text ? <div style={{position: "absolute", left: x1 - 200, top: y1 + 30, width: 400, textAlign: "center", fontSize: 46, fontWeight: 700, opacity: fade(frame, 10, 22)}}>{p.text}</div> : null}
    </Wrap>
  );
};
export const Pointer: React.FC<P> = (p) => {
  const b = getBrand(p);
  const {frame, width, height} = useT();
  const s = p.style ?? "cursor";
  const tx = Number(p.x ?? 0.5) * width, ty = Number(p.y ?? 0.5) * height;
  const px = interpolate(frame, [0, 30], [width * 0.85, tx], {...C, easing: (t) => 1 - Math.pow(1 - t, 3)});
  const py = interpolate(frame, [0, 30], [height * 0.9, ty], {...C, easing: (t) => 1 - Math.pow(1 - t, 3)});
  const clk = interpolate(frame, [32, 55], [0, 1], C);
  const press = frame > 30 && frame < 38 ? 0.85 : 1;
  const icon = s === "hand" ? (
    <svg width="90" height="90" viewBox="0 0 24 24"><path d="M9 11V4.5a1.5 1.5 0 013 0V10h.5V8.5a1.5 1.5 0 013 0V10h.5V9.5a1.5 1.5 0 013 0V15c0 4-2.5 7-6.5 7S7 19.5 5.5 17L3.8 13.6a1.4 1.4 0 012.4-1.4L9 15z" fill="#fff" stroke="#000" strokeWidth="1" /></svg>
  ) : s === "dot" ? <div style={{width: 50, height: 50, borderRadius: "50%", background: b.accent, border: "4px solid #fff", transform: "translate(-25px,-25px)"}} /> : (
    <svg width="80" height="80" viewBox="0 0 24 24"><path d="M4 2 L4 19 L8.5 15 L11.5 22 L14 21 L11 14 L17 14 Z" fill="#fff" stroke="#000" strokeWidth="1.2" /></svg>
  );
  return (
    <Wrap p={p} center={false}>
      <div style={{position: "absolute", left: tx - 80 * clk, top: ty - 80 * clk, width: 160 * clk, height: 160 * clk, borderRadius: "50%", border: `5px solid ${b.accent}`, opacity: frame > 31 ? 1 - clk : 0}} />
      <div style={{position: "absolute", left: px - (s === "hand" ? 30 : 0), top: py, transform: `scale(${press})`, transformOrigin: "0 0"}}>{icon}</div>
    </Wrap>
  );
};

/* ---------- 14: Infographics ---------- */
export const Infographic: React.FC<P> = (p) => {
  const b = getBrand(p);
  const {frame, fps, dur} = useT();
  const s = p.style ?? "ring";
  const value = Number(p.value ?? 72);
  const t = interpolate(frame, [8, Math.min(dur - 20, 60)], [0, 1], {...C, easing: (x) => 1 - Math.pow(1 - x, 3)});
  const label = p.label ? <div style={{fontSize: 46, color: b.muted, marginTop: 24, opacity: fade(frame, 15, 30), letterSpacing: 3}}>{p.label}</div> : null;
  if (s === "ring" || s === "donut") {
    const r = 150, c = 2 * Math.PI * r;
    return <Wrap p={p}><div style={{position: "relative", width: 380, height: 380}}><svg width="380" height="380" viewBox="0 0 380 380" style={{transform: "rotate(-90deg)"}}><circle cx="190" cy="190" r={r} fill="none" stroke={b.bg2} strokeWidth={s === "donut" ? 60 : 26} /><circle cx="190" cy="190" r={r} fill="none" stroke={b.accent} strokeWidth={s === "donut" ? 60 : 26} strokeLinecap={s === "donut" ? "butt" : "round"} strokeDasharray={c} strokeDashoffset={c * (1 - (value / 100) * t)} /></svg><div style={{position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 100, fontWeight: 700}}>{Math.round(value * t)}%</div></div>{label}</Wrap>;
  }
  if (s === "progress") {
    return <Wrap p={p}><div style={{width: 1200}}><div style={{display: "flex", justifyContent: "space-between", fontSize: 54, fontWeight: 700, marginBottom: 20}}><span>{p.title ?? "Progress"}</span><span style={{color: b.accent}}>{Math.round(value * t)}%</span></div><div style={{height: 50, background: b.bg2, borderRadius: 25, overflow: "hidden"}}><div style={{height: "100%", width: `${value * t}%`, background: b.accent, borderRadius: 25}} /></div></div>{label}</Wrap>;
  }
  if (s === "pie") {
    const items = String(p.items ?? "A:40,B:30,C:20,D:10").split(",").map((x) => { const [l, v] = x.split(":"); return {l, v: Number(v)}; });
    const total = items.reduce((a, x) => a + x.v, 0);
    const cols = [b.accent, b.text, b.muted, "#f4a261", "#e76f51", "#2a9d8f"];
    let acc = 0;
    const stops = items.map((it, i) => { const a0 = (acc / total) * 360 * t; acc += it.v; const a1 = (acc / total) * 360 * t; return `${cols[i % cols.length]} ${a0}deg ${a1}deg`; }).join(",");
    return <Wrap p={p}><div style={{display: "flex", alignItems: "center", gap: 90}}><div style={{width: 460, height: 460, borderRadius: "50%", background: `conic-gradient(${stops}, transparent ${360 * t}deg)`}} /><div style={{display: "flex", flexDirection: "column", gap: 22}}>{items.map((it, i) => <div key={i} style={{display: "flex", alignItems: "center", gap: 20, fontSize: 48, opacity: fade(frame, 10 + i * 6, 22 + i * 6)}}><div style={{width: 36, height: 36, borderRadius: 8, background: cols[i % cols.length]}} />{it.l} <b style={{color: b.accent}}>{it.v}</b></div>)}</div></div></Wrap>;
  }
  if (s === "line") {
    const vals = String(p.items ?? "10,25,18,40,32,60,75").split(",").map(Number);
    const W = 1300, H = 560, max = Math.max(...vals);
    const pts = vals.map((v, i) => [(i / (vals.length - 1)) * W, H - (v / max) * H]);
    const d = pts.map((q, i) => `${i ? "L" : "M"} ${q[0]} ${q[1]}`).join(" ");
    return <Wrap p={p}>{p.title ? <div style={{fontSize: 64, fontWeight: 700, marginBottom: 40}}>{p.title}</div> : null}<svg width={W + 40} height={H + 40} viewBox={`-20 -20 ${W + 40} ${H + 40}`}><path d={`${d} L ${W} ${H} L 0 ${H} Z`} fill={b.accent} opacity={0.15 * t} /><path d={d} fill="none" stroke={b.accent} strokeWidth="8" strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - t} />{pts.map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r={12} fill={b.text} opacity={t > i / (vals.length - 1) ? 1 : 0} />)}</svg></Wrap>;
  }
  if (s === "compare") {
    const [l1, l2] = String(p.labels ?? "Before|After").split("|");
    const [v1, v2] = String(p.items ?? "35,85").split(",").map(Number);
    return <Wrap p={p}><div style={{display: "flex", gap: 120, alignItems: "flex-end", height: 600}}>{[[l1, v1], [l2, v2]].map(([l, v], i) => <div key={i} style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 16}}><div style={{fontSize: 70, fontWeight: 700, color: i ? b.accent : b.muted}}>{Math.round(Number(v) * t)}{p.suffix ?? "%"}</div><div style={{width: 260, height: (Number(v) / 100) * 450 * t, background: i ? b.accent : b.bg2, borderRadius: "16px 16px 0 0"}} /><div style={{fontSize: 46}}>{l}</div></div>)}</div></Wrap>;
  }
  if (s === "icons") {
    const n = Number(p.count ?? 10), on = Math.round((value / 100) * n);
    return <Wrap p={p}><div style={{display: "flex", gap: 24}}>{Array.from({length: n}).map((_, i) => { const k = spring({frame: frame - i * 3, fps, config: {damping: 12}}); return <svg key={i} width="110" height="150" viewBox="0 0 24 32" style={{transform: `scale(${k})`}}><circle cx="12" cy="6" r="5" fill={i < on ? b.accent : b.bg2} /><path d="M3 30v-12a5 5 0 015-5h8a5 5 0 015 5v12z" fill={i < on ? b.accent : b.bg2} /></svg>; })}</div><div style={{fontSize: 60, fontWeight: 700, marginTop: 30, opacity: fade(frame, 25, 40)}}>{on} in {n}</div>{label}</Wrap>;
  }
  // steps / timeline
  const steps = String(p.items ?? "Plan|Build|Test|Launch").split("|");
  return <Wrap p={p}><div style={{display: "flex", alignItems: "flex-start", gap: 0, width: 1500}}>{steps.map((st, i) => { const k = spring({frame: frame - i * 10, fps, config: {damping: 14}}); return <div key={i} style={{flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 20, position: "relative"}}>{i < steps.length - 1 ? <div style={{position: "absolute", top: 50, left: "50%", height: 6, width: `${100 * interpolate(frame, [i * 10 + 8, i * 10 + 20], [0, 1], C)}%`, background: b.accent}} /> : null}<div style={{width: 100, height: 100, borderRadius: "50%", background: b.accent, color: b.bg, fontSize: 50, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${k})`, zIndex: 1}}>{i + 1}</div><div style={{fontSize: 44, fontWeight: 600, opacity: k, textAlign: "center"}}>{st}</div></div>; })}</div></Wrap>;
};

/* ---------- 16: Icons ---------- */
const ICONS: Record<string, string> = {
  check: "M5 13l4 4L19 7", cross: "M6 6l12 12M18 6L6 18", star: "M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21l1.5-7L2 9.3l7-.8z",
  heart: "M12 21s-8-5.3-8-11.2A4.8 4.8 0 0112 6.4a4.8 4.8 0 018 3.4C20 15.7 12 21 12 21z", play: "M8 5v14l11-7z", bell: "M6 17V11a6 6 0 0112 0v6l2 2H4zM10 21h4",
  bulb: "M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9V16h7v-2.1A6 6 0 0012 3z", warning: "M12 3l10 18H2zM12 10v5M12 18v.5", clock: "M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 3",
  pin: "M12 2a7 7 0 00-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 00-7-7zM12 7a2 2 0 100 4 2 2 0 000-4z", money: "M3 7h18v10H3zM12 9a3 3 0 100 6 3 3 0 000-6z", brain: "M9 4a3 3 0 00-3 3 3 3 0 00-2 5 3 3 0 002 5 3 3 0 003 3h1V4zM15 4a3 3 0 013 3 3 3 0 012 5 3 3 0 01-2 5 3 3 0 01-3 3h-1V4z",
};
export const IconPop: React.FC<P> = (p) => {
  const b = getBrand(p);
  const {frame, fps} = useT();
  const k = spring({frame, fps, config: {damping: 8}});
  const name = String(p.icon ?? "check");
  const s = p.style ?? "circle";
  const filled = ["star", "heart", "play"].includes(name);
  const svg = <svg width="200" height="200" viewBox="0 0 24 24"><path d={ICONS[name] ?? ICONS.check} fill={filled ? (s === "plain" ? b.accent : b.bg) : "none"} stroke={s === "plain" ? b.accent : b.bg} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - interpolate(frame, [6, 26], [0, 1], C)} /></svg>;
  return (
    <Wrap p={p}>
      <div style={{width: 320, height: 320, borderRadius: s === "square" ? 60 : "50%", background: s === "plain" ? "transparent" : b.accent, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${k}) rotate(${(1 - k) * -40}deg)`, boxShadow: s === "plain" ? undefined : `0 0 60px ${b.accent}66`}}>{p.iconSrc ? <Img src={staticFile(p.iconSrc)} style={{width: 200, height: 200, objectFit: "contain"}} /> : svg}</div>
      {p.text ? <div style={{fontSize: 64, fontWeight: 700, marginTop: 40, opacity: fade(frame, 15, 28)}}>{p.text}</div> : null}
    </Wrap>
  );
};
export const ICON_NAMES = Object.keys(ICONS);

/* ---------- 17: Miscellaneous ---------- */
export const Checklist: React.FC<P> = (p) => {
  const b = getBrand(p);
  const {frame, fps} = useT();
  const items = String(p.items ?? "Wake early|Read 10 pages|Walk 20 minutes").split("|");
  const s = p.style ?? "check";
  return (
    <Wrap p={p}>
      {p.title ? <div style={{fontSize: 76, fontWeight: 700, marginBottom: 50, opacity: fade(frame, 0, 12)}}>{p.title}</div> : null}
      <div style={{display: "flex", flexDirection: "column", gap: 34}}>
        {items.map((it, i) => {
          const k = spring({frame: frame - 10 - i * 14, fps, config: {damping: 15}});
          const tick = interpolate(frame, [18 + i * 14, 30 + i * 14], [0, 1], C);
          return (
            <div key={i} style={{display: "flex", alignItems: "center", gap: 34, opacity: k, transform: `translateX(${(1 - k) * -120}px)`}}>
              <div style={{width: 76, height: 76, borderRadius: s === "number" ? "50%" : 14, border: `5px solid ${b.accent}`, background: s === "number" ? b.accent : "transparent", color: b.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, fontWeight: 700}}>
                {s === "number" ? i + 1 : <svg width="50" height="50" viewBox="0 0 24 24"><path d={s === "cross" ? ICONS.cross : ICONS.check} stroke={b.accent} strokeWidth="3.5" fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - tick} /></svg>}
              </div>
              <div style={{fontSize: 60, fontWeight: 600, textDecoration: s === "cross" && tick > 0.9 ? "line-through" : "none", opacity: s === "cross" ? 1 - tick * 0.4 : 1}}>{it}</div>
            </div>
          );
        })}
      </div>
    </Wrap>
  );
};
export const Highlight: React.FC<P> = (p) => {
  const b = getBrand(p);
  const {frame, width, height} = useT();
  const x = Number(p.x ?? 0.35) * width, y = Number(p.y ?? 0.35) * height, w = Number(p.w ?? 0.3) * width, h = Number(p.h ?? 0.25) * height;
  const s = p.style ?? "spotlight";
  const e = useEnter(0);
  if (s === "spotlight") return <AbsoluteFill><AbsoluteFill style={{background: `radial-gradient(ellipse ${w * 0.7}px ${h * 0.7}px at ${x + w / 2}px ${y + h / 2}px, transparent 98%, rgba(0,0,0,${0.7 * e}) 100%)`}} /></AbsoluteFill>;
  if (s === "zoom-box") return <AbsoluteFill><div style={{position: "absolute", left: x, top: y, width: w, height: h, border: `6px solid ${b.accent}`, borderRadius: 16, transform: `scale(${1.4 - e * 0.4})`, opacity: e, boxShadow: `0 0 0 4000px rgba(0,0,0,${0.5 * e})`}} /></AbsoluteFill>;
  return <AbsoluteFill><div style={{position: "absolute", left: x, top: y, width: w, height: h, border: `6px solid ${b.accent}`, borderRadius: 16, clipPath: `inset(0 ${(1 - e) * 100}% 0 0)`}} />{p.text ? <div style={{position: "absolute", left: x, top: y + h + 16, fontFamily: b.font, color: b.text, fontSize: 44, fontWeight: 700, background: b.accent, padding: "6px 20px", borderRadius: 8, opacity: fade(frame, 15, 25)}}>{p.text}</div> : null}</AbsoluteFill>;
};

/* ---------- 18: Timers ---------- */
export const Timer: React.FC<P> = (p) => {
  const b = getBrand(p);
  const {frame, fps, dur} = useT();
  const s = p.style ?? "ring";
  const total = Number(p.seconds ?? Math.round(dur / fps));
  const left = Math.max(0, total - frame / fps);
  const show = Math.ceil(left);
  const mm = String(Math.floor(show / 60)).padStart(2, "0"), ss = String(show % 60).padStart(2, "0");
  if (s === "bar") return <Wrap p={p} noExit><div style={{fontSize: 140, fontWeight: 700, fontVariantNumeric: "tabular-nums"}}>{mm}:{ss}</div><div style={{width: 1200, height: 30, background: b.bg2, borderRadius: 15, marginTop: 30}}><div style={{width: `${(left / total) * 100}%`, height: "100%", background: b.accent, borderRadius: 15}} /></div></Wrap>;
  if (s === "big") { const pop = 1 + 0.2 * (1 - ((frame % fps) / fps)); return <Wrap p={p} noExit><div style={{fontSize: 400, fontWeight: 700, color: b.accent, transform: `scale(${pop})`}}>{show}</div></Wrap>; }
  if (s === "flip") return <Wrap p={p} noExit><div style={{display: "flex", gap: 20}}>{(mm + ss).split("").map((d, i) => <div key={i} style={{background: b.bg2, borderRadius: 16, fontSize: 180, fontWeight: 700, width: 170, textAlign: "center", marginRight: i === 1 ? 40 : 0, fontVariantNumeric: "tabular-nums"}}>{d}</div>)}</div></Wrap>;
  const r = 200, c = 2 * Math.PI * r;
  return <Wrap p={p} noExit><div style={{position: "relative", width: 460, height: 460}}><svg width="460" height="460" style={{transform: "rotate(-90deg)"}}><circle cx="230" cy="230" r={r} fill="none" stroke={b.bg2} strokeWidth="24" /><circle cx="230" cy="230" r={r} fill="none" stroke={b.accent} strokeWidth="24" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - left / total)} /></svg><div style={{position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 130, fontWeight: 700, fontVariantNumeric: "tabular-nums"}}>{total >= 60 ? `${mm}:${ss}` : show}</div></div>{p.label ? <div style={{fontSize: 50, color: b.muted, marginTop: 30}}>{p.label}</div> : null}</Wrap>;
};

/* ---------- Effects (apply to your own video with --videoSrc, or as overlay) ---------- */
export const EFFECT_STYLES = ["vignette", "grain", "light-leak", "zoom-punch", "shake", "letterbox", "flash", "blur-in", "vhs", "black-white", "warm", "cool"];
export const Effect: React.FC<P> = (p) => {
  const {frame, dur, width, height} = useT();
  const s = p.style ?? "vignette";
  const filters: Record<string, string> = {"black-white": "grayscale(1) contrast(1.1)", warm: "sepia(.35) saturate(1.2)", cool: "hue-rotate(15deg) saturate(.9) brightness(1.05)", vhs: "saturate(1.4) contrast(1.1)"};
  let tf = "";
  if (s === "zoom-punch") tf = `scale(${1 + 0.12 * Math.max(0, 1 - Math.abs(frame - 10) / 10)})`;
  if (s === "shake") { const a = frame < 20 ? 18 * (1 - frame / 20) : 0; tf = `translate(${(random(`sx${frame}`) - 0.5) * a}px, ${(random(`sy${frame}`) - 0.5) * a}px) scale(1.04)`; }
  const blur = s === "blur-in" ? interpolate(frame, [0, 20], [30, 0], C) : 0;
  const media = p.videoSrc ? <OffthreadVideo src={staticFile(p.videoSrc)} muted={p.muted === true || p.muted === "true"} style={{width: "100%", height: "100%", objectFit: "cover"}} /> : p.imageSrc ? <Img src={staticFile(p.imageSrc)} style={{width: "100%", height: "100%", objectFit: "cover"}} /> : null;
  return (
    <AbsoluteFill style={{background: media ? "#000" : undefined}}>
      {media ? <AbsoluteFill style={{transform: tf, filter: `${filters[s] ?? ""} ${blur ? `blur(${blur}px)` : ""}`}}>{media}</AbsoluteFill> : null}
      {s === "vignette" ? <AbsoluteFill style={{background: "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,.75) 100%)"}} /> : null}
      {s === "grain" || s === "vhs" ? <AbsoluteFill style={{opacity: 0.18, mixBlendMode: "overlay"}}><svg width={width} height={height}><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" seed={frame % 50} /></filter><rect width="100%" height="100%" filter="url(#n)" /></svg></AbsoluteFill> : null}
      {s === "vhs" ? <AbsoluteFill style={{background: "repeating-linear-gradient(0deg, rgba(0,0,0,.15) 0 2px, transparent 2px 4px)"}} /> : null}
      {s === "light-leak" ? <AbsoluteFill style={{mixBlendMode: "screen", opacity: 0.7 * Math.sin((frame / dur) * Math.PI), background: `radial-gradient(circle at ${20 + (frame / dur) * 60}% 30%, #ff9a3c, transparent 45%), radial-gradient(circle at ${80 - (frame / dur) * 50}% 80%, #ff3c6f, transparent 40%)`}} /> : null}
      {s === "letterbox" ? <><div style={{position: "absolute", top: 0, left: 0, right: 0, height: interpolate(frame, [0, 15], [0, height * 0.12], C), background: "#000"}} /><div style={{position: "absolute", bottom: 0, left: 0, right: 0, height: interpolate(frame, [0, 15], [0, height * 0.12], C), background: "#000"}} /></> : null}
      {s === "flash" ? <AbsoluteFill style={{background: "#fff", opacity: interpolate(frame, [0, 3, 12], [0, 1, 0], C)}} /> : null}
    </AbsoluteFill>
  );
};
