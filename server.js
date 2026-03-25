const express = require('express');
const path = require('path');

const app = express();
const PORT = 5000;

app.use(express.json());

if (process.env.NODE_ENV !== 'production') {
  app.use((req, res, next) => {
    res.set('Cache-Control', 'no-store, no-cache, must-revalidate');
    res.set('Pragma', 'no-cache');
    next();
  });
}

const ELEVENLABS_VOICES = {
  el_jessica: { name: "Jessica", voice_id: "cgSgspJ2msm6clMCkdW9", age: "Young", gender: "Female", description: "Playful, bright, warm" },
  el_lily: { name: "Lily", voice_id: "pFZP5JQG7iQjIQuC4Bku", age: "Young", gender: "Female", description: "Velvety, confident, British" },
  el_alice: { name: "Alice", voice_id: "Xb7hH8MSUJpSbSDYk0k2", age: "Adult", gender: "Female", description: "Clear, engaging, educator" },
  el_matilda: { name: "Matilda", voice_id: "XrExE9yKIg1WjnnlVkGX", age: "Adult", gender: "Female", description: "Knowledgeable, upbeat" },
  el_charlie: { name: "Charlie", voice_id: "IKne3meq5aSn9XLyUdCD", age: "Young", gender: "Male", description: "Confident, energetic" },
  el_will: { name: "Will", voice_id: "bIHbv24MWmeRgasZH58o", age: "Young", gender: "Male", description: "Relaxed, optimistic, chill" },
  el_liam: { name: "Liam", voice_id: "TX3LPaxmHKxFdv7VOQHJ", age: "Young", gender: "Male", description: "Energetic, social, confident" },
  el_river: { name: "River", voice_id: "SAz9YHcvj6GT2YYXdXww", age: "Adult", gender: "Neutral", description: "Relaxed, calm, informative" },
  el_bella: { name: "Bella", voice_id: "hpp4J3VqNfWAUOO0d1Us", age: "Adult", gender: "Female", description: "Professional, bright, warm" },
  el_chris: { name: "Chris", voice_id: "iP95p4xoKVk53GoZ742B", age: "Adult", gender: "Male", description: "Charming, down-to-earth" }
};

function isElevenLabsAvailable() {
  return !!process.env.ELEVENLABS_API_KEY;
}

app.get('/api/health', (req, res) => {
  const elAvailable = isElevenLabsAvailable();
  res.json({
    status: 'ok',
    elevenlabs_available: elAvailable,
    elevenlabs_count: elAvailable ? Object.keys(ELEVENLABS_VOICES).length : 0
  });
});

app.get('/api/voices', (req, res) => {
  const elAvailable = isElevenLabsAvailable();
  const voices = elAvailable
    ? Object.entries(ELEVENLABS_VOICES).map(([id, v]) => ({
        id, name: v.name, age: v.age, gender: v.gender, description: v.description
      }))
    : [];
  res.json({ voices });
});

app.post('/api/tts/elevenlabs', async (req, res) => {
  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) return res.status(503).json({ detail: 'ElevenLabs not configured' });

  const { text, voice_id } = req.body;
  const voiceEntry = ELEVENLABS_VOICES[voice_id];
  if (!voiceEntry) return res.status(400).json({ detail: `Unknown voice: ${voice_id}` });

  try {
    const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceEntry.voice_id}`, {
      method: 'POST',
      headers: {
        'xi-api-key': apiKey,
        'Content-Type': 'application/json',
        'Accept': 'audio/mpeg'
      },
      body: JSON.stringify({
        text,
        model_id: 'eleven_turbo_v2_5',
        voice_settings: { stability: 0.5, similarity_boost: 0.75 }
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('ElevenLabs API error:', response.status, errText);
      return res.status(500).json({ detail: 'Failed to generate speech audio' });
    }

    const arrayBuffer = await response.arrayBuffer();
    res.set({ 'Content-Type': 'audio/mpeg', 'Content-Disposition': 'inline' });
    res.send(Buffer.from(arrayBuffer));
  } catch (err) {
    console.error('ElevenLabs TTS error:', err.message);
    res.status(500).json({ detail: 'Failed to generate speech audio' });
  }
});

app.use(express.static(path.join(__dirname, 'public')));

app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Speeky server running on port ${PORT}`);
});
