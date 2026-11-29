import React from "react";
import {Composition} from "remotion";
import {withFont} from "./localFonts";
import {Intro} from "./templates/Intro";
import {LowerThird} from "./templates/LowerThird";
import {TitleCard} from "./templates/TitleCard";
import {Outro} from "./templates/Outro";
import {Transition} from "./templates/Transition";
import {QuoteCard} from "./templates/QuoteCard";
import {SubscribeButton} from "./templates/SubscribeButton";
import {Counter} from "./templates/Counter";
import {Countdown} from "./templates/Countdown";
import {BarChart} from "./templates/BarChart";
import {ChatMessages} from "./templates/ChatMessages";
import {LogoReveal} from "./templates/LogoReveal";
import * as K from "./templates/pack";
import * as K2 from "./templates/pack2";

const FPS = 30;
const W = 1920;
const H = 1080;

// Helper so every template accepts --durationSec.
const meta = (sec: number) => ({props}: {props: {durationSec?: number}}) => ({
  durationInFrames: Math.max(15, Math.round((props.durationSec ?? sec) * FPS)),
});

const PACK: {id: string; c: React.FC<any>; sec: number; props: Record<string, unknown>}[] = [
  {id: "gradient-bg", c: K.GradientBg, sec: 10, props: {style: "dusk"}},
  {id: "animated-bg", c: K.AnimatedBg, sec: 10, props: {brand: "mind-measured", style: "particles"}},
  {id: "text", c: K.TextAnim, sec: 4, props: {brand: "calm-fortress", style: "letters", text: "Your text here"}},
  {id: "location", c: K.Location, sec: 4, props: {brand: "deccan-web-studio", style: "pin", place: "Hyderabad", detail: "Telangana, India"}},
  {id: "date", c: K.DateStamp, sec: 4, props: {brand: "calm-fortress", style: "stamp", date: "24 November 2026", time: "10:10"}},
  {id: "social", c: K.SocialFollow, sec: 4, props: {brand: "deccan-web-studio", style: "pill", platform: "YouTube", handle: "@yourhandle"}},
  {id: "cta", c: K.CallToAction, sec: 4, props: {brand: "mind-measured", style: "button", text: "Link in description"}},
  {id: "callout", c: K.Callout, sec: 4, props: {brand: "mind-measured", style: "line", text: "Look here", x: 0.4, y: 0.55, transparent: true}},
  {id: "arrow", c: K.Arrow, sec: 3, props: {brand: "deccan-web-studio", style: "curved", transparent: true}},
  {id: "pointer", c: K.Pointer, sec: 3, props: {brand: "deccan-web-studio", style: "cursor", x: 0.5, y: 0.5, transparent: true}},
  {id: "infographic", c: K.Infographic, sec: 5, props: {brand: "mind-measured", style: "ring", value: 72, label: "of people"}},
  {id: "icon", c: K.IconPop, sec: 3, props: {brand: "calm-fortress", style: "circle", icon: "check"}},
  {id: "checklist", c: K.Checklist, sec: 6, props: {brand: "calm-fortress", style: "check", title: "Morning routine"}},
  {id: "highlight", c: K.Highlight, sec: 4, props: {brand: "deccan-web-studio", style: "box", transparent: true}},
  {id: "timer", c: K.Timer, sec: 10, props: {brand: "mind-measured", style: "ring"}},
  {id: "effect", c: K.Effect, sec: 5, props: {style: "vignette"}},
  {id: "lower-thirds", c: K2.LowerThirds, sec: 5, props: {brand: "mind-measured", style: "underline", name: "Mind Measured", role: "Psychology, explained"}},
  {id: "intros", c: K2.Intros, sec: 5, props: {brand: "calm-fortress", style: "light-sweep", title: "Calm Fortress", subtitle: "Stoic wisdom"}},
  {id: "quotes", c: K2.Quotes, sec: 7, props: {brand: "calm-fortress", style: "card", quote: "Waste no more time arguing what a good man should be. Be one.", author: "Marcus Aurelius"}},
  {id: "transitions", c: K2.Transitions, sec: 1.2, props: {brand: "deccan-web-studio", style: "wipe"}},
  {id: "news", c: K2.News, sec: 5, props: {brand: "mind-measured", style: "breaking", headline: "New study on habits"}},
  {id: "captions", c: K2.Captions, sec: 4, props: {brand: "mind-measured", style: "pop", text: "Your brain loves this one simple habit"}},
  {id: "mockup", c: K2.Mockup, sec: 5, props: {brand: "deccan-web-studio", style: "laptop", caption: "Deccan Web Studio"}},
  {id: "ranking", c: K2.Ranking, sec: 6, props: {brand: "calm-fortress", style: "list", title: "5 Stoic virtues"}},
  {id: "timeline", c: K2.Timeline, sec: 6, props: {brand: "calm-fortress", style: "horizontal", title: "Stoicism through time", items: "301 BC:Zeno|65 AD:Seneca|108 AD:Epictetus|170 AD:Marcus"}},
  {id: "versus", c: K2.Versus, sec: 5, props: {brand: "mind-measured", style: "split"}},
  {id: "chapter", c: K2.Chapter, sec: 4, props: {brand: "calm-fortress", style: "number", number: 1, total: 5, title: "The Inner Citadel"}},
  {id: "social-card", c: K2.SocialCard, sec: 5, props: {brand: "deccan-web-studio", style: "notification"}},
  {id: "accent", c: K2.Accent, sec: 3, props: {brand: "deccan-web-studio", style: "confetti"}},
  {id: "effect2", c: K2.Effect2, sec: 5, props: {style: "film-burn"}},
];

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="intro"
      component={withFont(Intro as React.FC<any>)}
      width={W}
      height={H}
      fps={FPS}
      durationInFrames={5 * FPS}
      calculateMetadata={meta(5)}
      defaultProps={{brand: "calm-fortress", title: "Your Title Here", subtitle: "Episode one"}}
    />
    <Composition
      id="lower-third"
      component={withFont(LowerThird as React.FC<any>)}
      width={W}
      height={H}
      fps={FPS}
      durationInFrames={5 * FPS}
      calculateMetadata={meta(5)}
      defaultProps={{brand: "mind-measured", name: "Mallesh", role: "Host"}}
    />
    <Composition
      id="title-card"
      component={withFont(TitleCard as React.FC<any>)}
      width={W}
      height={H}
      fps={FPS}
      durationInFrames={4 * FPS}
      calculateMetadata={meta(4)}
      defaultProps={{brand: "calm-fortress", label: "PART 1", title: "Control what you can"}}
    />
    <Composition
      id="outro"
      component={withFont(Outro as React.FC<any>)}
      width={W}
      height={H}
      fps={FPS}
      durationInFrames={6 * FPS}
      calculateMetadata={meta(6)}
      defaultProps={{brand: "deccan-web-studio", headline: "Thanks for watching", cta: "Subscribe", handle: "@yourhandle"}}
    />
    <Composition
      id="transition"
      component={withFont(Transition as React.FC<any>)}
      width={W}
      height={H}
      fps={FPS}
      durationInFrames={1 * FPS}
      calculateMetadata={meta(1)}
      defaultProps={{brand: "mind-measured", bars: 4}}
    />
    <Composition
      id="quote-card"
      component={withFont(QuoteCard as React.FC<any>)}
      width={W}
      height={H}
      fps={FPS}
      durationInFrames={7 * FPS}
      calculateMetadata={meta(7)}
      defaultProps={{brand: "calm-fortress", quote: "You have power over your mind, not outside events.", author: "Marcus Aurelius"}}
    />
    <Composition
      id="subscribe-button"
      component={withFont(SubscribeButton as React.FC<any>)}
      width={W}
      height={H}
      fps={FPS}
      durationInFrames={4 * FPS}
      calculateMetadata={meta(4)}
      defaultProps={{brand: "calm-fortress", label: "Subscribe", doneLabel: "Subscribed"}}
    />
    <Composition
      id="countdown"
      component={withFont(Countdown as React.FC<any>)}
      width={W}
      height={H}
      fps={FPS}
      durationInFrames={6 * FPS}
      calculateMetadata={meta(6)}
      defaultProps={{brand: "mind-measured", from: 5, label: "Starting soon"}}
    />
    <Composition
      id="counter"
      component={withFont(Counter as React.FC<any>)}
      width={W}
      height={H}
      fps={FPS}
      durationInFrames={5 * FPS}
      calculateMetadata={meta(5)}
      defaultProps={{brand: "mind-measured", from: 0, to: 100000, suffix: "+", label: "Views", locale: "en-US"}}
    />
    <Composition
      id="bar-chart"
      component={withFont(BarChart as React.FC<any>)}
      width={W}
      height={H}
      fps={FPS}
      durationInFrames={6 * FPS}
      calculateMetadata={meta(6)}
      defaultProps={{brand: "mind-measured", title: "Hours per day", items: "Sleep:8,Work:9,Screen:6,Play:2"}}
    />
    <Composition
      id="chat-messages"
      component={withFont(ChatMessages as React.FC<any>)}
      width={W}
      height={H}
      fps={FPS}
      durationInFrames={8 * FPS}
      calculateMetadata={meta(8)}
      defaultProps={{brand: "deccan-web-studio", messages: "Hey, are you free today?|>Yes, what is up?|Need a website for my shop|>Sure, let us talk"}}
    />
    <Composition
      id="logo-reveal"
      component={withFont(LogoReveal as React.FC<any>)}
      width={W}
      height={H}
      fps={FPS}
      durationInFrames={4 * FPS}
      calculateMetadata={meta(4)}
      defaultProps={{brand: "deccan-web-studio", name: "Deccan Web Studio", tagline: "Websites and extensions"}}
    />
    {PACK.map((t) => (
      <Composition key={t.id} id={t.id} component={withFont(t.c as React.FC<any>)} width={W} height={H} fps={FPS}
        durationInFrames={Math.round(t.sec * FPS)} calculateMetadata={meta(t.sec)} defaultProps={t.props} />
    ))}
  </>
);
