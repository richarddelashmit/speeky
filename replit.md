# Speeky - Expression-Driven AAC App

## Overview
Speeky is a lightweight, single-screen AAC (Augmentative and Alternative Communication) web application designed for non-speaking children. It uses on-device facial expression and hand gesture detection to infer the user's emotional state and instantly surfaces contextually relevant vocabulary as floating "bubbles."

## Architecture
- **Frontend**: Vanilla JavaScript (ES Modules), HTML, and CSS in a single `public/index.html` file
- **Server**: Express.js static file server (`server.js`) on port 5000 with ElevenLabs TTS proxy endpoints
- **ML**: Google MediaPipe Tasks Vision v0.10.14 loaded via CDN for real-time face and hand detection
- **TTS**: ElevenLabs TTS only (10 curated voices via `eleven_turbo_v2_5` model)
- **PWA**: Service worker (`public/sw.js`) and manifest (`public/manifest.json`) for offline/home-screen use

## File Structure
```
server.js              - Express static server (port 5000) + ElevenLabs TTS endpoints
public/
  index.html           - Complete single-page app (~2300 lines)
  manifest.json        - PWA manifest
  sw.js                - Service worker for offline caching (cache: speeky-v4)
  icon-192.svg         - PWA icon (192x192)
  icon-512.svg         - PWA icon (512x512)
  images/              - 247 custom cartoon-style PNG bubble images (97 main + 150 sub-menu)
```

## Key Features
- **8 Mood States**: Happy, Curious, I Need Help, Frustrated, Excited, Silly, Wondering, Everyday
- **~84 vocabulary phrases** across all mood states, displayed as floating bubbles
- **Contextual phrase branching**: Tapping a bubble with a ▸ indicator drills into related follow-up phrases (mind-map style). ~30 phrases have branches with 5-8 contextual sub-options each. Back button + breadcrumb trail for navigation.
- **Facial Expression Detection**: Smile, raised brows, frown, jaw open, squint, lip pucker
- **Hand Gesture Detection**: Hand-on-chin triggers "Wondering" mood
- **Mood-specific color palettes** applied to the entire interface
- **Configurable debounce** (0.8s to 3s) to prevent accidental triggers
- **ElevenLabs voice selection** (10 curated voices): Will, Sarah, Charlie, Lily, James, Aria, George, Matilda, Brian, Jessica
- **Demo mode** that auto-cycles through all mood states
- **Settings panel** with speak toggle, camera preview, voice picker, gesture guide

## API Endpoints
- `GET /api/health` - Health check, reports ElevenLabs availability
- `GET /api/voices` - Lists all ElevenLabs voices with metadata (name, gender, age, description)
- `POST /api/tts/elevenlabs` - Generates speech via ElevenLabs (JSON body: `{text, voice_id}`, returns MP3)

## Technical Notes
- ElevenLabs API key stored in `ELEVENLABS_API_KEY` environment secret
- Default voice: `el_will` (Will - friendly young male)
- If ElevenLabs is unavailable, speech silently fails (no device voice fallback)
- Emoji text is stripped from phrases before sending to TTS using Unicode property escapes
- MediaPipe tries GPU delegate first, falls back to CPU if WebGL unavailable
- Camera access required for expression detection; graceful fallback to demo mode
- **Image Bubbles**: 247 custom cartoon PNGs (97 main + 150 sub-menu) mapped via `PHRASE_IMAGE_MAP` + `getImageForPhrase()`. Image bubbles use `.bubble-img-wrap` (72×72px circle, 90×90 highlighted) + `.bubble-label`. Text-only fallback via `.text-only` class when no image match. RefinedGlow design: purple accent glow on highlight `rgba(108,92,231,0.45)`. Only 5 phrases lack images: Sophia goofball/chungus (personal), Peek-a-boo (hyphen variant matched), and cover ears/favorite book/one more page (not yet provided).
- **Branch indicator**: Bubbles with sub-menus show a bouncing purple "+" badge (`.branch-badge`) on the top-right corner of the image circle. Uses `bounce-badge` animation (2s ease-in-out infinite). Badge has gradient background matching accent color. For text-only bubbles, badge appears inline after text. SW cache: `speeky-v5`.
- Bubble placement uses circular layout with measure-then-position approach. Image bubbles use fixed 110px outer size for radius calc (highlight scale 1.3×). Text-only bubbles: rendered off-screen first, measured via rAF, radius computed using chord formula with iterative font/padding shrink (up to 5 attempts). Layout generation token prevents stale rAF races.
- Mood indicator (emoji + label) centered inside `#bubbles-container` absolutely positioned at center of bubble ring.
- Slider midpoint = 12 o'clock, both extremes = 6 o'clock; right = clockwise, left = counter-clockwise
- SVG selection ring with arrow pointer inside bubble circle rotates to track highlighted bubble
- Highlighted bubble gets scale/glow effect via `.highlighted` class
- Hand gestures take priority over facial expressions for mood detection
