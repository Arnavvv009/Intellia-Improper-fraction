# Intellia — Improper Fractions (Grade 4, Fractions)

A full rebuild of the Intellia learning module — same UI/UX, layout, gamification
architecture, and hybrid audio-narration pipeline as your other modules —
retargeted to **Grade 4 Fractions: Improper Fractions** (Numerator & Denominator,
Improper ↔ Mixed Number conversion, Comparing Improper Fractions).

This build was made by reviewing your uploaded `Intellia-Bar-Graph-master.zip`
reference, which reflects the current, up-to-date architecture. Several things
changed there since the last two modules I built you, and this project adopts
all of them — see below.

## Quick Start

```bash
npm install
npm run dev
```

## 🔧 Bug fix carried forward

The **"Begin Challenge Game!"** button in Simulate → Station D has **no disabled
logic at all** — confirmed by your bar graph reference, which also dropped the
gate entirely. Simulate is a free "explore and discover — no wrong answers!"
space, so progress is never blocked behind a completion check.

## 🖼️ How the story images work now

Your bar graph reference uses real `.png` files (1983×793px, a **20:8 ratio**)
referenced via `<img src="/assets/slideN.png">` in `StoryPhase.jsx` — not inline
SVG like my earlier two modules used.

I don't have access to a diffusion/raster image-generation model in this
environment. To match your pipeline as closely as possible, I hand-built 4
cartoon-style vector illustrations (in the same purple/gold/coral palette as the
app) and **rasterized them to PNG at the exact same 1983×793 dimensions** using
a local SVG-to-PNG renderer, then wired them in exactly like your reference:

- `public/assets/slide1-anatomy-intro.png`
- `public/assets/slide2-numerator-denominator.png`
- `public/assets/slide3-improper-to-mixed.png`
- `public/assets/slide4-mixed-to-improper-comparing.png`

The original vector source files are kept in `public/assets/images/*.svg` if you
want to edit or regenerate them at a different resolution. If you'd like true
AI-generated illustrations instead, you can drop replacement PNGs at the same
filenames/dimensions and nothing else needs to change.

## Other changes adopted from your reference

- **Free navigation**: the top nav bar now lets you jump to any phase at any
  time (previously gated behind completion).
- **Auto badge on Reflect**: `full_journey` now unlocks automatically the
  moment you reach the Reflect phase.
- **Smarter audio generation**: `scripts/generate_audio.js` now automatically
  pulls in every question's text + both hints from `questionBank.js`, plus
  every dataset title from `fractionData.js` — not just the static UI chrome.
  That's 322 phrases total this time (vs. ~19 before), so quiz narration will
  also play instantly once generated.
- **Dynamic question counts**: Play phase now uses `questions.length || 10`
  everywhere instead of a hardcoded `10`, so worlds are robust even if a world
  ever has fewer than 10 questions.

## Audio Narration Setup (ElevenLabs)

Your ElevenLabs API key is already saved in `.env.local`. This sandbox still
can't reach `api.elevenlabs.io` (confirmed via a `403 host_not_allowed`
response), so `src/utils/audioMap.js` is an empty map for now. On your own
machine with internet access:

```bash
npm install
node scripts/generate_audio.js
```

This generates all 322 phrases as `.mp3` files in `public/assets/audio/` and
regenerates `audioMap.js`. Until then, the app narrates everything live via
ElevenLabs (or the browser's built-in speech synthesis as a fallback).

Run `node scripts/clean_audio.js` any time to delete orphaned `.mp3` files.

## What's the same as your other modules
- Phase architecture: Wonder → Story → Simulate → Play → Reflect
- Same `App.css` design system, reused as-is with zero additions this time —
  every new visual (the 3D fraction bars, tables, matching game, sandbox)
  reuses existing generic classes (`view-3d-stage`, `property-match-table`,
  `physics-sandbox`, etc.) exactly like your bar graph reference does
- Same gamification: XP, streak, hearts, hints, stars, 10 worlds, badges,
  localStorage persistence
- Same audio engine (`src/utils/audio.js`, `src/hooks/useAudio.js`)

## What's different (content + a new 3D engine)
- **Topic:** Improper Fractions — Numerator, Denominator, Whole Number Part,
  Remainder; converting improper ⇄ mixed numbers; comparing improper fractions
- **Mascot:** Frac the Fraction Robot
- **New 3D engine:** `src/components/shared/FractionBar3D.jsx` +
  `FractionRotator.jsx` — adapted from your `BarGraph3D.jsx` / `GraphRotator.jsx`
  (same rotate/project/shade math, copied faithfully), but builds a fraction as
  **stacked, segmented 3D columns**: each column is one whole, split into
  `denominator` equal blocks, filled up to the numerator. A dashed line marks
  where "one whole" ends. Drag to rotate; tap segments to "read" values.
- **Simulate stations:** Fraction Anatomy Spinner, Fraction Value Reader,
  Match the Fraction Part, Conversion Sandbox (same 4-station mechanics as your
  reference, retargeted content)
- **Play worlds:** 10 Fraction Worlds, 100 questions in `src/data/questionBank.js`
  — every question carries its own `numerator`/`denominator` so Play always
  renders a live, accurate 3D visual for that exact question (not just a fixed
  dataset). All arithmetic was cross-checked with an automated verification
  script before finalizing.
- **Data model:** `src/data/fractionData.js` — 4 structural parts (Numerator,
  Denominator, Whole Number Part, Remainder) + 4 sample datasets (pizza 7/4,
  chocolate 9/2, ribbon 11/3, juice 13/5), each with 3 boolean traits used by
  the Conversion Sandbox
