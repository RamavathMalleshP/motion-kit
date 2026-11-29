// Motion Kit pack 2: original templates (lower thirds, intros, quotes, transitions, news, captions, mockups, lists...).
import React from "react";
import {AbsoluteFill, Img, OffthreadVideo, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {Background, Words, fade, useEnter, useExit} from "../anim";
import {getBrand} from "../brands";
import {LowerThird as ClassicLT} from "./LowerThird";
import {Intro as ClassicIntro} from "./Intro";
import {QuoteCard as ClassicQuote} from "./QuoteCard";

type P = Record<string, any>;
const C = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const useT = () => {
  const frame = useCurrentFrame();
  const v = useVideoConfig();
  return {frame, fps: v.fps, dur: v.durationInFrames, width: v.width, height: v.height};
};
/** In/out progress for overlays: 0 -> 1 in, holds, 1 -> 0 out. */
const useInOut = (inF = 18, outF = 18) => {
  const {frame, dur} = useT();
  return Math.min(interpolate(frame, [0, inF], [0, 1], {...C, easing: ease}), interpolate(frame, [dur - outF, dur], [1, 0], {...C, easing: ease}));
};
const Stage: React.FC<{p: P; children: React.ReactNode; center?: boolean}> = ({p, children, center = true}) => {
  const b = getBrand(p);
  const out = useExit(15);
  return (
    <AbsoluteFill style={{fontFamily: b.font, color: b.text, opacity: out}}>
      <Background brand={b} transparent={p.transparent} />
      <AbsoluteFill style={center ? {alignItems: "center", justifyContent: "center", flexDirection: "column"} : {}}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};
const Media: React.FC<{p: P; style?: React.CSSProperties}> = ({p, style}) =>
  p.videoSrc ? <OffthreadVideo src={staticFile(p.videoSrc)} muted style={{width: "100%", height: "100%", objectFit: "cover", ...style}} /> :
  p.imageSrc ? <Img src={staticFile(p.imageSrc)} style={{width: "100%", height: "100%", objectFit: "cover", ...style}} /> : null;

/* ================= LOWER THIRDS (13 styles) ================= */
export const LOWER_STYLES = ["classic", "underline", "pill", "boxed", "split", "minimal", "gradient", "news", "corner", "stacked", "glass", "bracket", "slash"];
export const LowerThirds: React.FC<P> = (p) => {
  const b = getBrand(p);
  const {frame} = useT();
  const k = useInOut();
  const s = p.style ?? "classic";
  if (s === "classic") return <ClassicLT {...(p as any)} />;
  const name = String(p.name ?? "Your Name");
  const role = p.role ? String(p.role) : "";
  const right = p.align === "right";
  const pos: React.CSSProperties = {position: "absolute", bottom: 130, [right ? "right" : "left"]: 110} as any;
  const t1 = fade(frame, 8, 22) * k, t2 = fade(frame, 14, 28) * k;
  const N = (st?: React.CSSProperties) => <div style={{fontSize: 58, fontWeight: 700, opacity: t1, ...st}}>{name}</div>;
  const R = (st?: React.CSSProperties) => role ? <div style={{fontSize: 32, color: b.accent, letterSpacing: 2, opacity: t2, ...st}}>{role}</div> : null;
  let el: React.ReactNode;
  switch (s) {
    case "underline": el = <div style={pos}>{N()}<div style={{height: 6, width: `${k * 100}%`, background: b.accent, margin: "8px 0"}} />{R({color: b.text})}</div>; break;
    case "pill": el = <div style={{...pos, display: "flex", alignItems: "center", gap: 22, background: `${b.bg}ee`, borderRadius: 999, padding: "14px 44px 14px 14px", transform: `scale(${k})`, transformOrigin: right ? "100% 50%" : "0 50%"}}><div style={{width: 90, height: 90, borderRadius: "50%", background: b.accent, color: b.bg, fontSize: 44, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center"}}>{p.avatarSrc ? <Img src={staticFile(p.avatarSrc)} style={{width: 90, height: 90, borderRadius: "50%", objectFit: "cover"}} /> : name.slice(0, 1)}</div><div>{N({fontSize: 46})}{R({fontSize: 28})}</div></div>; break;
    case "boxed": el = <div style={pos}><div style={{background: b.accent, color: b.bg, padding: "10px 30px", clipPath: `inset(0 ${(1 - k) * 100}% 0 0)`}}>{N({opacity: 1})}</div>{role ? <div style={{background: b.bg, padding: "8px 30px", display: "inline-block", clipPath: `inset(0 ${(1 - fade(frame, 10, 26) * k) * 100}% 0 0)`}}>{R({opacity: 1})}</div> : null}</div>; break;
    case "split": el = <div style={{...pos, display: "flex", alignItems: "stretch"}}><div style={{background: b.accent, color: b.bg, padding: "18px 30px", transform: `translateY(${(1 - k) * 200}px)`}}>{N({opacity: 1, fontSize: 50})}</div>{role ? <div style={{background: b.bg2, padding: "18px 30px", display: "flex", alignItems: "center", transform: `translateY(${(1 - fade(frame, 6, 24) * k) * -200}px)`, opacity: k}}>{R({opacity: 1})}</div> : null}</div>; break;
    case "minimal": el = <div style={{...pos, display: "flex", gap: 22, alignItems: "center"}}><div style={{width: 4, height: 110 * k, background: b.accent}} /><div>{N({fontWeight: 600})}{R({color: b.muted})}</div></div>; break;
    case "gradient": el = <div style={{...pos, background: `linear-gradient(90deg, ${b.accent}, ${b.accent}00)`, padding: "18px 160px 18px 34px", clipPath: `inset(0 ${(1 - k) * 100}% 0 0)`}}>{N({opacity: 1})}{R({opacity: 1, color: b.text})}</div>; break;
    case "news": el = <div style={{position: "absolute", left: 0, right: 0, bottom: 100, transform: `translateX(${(1 - k) * -100}%)`}}><div style={{display: "inline-block", background: b.accent, color: b.bg, fontSize: 30, fontWeight: 700, padding: "6px 30px", letterSpacing: 4}}>{p.tag ?? "LIVE"}</div><div style={{background: "#fff", color: "#111", padding: "14px 30px", fontSize: 52, fontWeight: 700}}>{name}{role ? <span style={{fontWeight: 400, color: "#555"}}>  |  {role}</span> : null}</div></div>; break;
    case "corner": el = <div style={{position: "absolute", top: 80, [right ? "right" : "left"]: 90, borderLeft: `8px solid ${b.accent}`, paddingLeft: 26, transform: `translateY(${(1 - k) * -40}px)`, opacity: k} as any}>{R({opacity: 1, textTransform: "uppercase", letterSpacing: 6})}{N({opacity: 1})}</div>; break;
    case "stacked": el = <div style={pos}>{name.split(" ").map((w, i) => { const q = interpolate(frame, [i * 5, i * 5 + 16], [0, 1], {...C, easing: ease}) * k; return <div key={i} style={{fontSize: 74, fontWeight: 800, lineHeight: 1, textTransform: "uppercase", transform: `translateX(${(1 - q) * -120}px)`, opacity: q, color: i % 2 ? b.accent : b.text}}>{w}</div>; })}{R({marginTop: 10})}</div>; break;
    case "glass": el = <div style={{...pos, background: "rgba(255,255,255,0.12)", backdropFilter: "blur(14px)", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 22, padding: "22px 40px", transform: `translateY(${(1 - k) * 60}px)`, opacity: k}}>{N({opacity: 1})}{R({opacity: 1})}</div>; break;
    case "bracket": el = <div style={{...pos, padding: "10px 36px", position: "absolute"}}><div style={{position: "absolute", left: 0, top: 0, bottom: 0, width: 26 * k, borderLeft: `5px solid ${b.accent}`, borderTop: `5px solid ${b.accent}`, borderBottom: `5px solid ${b.accent}`}} /><div style={{position: "absolute", right: 0, top: 0, bottom: 0, width: 26 * k, borderRight: `5px solid ${b.accent}`, borderTop: `5px solid ${b.accent}`, borderBottom: `5px solid ${b.accent}`}} />{N()}{R()}</div>; break;
    case "slash": el = <div style={{...pos, display: "flex", alignItems: "center"}}><div style={{width: 60, height: 120, background: b.accent, transform: `skewX(-20deg) scaleY(${k})`, marginRight: 30}} /><div>{N()}{R()}</div></div>; break;
    default: el = null;
  }
  return <AbsoluteFill style={{fontFamily: b.font, color: b.text}}>{p.transparent === false ? <Background brand={b} /> : null}{el}</AbsoluteFill>;
};

/* ================= INTROS (12 styles) ================= */
export const INTRO_STYLES = ["classic", "split-reveal", "zoom-blur", "letterbox", "curtain", "glitch", "circle", "stack", "typewriter", "light-sweep", "countdown", "shutter"];
export const Intros: React.FC<P> = (p) => {
  const b = getBrand(p);
  const {frame, fps, width, height} = useT();
  const s = p.style ?? "classic";
  if (s === "classic") return <ClassicIntro {...(p as any)} />;
  const title = String(p.title ?? b.name);
  const sub = p.subtitle ? String(p.subtitle) : "";
  const e = spring({frame: frame - 6, fps, config: {damping: 200}});
  const T: React.CSSProperties = {fontSize: 120, fontWeight: 700, textAlign: "center", maxWidth: 1600, lineHeight: 1.1};
  const Sub = sub ? <div style={{fontSize: 42, color: b.muted, letterSpacing: 8, textTransform: "uppercase", marginTop: 26, opacity: fade(frame, 40, 60)}}>{sub}</div> : null;
  const logo = p.logoSrc ? <Img src={staticFile(p.logoSrc)} style={{height: 140, marginBottom: 30, opacity: fade(frame, 0, 15)}} /> : null;
  let el: React.ReactNode;
  switch (s) {
    case "split-reveal": el = <div style={{position: "relative"}}><div style={{...T, clipPath: "inset(0 0 50% 0)", transform: `translateY(${(1 - e) * -80}px)`, opacity: e}}>{title}</div><div style={{...T, position: "absolute", inset: 0, clipPath: "inset(50% 0 0 0)", transform: `translateY(${(1 - e) * 80}px)`, opacity: e}}>{title}</div></div>; break;
    case "zoom-blur": el = <div style={{...T, transform: `scale(${3 - e * 2})`, filter: `blur(${(1 - e) * 25}px)`, opacity: e}}>{title}</div>; break;
    case "letterbox": { const bar = interpolate(frame, [0, 25], [height / 2, height * 0.3], {...C, easing: ease}); return <Stage p={p}><div style={T}>{title}</div>{Sub}<div style={{position: "absolute", top: 0, left: 0, right: 0, height: bar, background: "#000"}} /><div style={{position: "absolute", bottom: 0, left: 0, right: 0, height: bar, background: "#000"}} /></Stage>; }
    case "curtain": { const o = interpolate(frame, [10, 40], [0, 1], {...C, easing: ease}); return <Stage p={p}>{logo}<div style={T}>{title}</div>{Sub}<div style={{position: "absolute", top: 0, bottom: 0, left: 0, width: (width / 2) * (1 - o), background: b.accent}} /><div style={{position: "absolute", top: 0, bottom: 0, right: 0, width: (width / 2) * (1 - o), background: b.accent}} /></Stage>; }
    case "glitch": { const g = frame < 30 || (frame > 60 && frame < 66); const dx = g ? (random(`i${frame}`) - 0.5) * 50 : 0; el = <div style={{position: "relative"}}>{[["#ff004c", dx], ["#00e5ff", -dx]].map(([c, x], i) => <div key={i} style={{...T, position: "absolute", inset: 0, color: c as string, transform: `translateX(${x}px)`, opacity: g ? 0.8 : 0, clipPath: g ? `inset(${random(`a${frame}${i}`) * 60}% 0 ${random(`b${frame}${i}`) * 30}% 0)` : undefined}}>{title}</div>)}<div style={{...T, opacity: frame < 4 ? 0 : 1}}>{title}</div></div>; break; }
    case "circle": { const r = interpolate(frame, [0, 35], [0, Math.hypot(width, height) / 2], {...C, easing: ease}); return <AbsoluteFill style={{fontFamily: b.font, color: b.bg}}><Background brand={b} transparent={p.transparent} /><AbsoluteFill style={{background: b.accent, clipPath: `circle(${r}px at 50% 50%)`, alignItems: "center", justifyContent: "center", flexDirection: "column"}}>{logo}<div style={{...T, opacity: fade(frame, 25, 40)}}>{title}</div>{sub ? <div style={{fontSize: 42, letterSpacing: 8, marginTop: 20, opacity: fade(frame, 40, 55), textTransform: "uppercase"}}>{sub}</div> : null}</AbsoluteFill></AbsoluteFill>; }
    case "stack": { const q = spring({frame, fps, config: {damping: 14}}); el = <div style={{...T, opacity: q, transform: `translate(${-21 * q}px, ${-21 * q}px)`, textShadow: `${14 * q}px ${14 * q}px 0 ${b.muted}, ${28 * q}px ${28 * q}px 0 ${b.accent}`}}>{title}</div>; break; }
    case "typewriter": { const n = Math.floor(interpolate(frame, [5, 5 + title.length * 2.5], [0, title.length], C)); el = <div style={{...T, fontFamily: "monospace"}}>{title.slice(0, n)}<span style={{color: b.accent, opacity: Math.floor(frame / 12) % 2}}>_</span></div>; break; }
    case "light-sweep": { const x = interpolate(frame, [15, 55], [-30, 130], C); el = <div style={{...T, backgroundImage: `linear-gradient(100deg, ${b.text} ${x - 15}%, #fff ${x}%, ${b.text} ${x + 15}%)`, WebkitBackgroundClip: "text", color: "transparent", opacity: e, letterSpacing: interpolate(frame, [0, 60], [20, 4], C)}}>{title}</div>; break; }
    case "countdown": { const n = 3 - Math.floor(frame / fps); if (n > 0) { const pop = 1 + 0.3 * (1 - (frame % fps) / fps); return <Stage p={p}><div style={{fontSize: 360, fontWeight: 800, color: b.accent, transform: `scale(${pop})`}}>{n}</div></Stage>; } el = <div style={{...T, transform: `scale(${spring({frame: frame - 3 * fps, fps, config: {damping: 10}})})`}}>{title}</div>; break; }
    case "shutter": { const o = interpolate(frame, [5, 30], [0, 1], {...C, easing: ease}); return <Stage p={p}>{logo}<div style={T}>{title}</div>{Sub}{Array.from({length: 6}).map((_, i) => <div key={i} style={{position: "absolute", left: 0, right: 0, top: `${(i * 100) / 6}%`, height: `${100 / 6 + 0.3}%`, background: i % 2 ? b.bg2 : b.accent, transform: `scaleY(${1 - interpolate(o, [i * 0.08, i * 0.08 + 0.5], [0, 1], C)})`}} />)}</Stage>; }
    default: el = null;
  }
  return <Stage p={p}>{logo}{el}{Sub}</Stage>;
};

/* ================= QUOTES (7 styles) ================= */
export const QUOTE_STYLES = ["classic", "card", "big-mark", "typewriter", "split", "line", "highlight-word"];
export const Quotes: React.FC<P> = (p) => {
  const b = getBrand(p);
  const {frame, fps} = useT();
  const s = p.style ?? "classic";
  if (s === "classic") return <ClassicQuote {...(p as any)} />;
  const q = String(p.quote ?? "Waste no more time arguing what a good man should be. Be one.");
  const a = p.author ? String(p.author) : "";
  const A = a ? <div style={{fontSize: 40, color: b.accent, letterSpacing: 4, marginTop: 36, opacity: fade(frame, 45, 65)}}>— {a}</div> : null;
  const e = spring({frame, fps, config: {damping: 200}});
  switch (s) {
    case "card": return <Stage p={p}><div style={{background: b.bg2, borderRadius: 30, padding: "70px 90px", maxWidth: 1400, boxShadow: "0 30px 80px rgba(0,0,0,.45)", transform: `translateY(${(1 - e) * 80}px)`, opacity: e, borderTop: `8px solid ${b.accent}`}}><div style={{fontSize: 64, fontWeight: 600, lineHeight: 1.3}}>{q}</div>{A}</div></Stage>;
    case "big-mark": return <Stage p={p}><div style={{position: "absolute", left: 140, top: 40, fontSize: 600, lineHeight: 1, color: b.accent, opacity: 0.25 * e}}>&ldquo;</div><Words text={q} start={6} stagger={3} style={{fontSize: 78, fontWeight: 700, maxWidth: 1450, lineHeight: 1.25}} />{A}</Stage>;
    case "typewriter": { const n = Math.floor(interpolate(frame, [5, 5 + q.length * 1.2], [0, q.length], C)); return <Stage p={p}><div style={{fontSize: 64, fontFamily: "monospace", maxWidth: 1400, lineHeight: 1.4, textAlign: "center"}}>{q.slice(0, n)}<span style={{color: b.accent, opacity: Math.floor(frame / 12) % 2}}>|</span></div>{A}</Stage>; }
    case "split": return <Stage p={p} center={false}><AbsoluteFill style={{flexDirection: "row"}}><div style={{width: "38%", background: b.accent, transform: `translateX(${(1 - e) * -100}%)`, display: "flex", alignItems: "center", justifyContent: "center"}}>{p.imageSrc ? <Img src={staticFile(p.imageSrc)} style={{width: "100%", height: "100%", objectFit: "cover"}} /> : <div style={{fontSize: 400, color: b.bg, lineHeight: 1}}>&ldquo;</div>}</div><div style={{flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 100px"}}><Words text={q} start={10} stagger={3} style={{fontSize: 68, fontWeight: 700, justifyContent: "flex-start", lineHeight: 1.25}} />{A}</div></AbsoluteFill></Stage>;
    case "line": return <Stage p={p}><div style={{display: "flex", gap: 50, alignItems: "stretch", maxWidth: 1450}}><div style={{width: 8, background: b.accent, transform: `scaleY(${e})`, transformOrigin: "top"}} /><div><div style={{fontSize: 70, fontStyle: "italic", lineHeight: 1.3, opacity: fade(frame, 8, 30)}}>{q}</div>{A}</div></div></Stage>;
    case "highlight-word": { const key = String(p.highlight ?? q.split(" ").sort((x, y) => y.length - x.length)[0]).toLowerCase(); return <Stage p={p}><div style={{fontSize: 80, fontWeight: 700, width: 1450, textAlign: "center", lineHeight: 1.35}}>{q.split(" ").map((w, i) => { const hit = w.toLowerCase().replace(/[^a-z']/g, "") === key.replace(/[^a-z']/g, ""); const on = fade(frame, 30, 45); return <React.Fragment key={i}><span style={{opacity: fade(frame, i * 3, i * 3 + 12), color: hit ? b.bg : b.text, background: hit ? `linear-gradient(${b.accent},${b.accent}) 0 0 / ${on * 100}% 100% no-repeat` : undefined, padding: hit ? "0 12px" : 0}}>{w}</span>{" "}</React.Fragment>; })}</div>{A}</Stage>; }
  }
  return null;
};

/* ================= TRANSITIONS (14 styles, transparent overlays) ================= */
export const TRANSITION_STYLES = ["bars", "wipe", "circle", "diagonal", "zoom", "push", "shutter", "blob", "glitch", "flash", "dots", "stripes", "split", "iris-logo"];
export const Transitions: React.FC<P> = (p) => {
  const b = getBrand(p);
  const {frame, dur, width, height} = useT();
  const s = p.style ?? "wipe";
  const half = dur / 2;
  const inP = interpolate(frame, [0, half], [0, 1], {...C, easing: ease});
  const outP = interpolate(frame, [half, dur], [0, 1], {...C, easing: (t) => t * t * t});
  const cover = inP - outP; // 0 -> 1 -> 0
  const col = b.accent, col2 = b.bg;
  const diag = Math.hypot(width, height);
  switch (s) {
    case "bars": return <AbsoluteFill>{Array.from({length: 5}).map((_, i) => { const d = i * 0.08; const a = interpolate(frame, [d * dur, half], [0, 1], {...C, easing: ease}); const o = interpolate(frame, [half + d * dur, dur], [0, 1], C); return <div key={i} style={{position: "absolute", top: `${i * 20}%`, height: "20.3%", width: "100%", background: i % 2 ? col2 : col, transform: `translateX(${(1 - a) * -100 + o * 100}%)`}} />; })}</AbsoluteFill>;
    case "wipe": return <AbsoluteFill><div style={{position: "absolute", inset: 0, background: col, transform: `translateX(${(1 - inP) * -100 + outP * 100}%)`}} /></AbsoluteFill>;
    case "circle": return <AbsoluteFill style={{background: col, clipPath: `circle(${cover * diag / 2 + 1}px at 50% 50%)`}} />;
    case "diagonal": return <AbsoluteFill><div style={{position: "absolute", left: "-50%", top: "-50%", width: "200%", height: "200%", background: col, transform: `rotate(35deg) translateX(${(1 - inP) * -100 + outP * 100}%)`}} /></AbsoluteFill>;
    case "zoom": return <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}><div style={{width: 200, height: 200, background: col, borderRadius: 30 * (1 - cover), transform: `scale(${cover * 14}) rotate(${cover * 90}deg)`}} /></AbsoluteFill>;
    case "push": return <AbsoluteFill>{[col, col2].map((c, i) => <div key={i} style={{position: "absolute", inset: 0, background: c, transform: `translateY(${(1 - interpolate(frame, [i * 4, half], [0, 1], {...C, easing: ease})) * 100 - outP * 100}%)`}} />)}</AbsoluteFill>;
    case "shutter": return <AbsoluteFill>{Array.from({length: 8}).map((_, i) => <div key={i} style={{position: "absolute", left: `${i * 12.5}%`, width: "12.7%", top: 0, bottom: 0, background: i % 2 ? col2 : col, transform: `scaleY(${interpolate(frame, [i * 1.5, half], [0, 1], C) - outP})`, transformOrigin: i % 2 ? "top" : "bottom"}} />)}</AbsoluteFill>;
    case "blob": { let d = ""; const r = cover * diag * 0.6; for (let a = 0; a <= 360; a += 10) { const rr = r * (1 + 0.15 * Math.sin((a / 360) * Math.PI * 6 + frame / 4)); const x = width / 2 + rr * Math.cos((a * Math.PI) / 180), y = height / 2 + rr * Math.sin((a * Math.PI) / 180); d += `${a ? "L" : "M"} ${x} ${y} `; } return <AbsoluteFill><svg width={width} height={height}><path d={d + "Z"} fill={col} /></svg></AbsoluteFill>; }
    case "glitch": return <AbsoluteFill>{cover > 0.05 ? Array.from({length: 14}).map((_, i) => { const h = 4 + random(`h${i}${Math.floor(frame / 2)}`) * 12; const y = random(`y${i}${Math.floor(frame / 2)}`) * 100; return <div key={i} style={{position: "absolute", left: 0, right: 0, top: `${y}%`, height: `${h * cover * 1.5}%`, background: [col, col2, "#ff004c", "#00e5ff"][i % 4], transform: `translateX(${(random(`x${i}${frame}`) - 0.5) * 200}px)`}} />; }) : null}</AbsoluteFill>;
    case "flash": return <AbsoluteFill style={{background: "#fff", opacity: Math.pow(cover, 0.6)}} />;
    case "dots": { const n = 16, m = 9; return <AbsoluteFill>{Array.from({length: n * m}).map((_, i) => { const x = i % n, y = Math.floor(i / n); const d = (x + y) / (n + m); const sc = interpolate(frame, [d * half, d * half + half * 0.5], [0, 1], C) - interpolate(frame, [half + d * half * 0.8, half + d * half * 0.8 + half * 0.4], [0, 1], C); return <div key={i} style={{position: "absolute", left: (x / n) * width, top: (y / m) * height, width: width / n, height: height / m, display: "flex", alignItems: "center", justifyContent: "center"}}><div style={{width: (width / n) * 1.5 * sc, height: (width / n) * 1.5 * sc, borderRadius: "50%", background: col}} /></div>; })}</AbsoluteFill>; }
    case "stripes": return <AbsoluteFill style={{background: `repeating-linear-gradient(-45deg, ${col} 0 60px, ${col2} 60px 120px)`, clipPath: `inset(0 ${(1 - inP) * 100}% 0 ${outP * 100}%)`}} />;
    case "split": return <AbsoluteFill><div style={{position: "absolute", top: 0, left: 0, right: 0, height: "50.2%", background: col, transform: `translateY(${(1 - cover) * -100}%)`}} /><div style={{position: "absolute", bottom: 0, left: 0, right: 0, height: "50.2%", background: col, transform: `translateY(${(1 - cover) * 100}%)`}} /></AbsoluteFill>;
    case "iris-logo": return <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}><AbsoluteFill style={{background: col, clipPath: `circle(${cover * diag / 2 + 1}px at 50% 50%)`}} /><div style={{position: "relative", fontFamily: b.font, fontSize: 90, fontWeight: 700, color: col2, opacity: interpolate(cover, [0.7, 1], [0, 1], C)}}>{p.logoSrc ? <Img src={staticFile(p.logoSrc)} style={{height: 180}} /> : String(p.text ?? b.name)}</div></AbsoluteFill>;
  }
  return null;
};

/* ================= NEWS (5 styles) ================= */
export const NEWS_STYLES = ["breaking", "ticker", "headline", "source", "alert"];
export const News: React.FC<P> = (p) => {
  const b = getBrand(p);
  const {frame, width} = useT();
  const s = p.style ?? "breaking";
  const k = useInOut(15, 15);
  const head = String(p.headline ?? "Your headline goes here");
  const red = p.color ?? "#d62828";
  let el: React.ReactNode;
  switch (s) {
    case "breaking": el = <div style={{position: "absolute", left: 0, right: 0, bottom: 110, transform: `translateY(${(1 - k) * 200}px)`}}><div style={{display: "inline-block", background: red, color: "#fff", fontWeight: 800, fontSize: 40, padding: "10px 34px", letterSpacing: 4, opacity: 0.85 + 0.15 * Math.sin(frame / 4)}}>{p.tag ?? "BREAKING"}</div><div style={{background: "#fff", color: "#111", fontSize: 58, fontWeight: 700, padding: "18px 34px"}}>{head}</div></div>; break;
    case "ticker": { const items = String(p.items ?? head).split("|").join("   •   "); const x = width - frame * 6; el = <div style={{position: "absolute", left: 0, right: 0, bottom: 60, height: 80, background: b.bg, display: "flex", alignItems: "center", overflow: "hidden", opacity: k}}><div style={{background: red, color: "#fff", height: "100%", display: "flex", alignItems: "center", padding: "0 30px", fontWeight: 800, fontSize: 34, zIndex: 1}}>{p.tag ?? "NEWS"}</div><div style={{position: "absolute", left: x, whiteSpace: "nowrap", fontSize: 40, color: b.text}}>{items}   •   {items}</div></div>; break; }
    case "headline": return <Stage p={p}><div style={{fontSize: 36, color: red, fontWeight: 800, letterSpacing: 8, opacity: fade(frame, 0, 12)}}>{p.tag ?? "REPORT"}</div><div style={{height: 6, width: 300 * k, background: red, margin: "20px 0"}} /><Words text={head} start={8} style={{fontSize: 100, fontWeight: 800, maxWidth: 1600}} />{p.date ? <div style={{fontSize: 36, color: b.muted, marginTop: 24, opacity: fade(frame, 30, 45)}}>{p.date}</div> : null}</Stage>;
    case "source": el = <div style={{position: "absolute", right: 70, bottom: 70, background: "rgba(0,0,0,.6)", color: "#fff", fontSize: 28, padding: "8px 18px", borderRadius: 6, opacity: k}}>{p.text ?? "Source: your source"}</div>; break;
    case "alert": { const pulse = 1 + 0.06 * Math.sin(frame / 3); return <Stage p={p}><div style={{width: 200, height: 200, borderRadius: "50%", background: red, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 140, fontWeight: 800, color: "#fff", transform: `scale(${k * pulse})`, boxShadow: `0 0 ${60 * pulse}px ${red}`}}>!</div><div style={{fontSize: 80, fontWeight: 800, marginTop: 40, opacity: fade(frame, 10, 25)}}>{head}</div></Stage>; }
  }
  return <AbsoluteFill style={{fontFamily: b.font}}>{p.transparent === false ? <Background brand={b} /> : null}{el}</AbsoluteFill>;
};

/* ================= CAPTIONS for Shorts (6 styles) ================= */
export const CAPTION_STYLES = ["pop", "highlight", "karaoke", "box", "bounce", "minimal"];
export const Captions: React.FC<P> = (p) => {
  const b = getBrand(p);
  const {frame, fps} = useT();
  const s = p.style ?? "pop";
  const words = String(p.text ?? "This is how your captions will look").split(" ");
  const per = Math.round(fps * Number(p.wordSec ?? 0.35));
  const chunk = Number(p.chunk ?? 3);
  const idx = Math.min(words.length - 1, Math.floor(frame / per));
  const start = Math.floor(idx / chunk) * chunk;
  const shown = words.slice(start, start + chunk);
  const local = frame - idx * per;
  const k = spring({frame: local, fps, config: {damping: 12}});
  const base: React.CSSProperties = {fontSize: Number(p.size ?? 96), fontWeight: 900, textTransform: "uppercase", textAlign: "center", lineHeight: 1.15, WebkitTextStroke: s === "minimal" ? undefined : "4px #000", paintOrder: "stroke fill"} as any;
  const y = p.position === "middle" ? "50%" : p.position === "top" ? "18%" : "72%";
  return (
    <AbsoluteFill style={{fontFamily: b.font}}>
      {p.videoSrc || p.imageSrc ? <Media p={p} /> : p.transparent === false ? <Background brand={b} /> : null}
      <div style={{position: "absolute", left: "6%", right: "6%", top: y, transform: "translateY(-50%)", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0 24px"}}>
        {shown.map((w, i) => {
          const cur = start + i === idx, past = start + i < idx;
          const st: React.CSSProperties = {...base, color: "#fff"};
          if (s === "pop" && cur) Object.assign(st, {transform: `scale(${0.7 + 0.3 * k})`, color: b.accent});
          if (s === "highlight") Object.assign(st, {color: cur ? b.accent : "#fff", opacity: cur || past ? 1 : 0.4});
          if (s === "karaoke") Object.assign(st, {color: cur || past ? b.accent : "#fff"});
          if (s === "box" && cur) Object.assign(st, {background: b.accent, color: b.bg, WebkitTextStroke: "0", padding: "0 18px", borderRadius: 14});
          if (s === "bounce") Object.assign(st, {transform: `translateY(${cur ? (1 - k) * -40 : 0}px)`, color: cur ? b.accent : "#fff", opacity: cur || past ? 1 : 0});
          if (s === "minimal") Object.assign(st, {fontWeight: 700, textTransform: "none", textShadow: "0 4px 16px rgba(0,0,0,.8)", opacity: cur || past ? 1 : 0.35});
          if (s === "pop") Object.assign(st, {opacity: cur || past ? 1 : 0});
          return <span key={start + i} style={st}>{w}</span>;
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ================= DEVICE MOCKUPS (4 styles) ================= */
export const MOCKUP_STYLES = ["laptop", "phone", "browser", "tablet"];
export const Mockup: React.FC<P> = (p) => {
  const b = getBrand(p);
  const {frame, fps} = useT();
  const s = p.style ?? "laptop";
  const k = spring({frame, fps, config: {damping: 16}});
  const tilt = interpolate(frame, [0, 120], [8, -4], C);
  const screen = <div style={{width: "100%", height: "100%", background: b.bg2, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", color: b.muted, fontSize: 40}}>{p.videoSrc || p.imageSrc ? <Media p={p} /> : "--imageSrc or --videoSrc"}</div>;
  let dev: React.ReactNode;
  if (s === "phone") dev = <div style={{width: 470, height: 960, borderRadius: 70, background: "#111", padding: 18, boxShadow: "0 40px 100px rgba(0,0,0,.6)"}}><div style={{width: "100%", height: "100%", borderRadius: 54, overflow: "hidden", position: "relative"}}>{screen}<div style={{position: "absolute", top: 18, left: "50%", width: 130, height: 34, marginLeft: -65, borderRadius: 20, background: "#111"}} /></div></div>;
  else if (s === "tablet") dev = <div style={{width: 1200, height: 860, borderRadius: 50, background: "#111", padding: 30, boxShadow: "0 40px 100px rgba(0,0,0,.6)"}}><div style={{width: "100%", height: "100%", borderRadius: 22, overflow: "hidden"}}>{screen}</div></div>;
  else if (s === "browser") dev = <div style={{width: 1500, height: 880, borderRadius: 20, background: "#e9e9ee", overflow: "hidden", boxShadow: "0 40px 100px rgba(0,0,0,.6)"}}><div style={{height: 64, display: "flex", alignItems: "center", gap: 14, padding: "0 24px"}}>{["#ff5f57", "#febc2e", "#28c840"].map((c) => <div key={c} style={{width: 20, height: 20, borderRadius: "50%", background: c}} />)}<div style={{flex: 1, marginLeft: 30, height: 38, borderRadius: 19, background: "#fff", color: "#666", fontSize: 24, display: "flex", alignItems: "center", padding: "0 20px", fontFamily: "sans-serif"}}>{p.url ?? "yourwebsite.com"}</div></div><div style={{height: 816}}>{screen}</div></div>;
  else dev = <div style={{display: "flex", flexDirection: "column", alignItems: "center"}}><div style={{width: 1300, height: 820, borderRadius: "30px 30px 0 0", background: "#111", padding: "28px 28px 40px"}}><div style={{width: "100%", height: "100%", overflow: "hidden", borderRadius: 6}}>{screen}</div></div><div style={{width: 1560, height: 44, background: "linear-gradient(#cfd2d8,#9a9ea6)", borderRadius: "0 0 40px 40px"}} /></div>;
  return <Stage p={p}><div style={{transform: `perspective(2000px) rotateY(${s === "phone" ? tilt * 2 : tilt}deg) scale(${(s === "phone" ? 0.95 : 0.9) * (0.85 + 0.15 * k)}) translateY(${(1 - k) * 200}px)`, opacity: k}}>{dev}</div>{p.caption ? <div style={{position: "absolute", bottom: 50, fontSize: 48, fontWeight: 700, opacity: fade(frame, 20, 35)}}>{p.caption}</div> : null}</Stage>;
};

/* ================= LISTS: ranking, timeline, versus, chapters, steps ================= */
export const RANK_STYLES = ["countdown", "list", "podium"];
export const Ranking: React.FC<P> = (p) => {
  const b = getBrand(p);
  const {frame, fps, dur} = useT();
  const items = String(p.items ?? "Discipline|Patience|Courage|Wisdom|Justice").split("|");
  const s = p.style ?? "list";
  if (s === "countdown") {
    const per = dur / items.length; const i = Math.min(items.length - 1, Math.floor(frame / per)); const n = items.length - i; const k = spring({frame: frame - i * per, fps, config: {damping: 12}});
    return <Stage p={p}><div style={{fontSize: 70, color: b.muted, letterSpacing: 6}}>{p.title ?? "TOP " + items.length}</div><div style={{fontSize: 260, fontWeight: 800, color: b.accent, transform: `scale(${k})`, lineHeight: 1}}>#{n}</div><div style={{fontSize: 100, fontWeight: 700, opacity: k}}>{items[items.length - n]}</div></Stage>;
  }
  if (s === "podium") {
    const top = items.slice(0, 3); const order = [1, 0, 2]; const hs = [520, 380, 280];
    return <Stage p={p}>{p.title ? <div style={{fontSize: 70, fontWeight: 700, marginBottom: 40}}>{p.title}</div> : null}<div style={{display: "flex", alignItems: "flex-end", gap: 30}}>{order.map((o, j) => { const k = spring({frame: frame - j * 8, fps, config: {damping: 16}}); return <div key={o} style={{display: "flex", flexDirection: "column", alignItems: "center", width: 360}}><div style={{fontSize: 52, fontWeight: 700, opacity: k, marginBottom: 16, textAlign: "center"}}>{top[o]}</div><div style={{width: "100%", height: hs[o] * k, background: o === 0 ? b.accent : b.bg2, borderRadius: "18px 18px 0 0", display: "flex", justifyContent: "center", paddingTop: 20, fontSize: 110, fontWeight: 800, color: o === 0 ? b.bg : b.text}}>{o + 1}</div></div>; })}</div></Stage>;
  }
  return <Stage p={p}>{p.title ? <div style={{fontSize: 76, fontWeight: 700, marginBottom: 40, opacity: fade(frame, 0, 12)}}>{p.title}</div> : null}<div style={{display: "flex", flexDirection: "column", gap: 20, width: 1100}}>{items.map((it, i) => { const k = spring({frame: frame - 8 - i * 9, fps, config: {damping: 15}}); return <div key={i} style={{display: "flex", alignItems: "center", gap: 30, background: i === 0 ? b.accent : b.bg2, color: i === 0 ? b.bg : b.text, borderRadius: 18, padding: "16px 30px", transform: `translateX(${(1 - k) * 300}px)`, opacity: k}}><div style={{fontSize: 60, fontWeight: 800, width: 80}}>{i + 1}</div><div style={{fontSize: 52, fontWeight: 600}}>{it}</div></div>; })}</div></Stage>;
};
export const TIMELINE_STYLES = ["horizontal", "vertical"];
export const Timeline: React.FC<P> = (p) => {
  const b = getBrand(p);
  const {frame, fps} = useT();
  const items = String(p.items ?? "1990:Start|2005:Growth|2015:Peak|2026:Today").split("|").map((x) => { const [y, ...t] = x.split(":"); return {y, t: t.join(":")}; });
  const vert = p.style === "vertical";
  const line = interpolate(frame, [5, 15 + items.length * 12], [0, 1], C);
  return (
    <Stage p={p}>
      {p.title ? <div style={{fontSize: 70, fontWeight: 700, marginBottom: 60}}>{p.title}</div> : null}
      <div style={{position: "relative", display: "flex", flexDirection: vert ? "column" : "row", gap: vert ? 50 : 0, width: vert ? 900 : 1600}}>
        <div style={{position: "absolute", background: b.accent, ...(vert ? {left: 28, top: 0, width: 6, height: `${line * 100}%`} : {top: 28, left: 0, height: 6, width: `${line * 100}%`})}} />
        {items.map((it, i) => { const k = spring({frame: frame - 10 - i * 12, fps, config: {damping: 13}}); return (
          <div key={i} style={{flex: vert ? undefined : 1, display: "flex", flexDirection: vert ? "row" : "column", alignItems: vert ? "center" : "center", gap: 20}}>
            <div style={{width: 62, height: 62, borderRadius: "50%", background: b.accent, border: `6px solid ${b.bg}`, transform: `scale(${k})`, zIndex: 1, flexShrink: 0}} />
            <div style={{textAlign: vert ? "left" : "center", opacity: k}}><div style={{fontSize: 56, fontWeight: 800, color: b.accent}}>{it.y}</div><div style={{fontSize: 38}}>{it.t}</div></div>
          </div>); })}
      </div>
    </Stage>
  );
};
export const VERSUS_STYLES = ["split", "cards"];
export const Versus: React.FC<P> = (p) => {
  const b = getBrand(p);
  const {frame, fps} = useT();
  const [l, r] = String(p.items ?? "Stoicism|Hedonism").split("|");
  const [ld, rd] = String(p.details ?? "Control yourself|Chase pleasure").split("|");
  const k = spring({frame, fps, config: {damping: 16}});
  const vs = spring({frame: frame - 15, fps, config: {damping: 8}});
  if (p.style === "cards") return <Stage p={p}><div style={{display: "flex", gap: 60, alignItems: "center"}}>{[[l, ld], [r, rd]].map(([t, d], i) => <div key={i} style={{width: 620, background: b.bg2, borderRadius: 30, padding: 60, textAlign: "center", transform: `translateY(${(1 - k) * (i ? 300 : -300)}px)`, borderTop: `8px solid ${i ? b.muted : b.accent}`}}><div style={{fontSize: 76, fontWeight: 800}}>{t}</div><div style={{fontSize: 40, color: b.muted, marginTop: 20}}>{d}</div></div>).reduce((acc: React.ReactNode[], x, i) => i ? [...acc, <div key="vs" style={{fontSize: 90, fontWeight: 900, color: b.accent, transform: `scale(${vs})`}}>VS</div>, x] : [x], [])}</div></Stage>;
  return <Stage p={p} center={false}><AbsoluteFill style={{flexDirection: "row"}}>{[[l, ld, b.accent, b.bg], [r, rd, b.bg2, b.text]].map(([t, d, bg, fg], i) => <div key={i} style={{flex: 1, background: bg, color: fg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `translateX(${(1 - k) * (i ? 100 : -100)}%)`}}><div style={{fontSize: 100, fontWeight: 800}}>{t}</div><div style={{fontSize: 44, opacity: 0.8, marginTop: 20}}>{d}</div></div>)}</AbsoluteFill><AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}><div style={{width: 200, height: 200, borderRadius: "50%", background: b.text, color: b.bg, fontSize: 90, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${vs})`}}>VS</div></AbsoluteFill></Stage>;
};
export const CHAPTER_STYLES = ["number", "bar", "minimal"];
export const Chapter: React.FC<P> = (p) => {
  const b = getBrand(p);
  const {frame, fps} = useT();
  const n = Number(p.number ?? 1), total = Number(p.total ?? 5);
  const title = String(p.title ?? "The Beginning");
  const k = spring({frame, fps, config: {damping: 200}});
  if (p.style === "bar") return <Stage p={p}><div style={{display: "flex", gap: 14, marginBottom: 50}}>{Array.from({length: total}).map((_, i) => <div key={i} style={{width: 140, height: 14, borderRadius: 7, background: i < n ? b.accent : b.bg2, transform: `scaleX(${i === n - 1 ? interpolate(frame, [10, 30], [0, 1], C) : 1})`, transformOrigin: "left"}} />)}</div><div style={{fontSize: 40, color: b.accent, letterSpacing: 8}}>CHAPTER {n} OF {total}</div><Words text={title} start={8} style={{fontSize: 110, fontWeight: 700}} /></Stage>;
  if (p.style === "minimal") return <Stage p={p}><div style={{fontSize: 36, color: b.muted, letterSpacing: 12, opacity: k}}>{String(n).padStart(2, "0")}</div><div style={{fontSize: 96, fontWeight: 600, opacity: fade(frame, 8, 25), marginTop: 10}}>{title}</div></Stage>;
  return <Stage p={p}><div style={{display: "flex", alignItems: "center", gap: 60}}><div style={{fontSize: 380, fontWeight: 900, color: "transparent", WebkitTextStroke: `4px ${b.accent}`, transform: `translateX(${(1 - k) * -200}px)`, opacity: k, lineHeight: 1}}>{n}</div><div><div style={{fontSize: 40, color: b.accent, letterSpacing: 10, opacity: fade(frame, 8, 20)}}>CHAPTER</div><Words text={title} start={12} style={{fontSize: 100, fontWeight: 700, justifyContent: "flex-start", maxWidth: 1000}} /></div></div></Stage>;
};

/* ================= SOCIAL extras: notification, comment, post ================= */
export const SOCIALCARD_STYLES = ["notification", "comment", "post", "subscriber-goal"];
export const SocialCard: React.FC<P> = (p) => {
  const b = getBrand(p);
  const {frame, fps} = useT();
  const s = p.style ?? "notification";
  const k = spring({frame, fps, config: {damping: 14}});
  const name = String(p.name ?? b.name);
  const av = <div style={{width: 96, height: 96, borderRadius: "50%", background: b.accent, color: b.bg, fontSize: 46, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, overflow: "hidden"}}>{p.avatarSrc ? <Img src={staticFile(p.avatarSrc)} style={{width: "100%", height: "100%", objectFit: "cover"}} /> : name.slice(0, 1)}</div>;
  if (s === "notification") return <AbsoluteFill style={{fontFamily: b.font}}>{p.transparent === false ? <Background brand={b} /> : null}<div style={{position: "absolute", top: 60, right: 60, width: 760, display: "flex", gap: 24, alignItems: "center", background: "#fff", color: "#111", borderRadius: 26, padding: 26, boxShadow: "0 20px 60px rgba(0,0,0,.4)", transform: `translateY(${(1 - useInOut(15, 15)) * -300}px)`}}>{av}<div><div style={{fontSize: 30, fontWeight: 700}}>{name}</div><div style={{fontSize: 30, color: "#444"}}>{p.text ?? "uploaded: New video is live"}</div></div></div></AbsoluteFill>;
  if (s === "comment") return <Stage p={p}><div style={{display: "flex", gap: 30, background: b.bg2, borderRadius: 28, padding: "40px 50px", maxWidth: 1300, transform: `scale(${k})`}}>{av}<div><div style={{fontSize: 34, fontWeight: 700}}>{p.handle ?? "@viewer"} <span style={{color: b.muted, fontWeight: 400, fontSize: 28}}>2 hours ago</span></div><div style={{fontSize: 48, marginTop: 10, lineHeight: 1.3}}>{p.text ?? "This video changed how I think."}</div><div style={{fontSize: 32, color: b.muted, marginTop: 16}}>♥ {p.likes ?? "1.2K"}</div></div></div></Stage>;
  if (s === "post") return <Stage p={p}><div style={{width: 1100, background: "#fff", color: "#111", borderRadius: 30, padding: 50, transform: `translateY(${(1 - k) * 200}px)`, opacity: k, boxShadow: "0 30px 80px rgba(0,0,0,.4)"}}><div style={{display: "flex", gap: 24, alignItems: "center"}}>{av}<div><div style={{fontSize: 38, fontWeight: 800}}>{name}</div><div style={{fontSize: 30, color: "#666"}}>{p.handle ?? "@handle"}</div></div></div><div style={{fontSize: 52, marginTop: 30, lineHeight: 1.3}}>{p.text ?? "Your post text goes here."}</div><div style={{display: "flex", gap: 60, marginTop: 30, fontSize: 32, color: "#666"}}><span>💬 {p.comments ?? "120"}</span><span>🔁 {p.shares ?? "450"}</span><span>♥ {p.likes ?? "3.4K"}</span></div></div></Stage>;
  const goal = Number(p.goal ?? 1000), now = Number(p.value ?? 870);
  const t = interpolate(frame, [10, 60], [0, 1], {...C, easing: ease});
  return <Stage p={p}><div style={{fontSize: 50, color: b.muted, letterSpacing: 4}}>{p.label ?? "ROAD TO"} {goal.toLocaleString("en-US")}</div><div style={{fontSize: 160, fontWeight: 800}}>{Math.round(now * t).toLocaleString("en-US")}</div><div style={{width: 1200, height: 40, borderRadius: 20, background: b.bg2, marginTop: 20}}><div style={{width: `${(now / goal) * 100 * t}%`, height: "100%", borderRadius: 20, background: b.accent}} /></div></Stage>;
};

/* ================= ACCENTS: shapes & doodles (8 styles) ================= */
export const ACCENT_STYLES = ["confetti", "sparkle", "burst", "scribble-circle", "underline-scribble", "rings", "emoji-rain", "hearts"];
export const Accent: React.FC<P> = (p) => {
  const b = getBrand(p);
  const {frame, width, height, fps} = useT();
  const s = p.style ?? "confetti";
  const cx = Number(p.x ?? 0.5) * width, cy = Number(p.y ?? 0.5) * height;
  const cols = [b.accent, b.text, b.muted, "#f4a261", "#e76f51", "#2a9d8f"];
  let el: React.ReactNode = null;
  if (s === "confetti") el = Array.from({length: 120}).map((_, i) => { const vx = (random(`vx${i}`) - 0.5) * 40, vy = -random(`vy${i}`) * 45 - 10; const t = frame; const x = cx + vx * t, y = cy + vy * t + 0.9 * t * t; return <div key={i} style={{position: "absolute", left: x, top: y, width: 18, height: 10, background: cols[i % cols.length], transform: `rotate(${t * (10 + i % 7 * 5)}deg)`, opacity: interpolate(t, [0, 60, 80], [1, 1, 0], C)}} />; });
  if (s === "sparkle") el = Array.from({length: 14}).map((_, i) => { const x = cx + (random(`sx${i}`) - 0.5) * 700, y = cy + (random(`sy${i}`) - 0.5) * 400; const ph = Math.max(0, Math.sin((frame - i * 4) / 6)); return <svg key={i} width="80" height="80" viewBox="-10 -10 20 20" style={{position: "absolute", left: x - 40, top: y - 40, transform: `scale(${ph})`}}><path d="M0 -10 Q1 -1 10 0 Q1 1 0 10 Q-1 1 -10 0 Q-1 -1 0 -10Z" fill={b.accent} /></svg>; });
  if (s === "burst") { const t = interpolate(frame, [0, 20], [0, 1], {...C, easing: ease}); el = <svg width={width} height={height} style={{position: "absolute"}}>{Array.from({length: 12}).map((_, i) => { const a = (i / 12) * Math.PI * 2; const r1 = 60 + t * 120, r2 = 60 + t * 220; return <line key={i} x1={cx + Math.cos(a) * r1} y1={cy + Math.sin(a) * r1} x2={cx + Math.cos(a) * r2} y2={cy + Math.sin(a) * r2} stroke={b.accent} strokeWidth="10" strokeLinecap="round" opacity={1 - interpolate(frame, [15, 30], [0, 1], C)} />; })}</svg>; }
  if (s === "scribble-circle" || s === "underline-scribble") { const w = Number(p.w ?? 0.3) * width, h = Number(p.h ?? 0.15) * height; let d = ""; if (s === "scribble-circle") { for (let a = 0; a <= 760; a += 10) { const r = 1 + 0.06 * Math.sin(a / 25); d += `${a ? "L" : "M"} ${cx + (w / 2) * r * Math.cos((a * Math.PI) / 180)} ${cy + (h / 2) * r * Math.sin((a * Math.PI) / 180)} `; } } else { d = `M ${cx - w / 2} ${cy} Q ${cx - w / 4} ${cy + 18} ${cx} ${cy + 4} T ${cx + w / 2} ${cy + 8} M ${cx - w / 2.4} ${cy + 26} Q ${cx} ${cy + 36} ${cx + w / 2.2} ${cy + 24}`; } el = <svg width={width} height={height} style={{position: "absolute"}}><path d={d} fill="none" stroke={b.accent} strokeWidth="9" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - interpolate(frame, [0, 25], [0, 1], C)} /></svg>; }
  if (s === "rings") el = [0, 1, 2].map((i) => { const t = ((frame - i * 10) % 45) / 45; return frame >= i * 10 ? <div key={i} style={{position: "absolute", left: cx - 200 * t, top: cy - 200 * t, width: 400 * t, height: 400 * t, borderRadius: "50%", border: `6px solid ${b.accent}`, opacity: 1 - t}} /> : null; });
  if (s === "emoji-rain" || s === "hearts") { const em = String(p.emoji ?? (s === "hearts" ? "❤️" : "🔥")); el = Array.from({length: 30}).map((_, i) => { const x = random(`ex${i}`) * width; const sp = 8 + random(`es${i}`) * 10; const y = s === "hearts" ? height - (frame - i * 3) * sp : (frame - i * 3) * sp - 100; return <div key={i} style={{position: "absolute", left: x + (s === "hearts" ? Math.sin(frame / 8 + i) * 30 : 0), top: y, fontSize: 50 + random(`ez${i}`) * 50, opacity: frame > i * 3 ? 1 : 0}}>{em}</div>; }); }
  void fps;
  return <AbsoluteFill>{p.transparent === false ? <Background brand={b} /> : null}{el}</AbsoluteFill>;
};

/* ================= More effects (overlay or on your clip) ================= */
export const EFFECT2_STYLES = ["film-burn", "rgb-split", "pixelate-in", "ken-burns", "dust", "scanlines", "glow", "cinematic", "duotone", "zoom-in", "zoom-out", "rain"];
export const Effect2: React.FC<P> = (p) => {
  const b = getBrand(p);
  const {frame, dur, width, height} = useT();
  const s = p.style ?? "film-burn";
  const tf = s === "ken-burns" ? `scale(${1.05 + (frame / dur) * 0.15}) translate(${(frame / dur) * -3}%, ${(frame / dur) * -2}%)` : s === "zoom-in" ? `scale(${1 + (frame / dur) * 0.25})` : s === "zoom-out" ? `scale(${1.25 - (frame / dur) * 0.25})` : "";
  const filt = s === "duotone" ? "grayscale(1) contrast(1.2)" : s === "cinematic" ? "contrast(1.15) saturate(0.85)" : s === "glow" ? "brightness(1.1) saturate(1.2)" : s === "pixelate-in" ? `blur(${interpolate(frame, [0, 20], [20, 0], C)}px)` : "";
  const media = p.videoSrc || p.imageSrc ? <AbsoluteFill style={{transform: tf, filter: filt}}><Media p={p} /></AbsoluteFill> : null;
  const rgb = s === "rgb-split" && media ? [["#f00", 8], ["#0ff", -8]].map(([c, x], i) => <AbsoluteFill key={i} style={{mixBlendMode: "screen", opacity: 0.4, transform: `translateX(${Number(x) * (1 + Math.sin(frame / 3))}px)`, background: c as string}} />) : null;
  return (
    <AbsoluteFill style={{background: media ? "#000" : undefined}}>
      {media}
      {rgb}
      {s === "film-burn" ? <AbsoluteFill style={{mixBlendMode: "screen", opacity: Math.sin((frame / dur) * Math.PI), background: `radial-gradient(ellipse at ${30 + 40 * Math.sin(frame / 20)}% ${50 + 30 * Math.cos(frame / 25)}%, #fff3c4 0%, #ff8a00 25%, #b80000 45%, transparent 70%)`}} /> : null}
      {s === "dust" ? Array.from({length: 40}).map((_, i) => <div key={i} style={{position: "absolute", left: random(`d${i}${Math.floor(frame / 3)}`) * width, top: random(`e${i}${Math.floor(frame / 3)}`) * height, width: 2 + random(`f${i}`) * 4, height: 2 + random(`f${i}`) * 4, borderRadius: "50%", background: "#fff", opacity: 0.5}} />) : null}
      {s === "scanlines" ? <AbsoluteFill style={{background: `repeating-linear-gradient(0deg, rgba(0,0,0,.25) 0 3px, transparent 3px 6px)`, backgroundPosition: `0 ${frame}px`}} /> : null}
      {s === "glow" ? <AbsoluteFill style={{background: `radial-gradient(circle at 50% 40%, ${b.accent}55, transparent 60%)`, mixBlendMode: "screen"}} /> : null}
      {s === "cinematic" ? <><div style={{position: "absolute", top: 0, left: 0, right: 0, height: height * 0.12, background: "#000"}} /><div style={{position: "absolute", bottom: 0, left: 0, right: 0, height: height * 0.12, background: "#000"}} /><AbsoluteFill style={{background: "linear-gradient(180deg, rgba(0,60,80,.15), rgba(255,140,0,.12))", mixBlendMode: "overlay"}} /></> : null}
      {s === "duotone" ? <AbsoluteFill style={{background: `linear-gradient(135deg, ${b.accent}, ${b.bg})`, mixBlendMode: "color"}} /> : null}
      {s === "rain" ? <svg width={width} height={height} style={{position: "absolute"}}>{Array.from({length: 120}).map((_, i) => { const x = random(`rx${i}`) * width; const y = ((random(`ry${i}`) * height + frame * 40) % (height + 100)) - 100; return <line key={i} x1={x} y1={y} x2={x - 8} y2={y + 60} stroke="#cfe3ff" strokeWidth="2" opacity="0.5" />; })}</svg> : null}
    </AbsoluteFill>
  );
};

/* ================= Extra gradients for gradient-bg ================= */
export const MORE_GRADIENTS: Record<string, string[]> = {
  ember2: ["#200122", "#6f0000"], teal: ["#136a8a", "#267871"], mango: ["#ffe259", "#ffa751"], lavender: ["#c9d6ff", "#e2e2e2"],
  cherry: ["#eb3349", "#f45c43"], deepsea: ["#2c3e50", "#4ca1af"], plum: ["#3a1c71", "#d76d77"], emerald: ["#11998e", "#38ef7d"],
  midnight: ["#232526", "#0f2027"], rose: ["#f4c4f3", "#fc67fa"], coffee: ["#3e2723", "#8d6e63"], sky: ["#56ccf2", "#2f80ed"],
  sunset: ["#0b486b", "#f56217"], ink: ["#000000", "#434343"], blush: ["#b24592", "#f15f79"], olive: ["#3d4e23", "#a3b18a"],
  neon: ["#00f260", "#0575e6"], copper: ["#4b2c20", "#c97b4a"],
};
