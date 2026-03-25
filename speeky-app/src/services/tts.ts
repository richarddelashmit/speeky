import * as Speech from 'expo-speech';
import { Audio } from 'expo-av';

const API_BASE_URL = 'https://speeky.replit.app';

let currentSound: Audio.Sound | null = null;
let isPlaying = false;

function stripEmojis(text: string): string {
  return text
    .replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}\u{FE0F}\\u{200D}\u{20E3}]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}

async function speakWithElevenLabs(text: string, voiceId: string, serverUrl: string): Promise<boolean> {
  try {
    const res = await fetch(`${serverUrl}/api/tts/elevenlabs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, voice_id: voiceId }),
    });

    if (!res.ok) return false;

    const blob = await res.blob();
    const reader = new FileReader();

    return new Promise((resolve) => {
      reader.onload = async () => {
        try {
          if (currentSound) {
            await currentSound.unloadAsync();
            currentSound = null;
          }

          const { sound } = await Audio.Sound.createAsync(
            { uri: reader.result as string },
            { shouldPlay: true }
          );
          currentSound = sound;

          sound.setOnPlaybackStatusUpdate((status) => {
            if (status.isLoaded && status.didJustFinish) {
              isPlaying = false;
              sound.unloadAsync();
              currentSound = null;
            }
          });

          resolve(true);
        } catch {
          resolve(false);
        }
      };
      reader.onerror = () => resolve(false);
      reader.readAsDataURL(blob);
    });
  } catch {
    return false;
  }
}

function speakWithNativeSpeech(text: string): void {
  Speech.speak(text, {
    language: 'en-US',
    rate: 0.9,
    pitch: 1.1,
    onDone: () => { isPlaying = false; },
    onError: () => { isPlaying = false; },
  });
}

export async function speak(
  phrase: string,
  options: {
    voiceId?: string;
    serverUrl?: string;
    useOnlineVoices?: boolean;
  } = {}
): Promise<void> {
  if (isPlaying) return;
  isPlaying = true;

  const clean = stripEmojis(phrase) || phrase;
  const {
    voiceId = 'el_will',
    serverUrl = API_BASE_URL,
    useOnlineVoices = true,
  } = options;

  if (useOnlineVoices && voiceId) {
    const success = await speakWithElevenLabs(clean, voiceId, serverUrl);
    if (success) return;
  }

  speakWithNativeSpeech(clean);
}

export async function checkServerHealth(serverUrl: string = API_BASE_URL): Promise<{
  available: boolean;
  elevenLabsAvailable: boolean;
}> {
  try {
    const res = await fetch(`${serverUrl}/api/health`, { signal: AbortSignal.timeout(5000) });
    if (!res.ok) return { available: false, elevenLabsAvailable: false };
    const data = await res.json();
    return {
      available: true,
      elevenLabsAvailable: data.elevenlabs_available || false,
    };
  } catch {
    return { available: false, elevenLabsAvailable: false };
  }
}

export function stopSpeaking(): void {
  Speech.stop();
  if (currentSound) {
    currentSound.stopAsync().catch(() => {});
    currentSound.unloadAsync().catch(() => {});
    currentSound = null;
  }
  isPlaying = false;
}
