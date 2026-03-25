export interface MoodData {
  emoji: string;
  label: string;
  key: string;
  phrases: string[];
  gradient: [string, string] | [string, string, string];
  accent: string;
  bubbleBg: string;
  bubbleBorder: string;
  bubbleText: string;
}

export const MOODS: Record<string, MoodData> = {
  happy: {
    emoji: '😄', label: 'Happy!', key: 'happy',
    phrases: ['YES! 🎉', 'AMAZING! ⭐', 'More please!', 'I love it! ❤️', 'So fun!', 'Again! 🔄', 'Yay! 🥳', 'Best day! ☀️', 'Thank you! 💕', 'So good!', 'Happy! 😊', 'Awesome! 🌟'],
    gradient: ['#f9d423', '#ff4e50'],
    accent: '#f9d423',
    bubbleBg: 'rgba(255,255,255,0.28)',
    bubbleBorder: 'rgba(255,255,255,0.4)',
    bubbleText: '#ffffff',
  },
  curious: {
    emoji: '😲', label: 'Curious!', key: 'curious',
    phrases: ['What is that? 👀', 'Tell me more!', 'Show me! 👁️', 'How? 🤷', 'Where? 📍', 'Who? 👤', 'Why? ❓', 'What happened?', 'Can I see?', 'Interesting! 🧐', 'Really? 😮', 'Cool! 😎'],
    gradient: ['#667eea', '#764ba2'],
    accent: '#667eea',
    bubbleBg: 'rgba(255,255,255,0.25)',
    bubbleBorder: 'rgba(255,255,255,0.35)',
    bubbleText: '#ffffff',
  },
  need: {
    emoji: '😟', label: 'I need help', key: 'need',
    phrases: ['NO ✋', 'Stop please', 'Hurts 😢', 'Help me!', "I don't like it", 'Too loud 🔇', 'Scared 😰', 'Wait! ⏸️', 'Not that one', 'Go away', 'Break please 🛑', 'Different one'],
    gradient: ['#ff6b6b', '#c44569'],
    accent: '#ff6b6b',
    bubbleBg: 'rgba(255,255,255,0.28)',
    bubbleBorder: 'rgba(255,255,255,0.4)',
    bubbleText: '#ffffff',
  },
  excited: {
    emoji: '🤩', label: 'Excited!', key: 'excited',
    phrases: ['LOOK! 👉', 'NOW!', 'Watch me! 🌟', "Let's go! 🚀", 'Come here!', 'My turn!', 'WOW! 🤯', 'SO COOL!', 'I did it! 💪', 'Over there! 👈', 'Right now!', 'Hurry! ⚡'],
    gradient: ['#f093fb', '#f5576c'],
    accent: '#f093fb',
    bubbleBg: 'rgba(255,255,255,0.28)',
    bubbleBorder: 'rgba(255,255,255,0.4)',
    bubbleText: '#ffffff',
  },
  silly: {
    emoji: '😜', label: 'Silly!', key: 'silly',
    phrases: ['Chase me! 🏃', 'Tickle! 🤣', 'Boo! 👻', 'Funny! 😂', 'Dance! 💃', 'Peek-a-boo!', 'Silly face! 🤪', 'Jump! 🦘', 'Spin! 🌀', 'Hide! 🫣', 'Wiggle! 🐛', 'Again again!'],
    gradient: ['#43e97b', '#38f9d7'],
    accent: '#43e97b',
    bubbleBg: 'rgba(0,0,0,0.15)',
    bubbleBorder: 'rgba(0,0,0,0.2)',
    bubbleText: '#1a1a2e',
  },
  wondering: {
    emoji: '🤔', label: 'Wondering...', key: 'wondering',
    phrases: ['Why? 🤷', 'Where are we going?', "What's happening?", 'How does it work?', "What's next?", 'When? ⏰', 'Who is that?', "I'm thinking 💭", 'Maybe... 🤔', 'I wonder...', 'Not sure 😕', 'Let me think'],
    gradient: ['#a18cd1', '#fbc2eb'],
    accent: '#a18cd1',
    bubbleBg: 'rgba(255,255,255,0.28)',
    bubbleBorder: 'rgba(255,255,255,0.35)',
    bubbleText: '#ffffff',
  },
  frustrated: {
    emoji: '😤', label: 'Frustrated!', key: 'frustrated',
    phrases: ["I'm mad 😤", 'Not fair! 😡', "I don't want to!", 'Leave me alone', 'This is hard 😫', "I can't do it!", 'Too hard!', 'UGH! 🤬', "I'm upset 😠", 'Change it!', 'I hate this!', 'Need space 🚪'],
    gradient: ['#d63031', '#e17055', '#fdcb6e'],
    accent: '#d63031',
    bubbleBg: 'rgba(255,255,255,0.28)',
    bubbleBorder: 'rgba(255,255,255,0.4)',
    bubbleText: '#ffffff',
  },
  everyday: {
    emoji: '😐', label: 'Everyday', key: 'everyday',
    phrases: ['Bathroom 🚻', 'Hungry 🍕', 'Tired 😴', 'Water 💧', 'Outside 🌳', 'Play 🎮', 'Music 🎵', 'TV 📺', 'Snack 🍪', 'Hug 🤗', 'Book 📖', 'Home 🏠', 'More time ⏳', 'All done ✅'],
    gradient: ['#1a1a2e', '#16213e', '#0f3460'],
    accent: '#6c5ce7',
    bubbleBg: 'rgba(255,255,255,0.22)',
    bubbleBorder: 'rgba(255,255,255,0.3)',
    bubbleText: '#ffffff',
  },
};

export const MOOD_KEYS = Object.keys(MOODS);
