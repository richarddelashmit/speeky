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
  images/              - 250 custom cartoon-style PNG bubble images (97 main + 153 sub-menu)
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
- **Image Bubbles**: 247 custom cartoon PNGs (97 main + 150 sub-menu) mapped via `PHRASE_IMAGE_MAP` + `getImageForPhrase()`. Image bubbles use `.bubble-img-wrap` (72×72px circle, 90×90 highlighted) + `.bubble-label`. Text-only fallback via `.text-only` class when no image match. RefinedGlow design: purple accent glow on highlight `rgba(108,92,231,0.45)`. All 250 phrases have matching images.
- **Branch indicator**: Bubbles with sub-menus show a bouncing purple "+" badge (`.branch-badge`) on the top-right corner of the image circle. Uses `bounce-badge` animation (2s ease-in-out infinite). Badge has gradient background matching accent color. For text-only bubbles, badge appears inline after text. SW cache: `speeky-v5`.
- Bubble placement uses circular layout with measure-then-position approach. Image bubbles use fixed 110px outer size for radius calc (highlight scale 1.3×). Text-only bubbles: rendered off-screen first, measured via rAF, radius computed using chord formula with iterative font/padding shrink (up to 5 attempts). Layout generation token prevents stale rAF races.
- Mood indicator (emoji + label) centered inside `#bubbles-container` absolutely positioned at center of bubble ring.
- Slider midpoint = 12 o'clock, both extremes = 6 o'clock; right = clockwise, left = counter-clockwise
- SVG selection ring with arrow pointer inside bubble circle rotates to track highlighted bubble
- Highlighted bubble gets scale/glow effect via `.highlighted` class
- Hand gestures take priority over facial expressions for mood detection

## iPad Native App (Expo/React Native)

### Location
`speeky-app/` — iPad-only Expo/React Native app (expo-router, TypeScript)

### Architecture
- **Framework**: Expo SDK 52, expo-router, React Native with TypeScript
- **State**: Custom hook `useSpeekyState` manages all app state (mood, phrases, branches, settings)
- **TTS**: Dual-engine — online ElevenLabs via existing Express backend + offline expo-speech fallback
- **Face Detection**: MediaPipe via hidden WebView (same detection logic as web app)
- **Navigation**: Single-screen app with settings modal (no tab bar)

### File Structure
```
speeky-app/
  app/
    _layout.tsx          - Root layout with SafeAreaProvider
    index.tsx            - Main Speeky screen
  src/
    components/
      Bubble.tsx         - Individual bubble with image/text, animations, ripple
      BubbleRing.tsx     - Circular layout of bubbles around mood indicator
      MoodIndicator.tsx  - Center mood emoji + label
      Ticker.tsx         - Top bar showing last spoken phrase
      CategorySlider.tsx - Bottom mood category selector
      BackButton.tsx     - Branch navigation with breadcrumb
      SettingsModal.tsx  - Caregiver settings (hold time, voice, theme, gesture guide)
      FaceDetectionWebView.tsx - Hidden WebView running MediaPipe face detection
    data/
      moods.ts           - 8 mood categories with phrases, colors, gradients
      branches.ts        - Sub-phrase expansion map (~30 expandable phrases)
      imageMap.ts        - 247 AAC image assets + phrase-to-image lookup
      themes.ts          - 7 background themes + gesture guide data
      voices.ts          - ElevenLabs voice catalog
    services/
      tts.ts             - Text-to-speech service (ElevenLabs + expo-speech)
      faceDetection.ts   - Mood detection from blendshapes + MediaPipe WebView HTML
    hooks/
      useSpeekyState.ts  - Central state management hook
  assets/
    images/              - 247 bundled AAC symbol PNGs
    icon.png             - App icon
  app.json               - Expo config (iPad-only, camera permissions)
  package.json           - Dependencies
  tsconfig.json          - TypeScript config
  babel.config.js        - Babel with reanimated plugin
  metro.config.js        - Metro bundler config
```

### Key Config
- iPad-only: `ios.isTabletOnly: true` in app.json
- Camera permission for face detection
- Backend URL defaults to `https://speeky.replit.app`
