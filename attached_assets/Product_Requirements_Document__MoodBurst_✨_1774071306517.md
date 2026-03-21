# Product Requirements Document: MoodBurst ✨

**Author:** Manus AI
**Date:** March 21, 2026
**Status:** Implemented Prototype

## 1. Product Overview

### 1.1 Problem Statement
Traditional Augmentative and Alternative Communication (AAC) applications rely on deep, hierarchical symbol grids. While effective for structured communication, this model imposes a high cognitive and working memory burden. For non-speaking children, spontaneous, emotionally driven communication—such as expressing sudden joy, curiosity, or urgent discomfort—is often lost because the moment passes before the child can navigate through multiple pages to find the appropriate word.

### 1.2 Product Vision
MoodBurst is a lightweight, single-screen AAC web application designed to capture spontaneous communication. By utilizing on-device facial expression and hand gesture detection, the application infers the user's emotional state and instantly surfaces a "constellation" of contextually relevant words and phrases. The interface is designed to be whimsical, responsive, and visually saturated with mood-specific colors, transforming the act of communication from a clinical task into an engaging, joyful experience.

### 1.3 Target Audience
- **Primary Users:** Non-speaking or minimally speaking children and adolescents who require a fast, low-friction method for spontaneous expression.
- **Secondary Users:** Caregivers, parents, and speech-language pathologists who facilitate the child's communication and configure the application settings.

---

## 2. Core Features & Interaction Model

### 2.1 Single-Screen Architecture
The application operates entirely on a single fullscreen canvas. There is no navigation hierarchy, no folders, and no pagination. All available vocabulary for the current emotional state is presented simultaneously as floating "bubbles," ensuring that every word is always exactly one tap away.

### 2.2 Expression-Driven Vocabulary Constellations
The core interaction relies on real-time detection of the user's physical expressions to trigger specific vocabulary sets. When a state is triggered, 10 to 14 relevant phrases bloom across the screen.

| Detected Expression | Trigger Condition | Mood State | Example Vocabulary |
| :--- | :--- | :--- | :--- |
| **Smile** | `mouthSmileLeft` + `mouthSmileRight` | 😄 **Happy!** | "YES! 🎉", "AMAZING! ⭐", "More please!" |
| **Raised Brows** | `browInnerUp` + `browOuterUp` | 😲 **Curious!** | "What is that? 👀", "Tell me more!" |
| **Frown + Brow Down** | `mouthFrown` + `browDown` | 😟 **I need help** | "NO ✋", "Stop please", "Hurts 😢" |
| **Jaw Open Wide** | `jawOpen` | 🤩 **Excited!** | "LOOK! 👉", "NOW!", "Watch me! 🌟" |
| **Squint + Cheek Puff** | `eyeSquint` + `cheekPuff` | 😜 **Silly!** | "Chase me! 🏃", "Tickle!", "Boo!" |
| **Lip Pucker** | `mouthPucker` | 🤔 **Wondering...** | "Why? 🤷", "Where are we going?" |
| **Hand on Chin** | Hand landmarks near chin centroid | 🤔 **Wondering...** | "What's happening?", "How?" |
| **Neutral** | Default fallback state | 😐 **Everyday** | "Bathroom", "Hungry 🍕", "Tired 😴" |

### 2.3 Multi-Modal Detection Engine
The application utilizes two concurrent machine learning models running entirely on-device:
- **Facial Expression Detection:** Analyzes 52 facial blendshapes to calculate scores for joy, wonder, need, excitement, playfulness, and questioning.
- **Hand Gesture Detection:** Tracks 21 hand landmarks and compares their normalized coordinates against the lower-face centroid to detect specific poses (e.g., the "thinking pose" where the hand rests on the chin). Hand gestures take priority over facial expressions.

### 2.4 Visual and Auditory Feedback
- **Color as Language:** Each mood state applies a distinct color palette to the entire interface (e.g., golden yellow for Happy, coral red for I need help). This provides immediate, non-textual confirmation of the active state.
- **Whimsical Animations:** Word bubbles float gently, and tapping a word triggers a visual "star pop" animation and a ripple effect, providing rewarding tactile-visual feedback.
- **Speech Ticker:** A persistent bar at the top of the screen displays the most recently spoken phrase. Tapping this bar repeats the phrase, which is critical for ensuring caregivers hear the communication.

---

## 3. Voice and Audio System

Voice identity is a critical component of AAC. MoodBurst provides a comprehensive, dual-engine voice selection system to ensure users have access to age- and gender-appropriate voices.

### 3.1 AI Voice Personas (Cloud TTS)
When connected to the backend proxy server, the application utilizes OpenAI's `gpt-4o-mini-tts` engine to provide 11 distinct, high-quality voice personas. These personas use specific base voices combined with natural language instruction prompting to achieve realistic age and personality characteristics.

| Persona Name | Target Age | Gender | Base Voice Model | Character Description |
| :--- | :--- | :--- | :--- | :--- |
| **Sunny** | Child (~8) | Female | `nova` | Bright, cheerful, high-pitched, innocent |
| **Pip** | Child (~8) | Male | `echo` | Energetic, boyish, excited |
| **Maya** | Adolescent (~14) | Female | `shimmer` | Warm, genuine, teenage inflection |
| **Kai** | Adolescent (~14) | Male | `ash` | Laid-back, relaxed, youthful |
| **Riley** | Older teen (~17) | Neutral | `fable` | Confident, articulate, nearly adult |
| **Sam** | Adult | Neutral | `alloy` | Warm, friendly, like a kind teacher |

### 3.2 Device Voice Fallback (Web Speech API)
If the cloud TTS server is unavailable, or if the user prefers offline operation, the application seamlessly falls back to the browser's native Web Speech API.
- **Categorization:** The system automatically categorizes available device voices by gender and age based on a curated lookup table of known system voice names (e.g., macOS "Junior" is categorized as a child).
- **Pitch Manipulation:** A user-adjustable pitch slider (0.5× to 2.0×) allows caregivers to modify adult system voices to sound younger and more child-like.

---

## 4. Technical Architecture

### 4.1 Frontend Implementation
- **Framework:** Built entirely in vanilla JavaScript (ES Modules), HTML, and CSS. No heavy frontend frameworks (like React or Vue) are used, ensuring maximum performance and a minimal footprint.
- **File Structure:** The entire frontend application is contained within a single `index.html` file (~80KB), making it highly portable and capable of running completely offline once cached.
- **Machine Learning:** Integrates Google MediaPipe Tasks Vision (v0.10.14) via CDN. Models are loaded into memory and executed via WebGL, ensuring ~30fps real-time detection without server latency.
- **PWA Capabilities:** Designed to function as a Progressive Web App. When added to an iPad Home Screen, it runs in a chromeless, fullscreen mode indistinguishable from a native iOS application.

### 4.2 Backend Proxy (Optional)
- **Framework:** A lightweight Python server built with FastAPI and Uvicorn.
- **Purpose:** Securely proxies requests to the OpenAI TTS API, ensuring API keys are not exposed to the client browser.
- **Endpoints:**
  - `GET /api/voices`: Returns the list of available AI personas.
  - `POST /api/tts`: Accepts text and a persona ID, requests the audio stream from OpenAI, and returns the binary audio blob to the client.
  - `GET /api/health`: Provides server status and TTS availability checks.

### 4.3 Development Environment Constraint
Future iterations, custom integrations, or team handoffs for this web application should assume **Replit** as the primary development environment. The architecture (a static frontend paired with a lightweight Python backend) is explicitly designed to be instantly deployable and runnable within a standard Replit workspace.

---

## 5. Configuration and Settings

Caregivers can access a settings panel (via the ⚙️ icon) to customize the application behavior for the specific needs of the child:

1. **Speak words aloud:** Toggles text-to-speech output on or off.
2. **Show camera preview:** Toggles a small picture-in-picture mirror in the corner, allowing the user to see their own expressions.
3. **Demo mode:** Automatically cycles through all mood states for demonstration and testing purposes.
4. **Voice Selection:** Opens the dual-tab voice picker (AI Voices vs. Device Voices) with filtering and pitch controls.
5. **Mood hold time:** Configures the debounce duration required to trigger a mood change. Options include Fast (0.8s), Normal (1.2s), Slow (2s), and Very slow (3s). This prevents accidental triggers from fleeting micro-expressions.
6. **Gesture Guide:** A visual reference legend showing which facial expressions and hand gestures trigger which mood states.

---

## 6. Limitations and Future Scope

### 6.1 Current Limitations
- **Vocabulary Size:** The application is intentionally limited to ~70 high-impact words across 7 states. It is not a replacement for a comprehensive AAC system.
- **Lighting Dependency:** MediaPipe requires adequate ambient lighting to accurately detect facial blendshapes and hand landmarks.
- **API Dependency:** The high-quality AI child voices require an active internet connection and a valid OpenAI API key hosted on the backend.

### 6.2 Future Enhancements
- **Custom Vocabulary:** Implement a caregiver interface to edit, add, or remove words within specific mood constellations.
- **Gaze Tracking:** Utilize MediaPipe iris landmarks to allow eye-gaze selection of word bubbles for users with severe motor impairments.
- **Head Gestures:** Implement detection for nodding (Yes) and shaking the head (No) using face landmark movement vectors.
- **Symbol Integration:** Add optional support for standard AAC symbol libraries (e.g., PCS, SymbolStix) to appear alongside the text in the bubbles.
