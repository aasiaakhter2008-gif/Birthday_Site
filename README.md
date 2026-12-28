# Birthday Universe ✨

A cinematic little birthday website: a countdown, a secret password gate, a five-scene animated opening (the background stars gather into a constellation heart → age roller → blooming flower → arrow impact → heart tree), then a scrapbook, "things I love about you" flashcards, a virtual hug, a cake with blow-out-the-candles microphone detection, a handwritten letter, and a grand finale.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
npm run preview  # preview the production build
npm run lint
```

## Make it yours

Everything personal lives in [`src/config.js`](src/config.js):

| Field | What it controls |
| --- | --- |
| `birthday` | ISO date/time the countdown unlocks (also drives the countdown label) |
| `timezone` | IANA timezone used for the countdown label, e.g. `Asia/Karachi` |
| `age` | Age used in the age roller, letter, cake greeting and finale |
| `password` | The secret code asked at the gate |
| `music` | Path to the background track in `public/` |
| `memories` | Photos + captions for the scrapbook (put files in `public/images/`) |
| `reasons` | Cards for the "things I love about you" flashcard stack |
| `letter` | Letter body. Supports `{age}`, `{ageOrdinal}` and `{ageWord}`. The sign-off is added by the letter component |

Notes:

- The floating **music** button only appears after the password gate. Clicking "Unlock Your universe ✨" starts the track, and the button toggles it on/off.
- In the first opening scene, the same 120 background stars swirl together to draw the heart (84 on the outline, 36 in nested inner heart rings). Pressing "Continue" sends them back to their scattered places before the next scene begins.
- The **flower** scene is a hand-built inline SVG: a seed and grass wake up, the stem draws itself, leaves unfurl, a bud swells, and four petal layers (33 petals with veins, shading and dew) swirl open around a golden heart and stamens, finishing with sparkles and pollen motes. The bloom takes about 4.7 seconds before the caption fades in; with reduced motion the finished flower and caption appear straight away.
- The **arrow** scene is a hand-built inline SVG: a glossy gem heart (layered gradients, clipped shine and an idle heartbeat) floats inside orbit rings and twinkling stars while a gold-and-rose arrow bobs on the left. "Release the magic" draws the arrow back, then fires it into the heart — motion trail, screen flash, camera shake, heart squash, ray burst, shockwaves, and a burst of hearts, sparkles and dust motes — before the caption "Straight from my heart to yours." fades in. The sequence takes about 4.2 seconds and then advances to the heart tree; with reduced motion the arrow already rests in the heart and the scene moves on straight away.
- The **heart tree** scene is a hand-built inline SVG: a warm halo, sun and orbit rings frame a deep trunk with spreading roots, branches and a glowing trunk heart, a crown of ~250 scattered heart leaves in plum/rose/warm/gold tones (sunlit from the upper-left), soft canopy light clouds, 28 glowing blossom hearts with halos, grass and tiny blossoms on the mound, plus drifting sparkles, petals and fireflies. The reveal runs about 2.2 seconds (ground → trunk → canopy layers → staggered heart blossoms) and then advances; with reduced motion the finished tree and caption appear straight away.
- The **cake** scene is pure CSS: three shaded frosting layers with piped icing dollops and per-layer decorations, a radial plate, striped candles with flickering radial-gradient flames, and blurred smoke wisps that rise once the candles are blown out. After 1.5 seconds the controls are swapped for the wish card; CSS reserves the controls' space in the meantime so the cake doesn't jump when they disappear. With reduced motion the flames and smoke are static (the smoke stays visible).
- The **letter** arrives in a plum envelope with a lighter flap, glowing wax seal and a folded paper that slides out on hover or keyboard focus. The ruled cream paper fades its paragraphs in one by one, then reveals the signature, the "One last surprise" button, and subtle glows on the heading and sign-off.
- The **cake microphone** needs `https://` (or `localhost`) because of browser permissions. There is always a "Blow manually" fallback.
- If you deploy under a sub-path (for example GitHub Pages project sites), set `base` in `vite.config.js` and prefix the asset paths in `config.js` (or use `import.meta.env.BASE_URL`).
- The 12 scrapbook memories all currently reuse `/images/memory-1.jpg` as placeholders — swap in real photos in `public/images/` and update the `image` paths in `config.js`.
- Fonts (Cormorant Garamond + DM Sans) are loaded from Google Fonts in `index.html`.

## Project structure

```
src/
  App.jsx                  # state machine + music; just wires the sections together
  config.js                # all personal content
  style.css                # single stylesheet
  utils/text.js            # age/date template helpers
  components/
    StarField.jsx           # 120 shared background stars + provider
    starFieldContext.js    # lets HeartStars borrow the star field ref
    Countdown.jsx
    PasswordGate.jsx
    MagicalOpening.jsx     # plays the opening scenes in order
    opening/
      HeartStars.jsx
      AgeRoller.jsx
      BloomingFlower.jsx    # flower scene timeline + caption
      FlowerArt.jsx         # inline SVG flower artwork
      flowerLayers.js       # petal layers + bloom timing constants
      ArrowImpact.jsx       # arrow scene timeline + caption
      ArrowImpactArt.jsx    # inline SVG heart, arrow and burst artwork
      arrowScene.js         # geometry, paths, seeded burst particles + timing
      HeartTreeReveal.jsx  # heart tree scene timeline + caption
      treeScene.js         # geometry, seeded leaf/heart data, timing constants
    Memories.jsx
    Reasons.jsx
    VirtualHug.jsx
    BirthdayCake.jsx
    BirthdayLetter.jsx
    GrandFinale.jsx
```

## Flow

1. **Countdown** until `CONFIG.birthday` (skipped if the date has already passed).
2. **Password gate** → starts the music.
3. **Magical opening** (5 scenes, each with its own button to continue).
4. **Memories → Reasons → Virtual Hug → Cake wish → Letter → Grand Finale**.
5. "Relive the magic" replays the opening and sections without asking for the password again.

Animations use Framer Motion and GSAP, and respect `prefers-reduced-motion`.
