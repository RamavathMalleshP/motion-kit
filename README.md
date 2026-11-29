# Motion Kit (free, local, unlimited)

Open-source motion graphics templates for YouTubers: intros, lower thirds, title cards, outros, quote cards, transitions, counters, charts and more. Built on [Remotion](https://www.remotion.dev). Renders on your own PC. No credits, no API keys, no subscription.

Contributions welcome: new templates, brand presets and bug fixes. Open an issue or a pull request.

## Demo
| Intro | Lower third (transparent) |
|---|---|
| ![Intro demo](docs/demo-intro.gif) | ![Lower third demo](docs/demo-lower-third.gif) |

Your own template tool for motion graphic clips. No credits, no API, no internet needed to render.

## One-time setup (Windows)
1. Install Node.js LTS from nodejs.org (if `node -v` in PowerShell fails).
2. Download the code: `git clone https://github.com/RamavathMalleshP/motion-kit.git D:\motion-kit` (or use Code > Download ZIP and unzip to `D:\motion-kit`).
3. Open PowerShell:
   cd D:\motion-kit
   npm install

## One-time setup (macOS and Linux)

Install [Node.js LTS](https://nodejs.org/) and Git, then run these commands in Terminal:

```sh
git clone https://github.com/RamavathMalleshP/motion-kit.git
cd motion-kit
npm install
node render.mjs list
```

Render a sample clip from the same folder:

```sh
node render.mjs render intro --title "Hello" --durationSec 2 --out out/hello.mp4
```

The sample is saved as `out/hello.mp4`. Use paths such as `out/my-intro.mp4` in place of the Windows paths in the examples below. The first template listing or render may download Remotion's browser if it is not already cached.

## Make clips
List templates:
   node render.mjs list

Intro:
   node render.mjs render intro --title "Calm Fortress" --subtitle "Stoic wisdom" --brand calm-fortress

Lower third on top of your video (transparent .webm):
   node render.mjs render lower-third --name "Mallesh" --role "Host" --brand deccan-web-studio --transparent

Title card, outro, quote card, transition:
   node render.mjs render title-card --label "PART 1" --title "Control what you can"
   node render.mjs render outro --headline "Thanks for watching" --cta "Subscribe" --handle "@yourhandle"
   node render.mjs render quote-card --quote "Your quote here" --author "Name"
   node render.mjs render transition --transparent

Options on any template:
   --brand calm-fortress | mind-measured | deccan-web-studio
   --durationSec 5        (change clip length)
   --font Lato-Black      (a font from public\fonts-local)
   --accent "#ff8800"     (also --bg --bg2 --textColor)
   --logoSrc C:\path\logo.png   (intro; PNG, JPG, WebP)
   --out D:\clips\my-intro.mp4

Output goes to `D:\motion-kit\out\` by default.
Normal clips are 1920x1080 30fps MP4. `--transparent` makes a .webm with alpha.


## More templates
   node render.mjs render subscribe-button --brand calm-fortress --transparent
   node render.mjs render counter --from 0 --to 100000 --suffix "+" --label "Views"
   node render.mjs render bar-chart --title "Hours per day" --items "Sleep:8,Work:9,Screen:6,Play:2"
   node render.mjs render chat-messages --messages "Hey, free today?|>Yes, what is up?|Need a website"
   node render.mjs render logo-reveal --name "Deccan Web Studio" --tagline "Websites and extensions" --logoSrc C:\path\logo.png
In chat-messages, start a message with > to make it yours (right side).


## Use your own fonts (e.g. from the VES Starter Pack)
Fonts stay on your PC. They are not part of this zip.
1. In PowerShell (adjust the pack path if yours differs):
   Expand-Archive "D:\Skills\Starter Pack 2.0 (VES).zip" D:\Skills\VES
   Copy-Item "D:\Skills\VES\Starter Pack 2.0 (VES)\Fonts\*" D:\motion-kit\public\fonts-local\
2. See the names you can use:
   node render.mjs fonts
3. Use one in any template (name = file name without extension):
   node render.mjs render intro --title "Hello" --font Lato-Black


## Use your own images as backgrounds (e.g. gradients from the VES pack)
Images stay on your PC. They are not part of this zip.
   node render.mjs render title-card --title "Hello" --bgSrc "D:\\Skills\\VES\\...\\00. Gradients Library\\50 Shades of Grey [ Free Starter Pack ].png"
Works on every template except when you use --transparent. PNG, JPG, WebP.


## Big template pack (pick a look with --style)
| Template | Styles | Main options |
|---|---|---|
| text | letters, typewriter, blur, slide-up, scale, wipe, split, wave, glitch, highlight, underline, boxed, flip, tracking, stagger-lines, neon, outline, gradient, shadow-3d, stamp | --text "Hi" --subtitle --size 110 (stagger-lines: "Line 1|Line 2") |
| gradient-bg | dusk, ocean, sunrise, forest, steel, ember, mint, royal, peach, night, gold, aqua, candy, slate, lime, violet, sand, ice, ember2, teal, mango, lavender, cherry, deepsea, plum, emerald, midnight, rose, coffee, sky, sunset, ink, blush, olive, neon, copper | --angle 135 --from "#hex" --to "#hex" |
| animated-bg | particles, grid, waves, bokeh, stripes, rays, glow | --brand |
| location | pin, side | --place --detail --coords |
| date | stamp, calendar, digital, clock, flip | --date "24 Nov 2026" --time "10:10" |
| social | pill, card, square, stack | --platform --handle --iconSrc C:\icon.png (stack: --handles "YouTube @a|Instagram @b") |
| cta | button, square, banner, arrow-down, like | --text |
| callout | line, circle, box | --text --subtext --x 0.4 --y 0.55 (0-1 = screen position) |
| arrow | curved, straight, dashed | --fromX --fromY --toX --toY --text |
| pointer | cursor, hand, dot | --x --y (click spot) |
| infographic | ring, donut, progress, pie, line, compare, icons, steps | --value 72 --label --title --items |
| icon | circle, square, plain | --icon check/cross/star/heart/play/bell/bulb/warning/clock/pin/money/brain --text --iconSrc |
| checklist | check, number, cross | --title --items "A|B|C" |
| highlight | box, zoom-box, spotlight | --x --y --w --h --text (overlay) |
| timer | ring, bar, big, flip | --seconds 90 --label |
| lower-thirds | classic, underline, pill, boxed, split, minimal, gradient, news, corner, stacked, glass, bracket, slash | --name --role --align right --tag LIVE --avatarSrc (transparent by default) |
| intros | classic, split-reveal, zoom-blur, letterbox, curtain, glitch, circle, stack, typewriter, light-sweep, countdown, shutter | --title --subtitle --logoSrc |
| quotes | classic, card, big-mark, typewriter, split, line, highlight-word | --quote --author --highlight word --imageSrc (split) |
| transitions | bars, wipe, circle, diagonal, zoom, push, shutter, blob, glitch, flash, dots, stripes, split, iris-logo | --text or --logoSrc (iris-logo). Use --transparent, put between two clips |
| news | breaking, ticker, headline, source, alert | --headline --tag --items "A|B" (ticker) --text (source) --color "#d62828" |
| captions | pop, highlight, karaoke, box, bounce, minimal | --text "your line" --wordSec 0.35 --chunk 3 --position bottom/middle/top --videoSrc |
| mockup | laptop, phone, browser, tablet | --imageSrc or --videoSrc --caption --url (browser) |
| ranking | list, countdown, podium | --title --items "A|B|C|D|E" |
| timeline | horizontal, vertical | --title --items "1990:Start|2026:Today" |
| versus | split, cards | --items "A|B" --details "a|b" |
| chapter | number, bar, minimal | --number 2 --total 5 --title |
| social-card | notification, comment, post, subscriber-goal | --name --handle --text --likes --goal 1000 --value 870 --avatarSrc |
| accent | confetti, sparkle, burst, scribble-circle, underline-scribble, rings, emoji-rain, hearts | --x --y --emoji "🔥" (use --transparent over video) |
| effect2 | film-burn, rgb-split, pixelate-in, ken-burns, dust, scanlines, glow, cinematic, duotone, zoom-in, zoom-out, rain | --videoSrc or --imageSrc |
| effect | vignette, grain, light-leak, zoom-punch, shake, letterbox, flash, blur-in, vhs, black-white, warm, cool | --videoSrc C:\clip.mp4 (or --imageSrc) |

Examples:
   node render.mjs render text --style neon --text "Stay Calm"
   node render.mjs render infographic --style pie --items "Sleep:8,Work:9,Free:7"
   node render.mjs render effect --style light-leak --videoSrc D:\clips\broll.mp4
   node render.mjs render callout --style circle --text "Click here" --x 0.7 --y 0.3 --transparent
Overlays (callout, arrow, pointer, highlight, transitions, accent, lower-thirds) are best with --transparent.
Transparent clips are always saved as .webm.
For Shorts captions, make the clip as long as your line: --durationSec 6

## Edit the look
- Brand colours and fonts: `src\brands.ts` (colours are placeholders, set your real ones).
- Live preview in browser: `npm run studio`
- Templates: `src\templates\*.tsx`. Add a new one, then register it in `src\Root.tsx`.

## Licence note
Remotion is free for individuals and teams up to 3 people, including commercial video use.
Do not sell or rent this tool itself without checking the Remotion licence:
https://github.com/remotion-dev/remotion/blob/main/LICENSE.md


## License
Motion Kit code: MIT (see LICENSE). Bundled fonts (Cinzel, Inter, Poppins) are under the SIL Open Font License.
Remotion has its own license: free for individuals and small companies; larger companies need a Remotion company license. See remotion.dev/license.
