import React, {useEffect, useState} from "react";
import {continueRender, delayRender, staticFile} from "remotion";

const EXT = /\.(ttf|otf|woff2?)$/i;

/** Loads one font from public/fonts-local (listed in index.json by render.mjs). */
export const useLocalFont = (name?: string) => {
  const [handle] = useState(() => (name ? delayRender(`local font ${name}`) : null));
  useEffect(() => {
    if (!name || handle === null) return;
    (async () => {
      try {
        const res = await fetch(staticFile("fonts-local/index.json"));
        const list: string[] = res.ok ? await res.json() : [];
        const file = list.find((f) => f.replace(EXT, "").toLowerCase() === name.toLowerCase());
        if (!file) {
          console.warn(`Font "${name}" not found in public/fonts-local. Falling back to the brand font.`);
        } else {
          const face = new FontFace(name, `url(${staticFile(`fonts-local/${file}`)})`, {weight: "100 900"});
          await face.load();
          document.fonts.add(face);
        }
      } catch (e) {
        console.warn("Local font failed:", e);
      } finally {
        continueRender(handle);
      }
    })();
  }, [name, handle]);
};

const cache = new Map<React.FC<any>, React.FC<any>>();

/** Wraps a template so it accepts --font <LocalFontName>. */
export const withFont = (C: React.FC<any>): React.FC<any> => {
  let W = cache.get(C);
  if (!W) {
    W = (props: any) => {
      useLocalFont(props.font);
      return <C {...props} />;
    };
    cache.set(C, W);
  }
  return W;
};
