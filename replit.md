# MoodBurst - Expression-Driven AAC App

## Overview
MoodBurst is a lightweight, single-screen AAC (Augmentative and Alternative Communication) web application designed for non-speaking children. It uses on-device facial expression and hand gesture detection to infer the user's emotional state and instantly surfaces contextually relevant vocabulary as floating "bubbles."

## Architecture
- **Frontend**: Vanilla JavaScript (ES Modules), HTML, and CSS in a single `public/index.html` file
- **Server**: Express.js static file server (`server.js`) on port 5000
- **ML**: Google MediaPipe Tasks Vision v0.10.14 loaded via CDN for real-time face and hand detection
- **TTS**: Web Speech API for device voice synthesis (AI cloud voices planned for Task #2)
- **PWA**: Service worker (`public/sw.js`) and manifest (`public/manifest.json`) for offline/home-screen use

## File Structure
```
server.js              - Express static file server (port 5000)
public/
  index.html           - Complete single-page app (~1300 lines)
  manifest.json        - PWA manifest
  sw.js                - Service worker for offline caching
  icon-192.svg         - PWA icon (192x192)
  icon-512.svg         - PWA icon (512x512)
```

## Key Features
- **7 Mood States**: Happy, Curious, I Need Help, Excited, Silly, Wondering, Everyday
- **~70 vocabulary phrases** across all mood states, displayed as floating bubbles
- **Facial Expression Detection**: Smile, raised brows, frown, jaw open, squint, lip pucker
- **Hand Gesture Detection**: Hand-on-chin triggers "Wondering" mood
- **Mood-specific color palettes** applied to the entire interface
- **Configurable debounce** (0.8s to 3s) to prevent accidental triggers
- **Device voice selection** with gender/age categorization and pitch adjustment
- **Demo mode** that auto-cycles through all mood states
- **Settings panel** with speak toggle, camera preview, voice picker, gesture guide

## Technical Notes
- MediaPipe tries GPU delegate first, falls back to CPU if WebGL unavailable
- Camera access required for expression detection; graceful fallback to demo mode
- Voice categorization uses a curated lookup table of known system voice names
- Bubble placement uses collision avoidance with random positioning
- Hand gestures take priority over facial expressions for mood detection
