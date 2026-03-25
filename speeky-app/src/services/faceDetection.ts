export type MoodKey = 'happy' | 'curious' | 'need' | 'excited' | 'silly' | 'wondering' | 'frustrated' | 'everyday';

export interface BlendshapeData {
  mouthSmileLeft: number;
  mouthSmileRight: number;
  browInnerUp: number;
  browOuterUpLeft: number;
  browOuterUpRight: number;
  mouthFrownLeft: number;
  mouthFrownRight: number;
  browDownLeft: number;
  browDownRight: number;
  jawOpen: number;
  eyeSquintLeft: number;
  eyeSquintRight: number;
  cheekPuff: number;
  mouthPucker: number;
  noseSneerLeft: number;
  noseSneerRight: number;
  mouthPressLeft: number;
  mouthPressRight: number;
  mouthStretchLeft: number;
  mouthStretchRight: number;
}

export interface DetectionResult {
  blendshapes: Partial<BlendshapeData>;
  handNearFace?: boolean;
  handNearEar?: boolean;
  handNearChin?: boolean;
}

export function detectMoodFromDetection(result: DetectionResult): MoodKey {
  if (result.handNearChin) return 'wondering';
  if (result.handNearEar || result.handNearFace) return 'need';

  return detectMoodFromBlendshapes(result.blendshapes);
}

export function detectMoodFromBlendshapes(shapes: Partial<BlendshapeData>): MoodKey {
  const smileL = shapes.mouthSmileLeft || 0;
  const smileR = shapes.mouthSmileRight || 0;
  const browInnerUp = shapes.browInnerUp || 0;
  const browOuterUpL = shapes.browOuterUpLeft || 0;
  const browOuterUpR = shapes.browOuterUpRight || 0;
  const mouthFrownL = shapes.mouthFrownLeft || 0;
  const mouthFrownR = shapes.mouthFrownRight || 0;
  const browDownL = shapes.browDownLeft || 0;
  const browDownR = shapes.browDownRight || 0;
  const jawOpen = shapes.jawOpen || 0;
  const eyeSquintL = shapes.eyeSquintLeft || 0;
  const eyeSquintR = shapes.eyeSquintRight || 0;
  const cheekPuff = shapes.cheekPuff || 0;
  const mouthPucker = shapes.mouthPucker || 0;
  const noseWrinkleL = shapes.noseSneerLeft || 0;
  const noseWrinkleR = shapes.noseSneerRight || 0;
  const mouthPressL = shapes.mouthPressLeft || 0;
  const mouthPressR = shapes.mouthPressRight || 0;

  if (eyeSquintL > 0.4 && eyeSquintR > 0.4 && cheekPuff > 0.3) return 'silly';

  const browDownAvg = (browDownL + browDownR) / 2;
  const frownAvg = (mouthFrownL + mouthFrownR) / 2;
  const noseSneerAvg = (noseWrinkleL + noseWrinkleR) / 2;
  const mouthPressAvg = (mouthPressL + mouthPressR) / 2;

  if (browDownAvg > 0.25 && (noseSneerAvg > 0.15 || (frownAvg > 0.2 && eyeSquintL > 0.2 && eyeSquintR > 0.2))) return 'frustrated';
  if (browDownAvg > 0.3 && mouthPressAvg > 0.2 && smileL < 0.2 && smileR < 0.2) return 'frustrated';
  if (frownAvg > 0.25 && browDownAvg > 0.2 && noseSneerAvg > 0.12) return 'frustrated';
  if (frownAvg > 0.35 && smileL < 0.15 && smileR < 0.15) return 'frustrated';

  if (jawOpen > 0.5) return 'excited';
  if (smileL > 0.5 && smileR > 0.5) return 'happy';
  if (browInnerUp > 0.4 && (browOuterUpL > 0.3 || browOuterUpR > 0.3)) return 'curious';
  if (mouthPucker > 0.4) return 'wondering';

  return 'everyday';
}

export const MEDIAPIPE_WEBVIEW_HTML = `
<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
  body { margin: 0; background: #000; overflow: hidden; }
  video { width: 1px; height: 1px; position: absolute; opacity: 0; }
  canvas { display: none; }
</style>
</head>
<body>
<video id="video" autoplay playsinline muted></video>
<canvas id="canvas"></canvas>
<script type="module">
import { FaceLandmarker, HandLandmarker, FilesetResolver } from 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs';

let faceLandmarker = null;
let handLandmarker = null;
let running = false;

async function init() {
  try {
    const vision = await FilesetResolver.forVisionTasks(
      'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm'
    );

    async function createFace(delegate) {
      return FaceLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task',
          delegate
        },
        runningMode: 'VIDEO',
        numFaces: 1,
        outputFaceBlendshapes: true,
        outputFacialTransformationMatrixes: false
      });
    }

    async function createHand(delegate) {
      return HandLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
          delegate
        },
        runningMode: 'VIDEO',
        numHands: 1
      });
    }

    try { faceLandmarker = await createFace('GPU'); }
    catch(e) { faceLandmarker = await createFace('CPU'); }

    try { handLandmarker = await createHand('GPU'); }
    catch(e) { handLandmarker = await createHand('CPU'); }

    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'user', width: { ideal: 320 }, height: { ideal: 240 } },
      audio: false
    });

    const video = document.getElementById('video');
    video.srcObject = stream;
    await video.play();

    running = true;
    window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'ready' }));
    detectLoop(video);
  } catch(err) {
    window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'error', message: err.message }));
  }
}

function detectLoop(video) {
  if (!running || !faceLandmarker) return;

  const now = performance.now();
  try {
    const faceResult = faceLandmarker.detectForVideo(video, now);
    let handResult = null;
    try { handResult = handLandmarker ? handLandmarker.detectForVideo(video, now) : null; }
    catch(e) {}

    const msg = { type: 'detection', blendshapes: {}, handNearFace: false, handNearEar: false, handNearChin: false };

    if (faceResult && faceResult.faceBlendshapes && faceResult.faceBlendshapes.length > 0) {
      for (const bs of faceResult.faceBlendshapes[0].categories) {
        msg.blendshapes[bs.categoryName] = bs.score;
      }
    }

    if (handResult && handResult.landmarks && handResult.landmarks.length > 0 &&
        faceResult && faceResult.faceLandmarks && faceResult.faceLandmarks.length > 0) {
      const hand = handResult.landmarks[0];
      const face = faceResult.faceLandmarks[0];
      const chin = face[152];
      const leftEar = face[234];
      const rightEar = face[454];
      const leftTemple = face[127];
      const rightTemple = face[356];

      if (chin && hand[8] && hand[4] && hand[0]) {
        const hcY = (hand[8].y + hand[4].y + hand[0].y) / 3;
        const hcX = (hand[8].x + hand[4].x + hand[0].x) / 3;

        const chinDist = Math.sqrt(Math.pow(hcX - chin.x, 2) + Math.pow(hcY - chin.y, 2));
        if (chinDist < 0.15) msg.handNearChin = true;

        if (leftEar) {
          const d = Math.sqrt(Math.pow(hcX - leftEar.x, 2) + Math.pow(hcY - leftEar.y, 2));
          if (d < 0.18) msg.handNearEar = true;
        }
        if (rightEar) {
          const d = Math.sqrt(Math.pow(hcX - rightEar.x, 2) + Math.pow(hcY - rightEar.y, 2));
          if (d < 0.18) msg.handNearEar = true;
        }
        if (leftTemple) {
          const d = Math.sqrt(Math.pow(hcX - leftTemple.x, 2) + Math.pow(hcY - leftTemple.y, 2));
          if (d < 0.15) msg.handNearFace = true;
        }
        if (rightTemple) {
          const d = Math.sqrt(Math.pow(hcX - rightTemple.x, 2) + Math.pow(hcY - rightTemple.y, 2));
          if (d < 0.15) msg.handNearFace = true;
        }
      }
    }

    window.ReactNativeWebView.postMessage(JSON.stringify(msg));
  } catch(e) {}

  requestAnimationFrame(() => detectLoop(video));
}

init();
</script>
</body>
</html>
`;
