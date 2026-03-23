const express = require('express');
const path = require('path');
const OpenAI = require('openai');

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

const PERSONAS = {
  sunny: { name: "Sunny", age: "Child (~8)", gender: "Female", voice: "nova", description: "Bright, cheerful, high-pitched, innocent", instruction: "Speak like a bright, cheerful 8-year-old girl. Your voice should be high-pitched, innocent, and full of wonder. Keep it natural and child-like with simple, enthusiastic delivery." },
  pip: { name: "Pip", age: "Child (~8)", gender: "Male", voice: "echo", description: "Energetic, boyish, excited", instruction: "Speak like an energetic, excited 8-year-old boy. Your voice should be boyish, enthusiastic, and full of energy. Deliver words with natural childlike excitement." },
  maya: { name: "Maya", age: "Adolescent (~14)", gender: "Female", voice: "shimmer", description: "Warm, genuine, teenage inflection", instruction: "Speak like a warm, genuine 14-year-old girl. Your voice should have natural teenage inflection, be conversational and authentic. Not too childish, not too adult." },
  kai: { name: "Kai", age: "Adolescent (~14)", gender: "Male", voice: "ash", description: "Laid-back, relaxed, youthful", instruction: "Speak like a laid-back, relaxed 14-year-old boy. Your voice should be youthful and casual, with a cool, easy-going delivery." },
  riley: { name: "Riley", age: "Older teen (~17)", gender: "Neutral", voice: "fable", description: "Confident, articulate, nearly adult", instruction: "Speak like a confident, articulate 17-year-old. Your voice should be nearly adult-sounding, self-assured, and clear. Gender-neutral delivery." },
  sam: { name: "Sam", age: "Adult", gender: "Neutral", voice: "alloy", description: "Warm, friendly, like a kind teacher", instruction: "Speak like a warm, friendly teacher or caregiver. Your voice should be kind, patient, and reassuring. Clear and gentle delivery." },
  luna: { name: "Luna", age: "Child (~6)", gender: "Female", voice: "nova", description: "Sweet, soft-spoken, dreamy", instruction: "Speak like a sweet, dreamy 6-year-old girl. Your voice should be very soft, gentle, and slightly whispery. Innocent and wonder-filled." },
  max: { name: "Max", age: "Child (~10)", gender: "Male", voice: "echo", description: "Bold, adventurous, confident", instruction: "Speak like a bold, adventurous 10-year-old boy. Your voice should be confident and lively, like someone ready for an adventure." },
  zoe: { name: "Zoe", age: "Adolescent (~12)", gender: "Female", voice: "shimmer", description: "Bright, curious, enthusiastic", instruction: "Speak like a bright, curious 12-year-old girl. Your voice should be enthusiastic and inquisitive, with natural pre-teen energy." },
  alex: { name: "Alex", age: "Older teen (~16)", gender: "Neutral", voice: "alloy", description: "Calm, thoughtful, mature", instruction: "Speak like a calm, thoughtful 16-year-old. Your voice should be measured and mature for your age, with a gentle, reflective quality." },
  jamie: { name: "Jamie", age: "Adult", gender: "Neutral", voice: "fable", description: "Encouraging, patient, supportive", instruction: "Speak like an encouraging, supportive adult. Your voice should be patient and nurturing, like a loving parent or therapist. Warm and steady delivery." }
};

function getOpenAIClient() {
  const baseURL = process.env.AI_INTEGRATIONS_OPENAI_BASE_URL;
  const apiKey = process.env.AI_INTEGRATIONS_OPENAI_API_KEY;
  if (!baseURL || !apiKey) return null;
  return new OpenAI({ baseURL, apiKey });
}

function isElevenLabsAvailable() {
  return !!process.env.ELEVENLABS_API_KEY;
}

app.get('/api/health', (req, res) => {
  const client = getOpenAIClient();
  const elAvailable = isElevenLabsAvailable();
  res.json({
    status: 'ok',
    tts_available: client !== null,
    elevenlabs_available: elAvailable,
    personas_count: Object.keys(PERSONAS).length,
    elevenlabs_count: elAvailable ? Object.keys(ELEVENLABS_VOICES).length : 0
  });
});

app.get('/api/voices', (req, res) => {
  const elAvailable = isElevenLabsAvailable();
  const elVoices = elAvailable
    ? Object.entries(ELEVENLABS_VOICES).map(([id, v]) => ({
        id, name: v.name, age: v.age, gender: v.gender, description: v.description, provider: 'elevenlabs'
      }))
    : [];

  res.json({
    voices: Object.entries(PERSONAS).map(([id, p]) => ({
      id, name: p.name, age: p.age, gender: p.gender, description: p.description, provider: 'openai'
    })),
    elevenlabs_voices: elVoices
  });
});

app.post('/api/tts', async (req, res) => {
  const client = getOpenAIClient();
  if (!client) return res.status(503).json({ detail: 'TTS service not configured' });

  const { text, persona_id } = req.body;
  const persona = PERSONAS[persona_id];
  if (!persona) return res.status(400).json({ detail: `Unknown persona: ${persona_id}` });

  try {
    const response = await client.chat.completions.create({
      model: 'gpt-audio-mini',
      modalities: ['text', 'audio'],
      audio: { voice: persona.voice, format: 'mp3' },
      messages: [
        { role: 'system', content: persona.instruction + ' IMPORTANT: You are a text-to-speech engine. Pronounce every word clearly and naturally. Do not spell out letters individually. Do not add any words. Just speak the exact phrase given.' },
        { role: 'user', content: `Read this aloud naturally as one complete phrase: "${text}"` }
      ]
    });

    const audioData = response.choices[0].message.audio;
    if (!audioData || !audioData.data) {
      return res.status(500).json({ detail: 'No audio generated' });
    }

    const audioBuffer = Buffer.from(audioData.data, 'base64');
    res.set({ 'Content-Type': 'audio/mpeg', 'Content-Disposition': 'inline' });
    res.send(audioBuffer);
  } catch (err) {
    console.error('TTS error:', err.message);
    res.status(500).json({ detail: 'Failed to generate speech audio' });
  }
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
  console.log(`MoodBurst server running on port ${PORT}`);
});
