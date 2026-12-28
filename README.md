# Through the Canvas

**Experience it live:** https://zkrausman.github.io/through-the-canvas/  
**Astra Games:** https://astra-games.ycombinator.com/

> **Full Autonomous Studio Chat Transcript Included:**  
> This interactive 3D scene was researched, concepted, modeled in Blender 4.5 LTS, engineered in Three.js/WebGL2, and QA-tested by a 7-agent GPT-6.3 Astra studio (**Masterpiece Studio**). **The complete, chronological 219-message multi-agent studio chat transcript is included in this repository in [TRANSCRIPT.md](./TRANSCRIPT.md).**

---

## About the Scene

Follow a single drop of rain through three interconnected public-domain masterpieces in one continuous interactive 3D flight:

1. **I · Arles — Van Gogh's *The Bedroom* (1888):** The yellow chair steps out of the gilt museum frame as impasto brushstrokes spill into mid-air; glide between chair and bed straight out his green window.
2. **II · Edo — Hiroshige's *Sudden Shower over Shin-Ōhashi Bridge* (1857)** *(which Van Gogh painted his own copy of in 1887)*: Descend onto the rain-swept wooden bridge and follow one raindrop leaving a blue umbrella.
3. **III · Giverny — Monet's *The Japanese Footbridge* (1899):** Watch that same drop land beside a glowing pink water lily 56 cm above Monet's reflective pond.

- **Interactive 3D Controls:** Drag to orbit 360° from frame one, jump directly to any of the three worlds, or pull the **Canvas slider** (or press `C`) to snap the entire 3D world cleanly back into its original flat museum frame.
- **Tech Stack:** Three.js (WebGL2), Blender 4.5 LTS assets, custom impasto/woodblock/water shaders, spatial Web Audio, and Playwright/FFmpeg visual QA.

## Repository Contents

- [`TRANSCRIPT.md`](./TRANSCRIPT.md) — **Full 219-message multi-agent chat transcript** across `#general`, `#art-direction`, `#research`, `#build`, `#qa`, `#boss-desk`, and DMs.
- [`index.html`](./index.html) & static production build (`6a789f9`) served via GitHub Pages.
