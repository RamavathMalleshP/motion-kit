import {continueRender, delayRender, staticFile} from "remotion";

// Fonts are bundled in public/fonts, so rendering works fully offline.
const loadLocalFont = (family: string, file: string, weight: string) => {
  const handle = delayRender(`font ${family} ${weight}`);
  const face = new FontFace(family, `url(${staticFile(`fonts/${file}`)}) format("woff2")`, {
    weight,
    style: "normal",
  });
  face
    .load()
    .then(() => {
      document.fonts.add(face);
      continueRender(handle);
    })
    .catch((e) => {
      console.error("Font failed:", family, weight, e);
      continueRender(handle);
    });
};

for (const w of ["600", "700"]) loadLocalFont("Cinzel", `cinzel-latin-${w}-normal.woff2`, w);
for (const w of ["400", "600", "700"]) loadLocalFont("Inter", `inter-latin-${w}-normal.woff2`, w);
for (const w of ["500", "600", "700"]) loadLocalFont("Poppins", `poppins-latin-${w}-normal.woff2`, w);

export type Brand = {
  name: string;
  bg: string;
  bg2: string;
  text: string;
  muted: string;
  accent: string;
  font: string;
  bgImage?: string;
};

// PLACEHOLDER colours. Edit these to match each channel's real look.
export const BRANDS: Record<string, Brand> = {
  "calm-fortress": {
    name: "Calm Fortress",
    bg: "#12100d",
    bg2: "#241e17",
    text: "#f3ead8",
    muted: "#b9ab92",
    accent: "#c9a24b",
    font: "Cinzel, serif",
  },
  "mind-measured": {
    name: "Mind Measured",
    bg: "#0b1220",
    bg2: "#14213a",
    text: "#f1f5fb",
    muted: "#9db0cc",
    accent: "#4fd1c5",
    font: "Inter, sans-serif",
  },
  "deccan-web-studio": {
    name: "Deccan Web Studio",
    bg: "#0a0a14",
    bg2: "#1a1634",
    text: "#ffffff",
    muted: "#a9a6c9",
    accent: "#7c6cf0",
    font: "Poppins, sans-serif",
  },
};

export type BrandProps = {
  brand?: string;
  transparent?: boolean;
  durationSec?: number;
  // Name of a font file in public/fonts-local (without extension)
  font?: string;
  // Local image used as the background (copied in automatically): --bgSrc C:\\path\\bg.png
  bgSrc?: string;
  // Optional one-off colour overrides, e.g. --accent "#ff8800"
  accent?: string;
  bg?: string;
  bg2?: string;
  textColor?: string;
};

export const getBrand = (p: BrandProps): Brand => {
  const base = BRANDS[p.brand ?? "calm-fortress"] ?? BRANDS["calm-fortress"];
  return {
    ...base,
    bgImage: p.bgSrc,
    font: p.font ? `"${p.font}", ${base.font}` : base.font,
    accent: p.accent ?? base.accent,
    bg: p.bg ?? base.bg,
    bg2: p.bg2 ?? base.bg2,
    text: p.textColor ?? base.text,
  };
};
