export interface VoiceInfo {
  id: string;
  name: string;
  age: string;
  gender: string;
  description: string;
}

export const ELEVENLABS_VOICES: VoiceInfo[] = [
  { id: 'el_jessica', name: 'Jessica', age: 'Young', gender: 'Female', description: 'Playful, bright, warm' },
  { id: 'el_lily', name: 'Lily', age: 'Young', gender: 'Female', description: 'Velvety, confident, British' },
  { id: 'el_alice', name: 'Alice', age: 'Adult', gender: 'Female', description: 'Clear, engaging, educator' },
  { id: 'el_matilda', name: 'Matilda', age: 'Adult', gender: 'Female', description: 'Knowledgeable, upbeat' },
  { id: 'el_charlie', name: 'Charlie', age: 'Young', gender: 'Male', description: 'Confident, energetic' },
  { id: 'el_will', name: 'Will', age: 'Young', gender: 'Male', description: 'Relaxed, optimistic, chill' },
  { id: 'el_liam', name: 'Liam', age: 'Young', gender: 'Male', description: 'Energetic, social, confident' },
  { id: 'el_river', name: 'River', age: 'Adult', gender: 'Neutral', description: 'Relaxed, calm, informative' },
  { id: 'el_bella', name: 'Bella', age: 'Adult', gender: 'Female', description: 'Professional, bright, warm' },
  { id: 'el_chris', name: 'Chris', age: 'Adult', gender: 'Male', description: 'Charming, down-to-earth' },
];
