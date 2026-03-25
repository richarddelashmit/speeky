export interface ThemeData {
  key: string;
  label: string;
  colors: string[];
  overlayOpacity: number;
}

export const THEMES: Record<string, ThemeData> = {
  default: {
    key: 'default',
    label: 'Default',
    colors: ['#1a1a2e', '#16213e', '#0f3460'],
    overlayOpacity: 0,
  },
  space: {
    key: 'space',
    label: 'Space',
    colors: ['#0a0a2e', '#1a0533', '#0d1b3e'],
    overlayOpacity: 0.45,
  },
  ocean: {
    key: 'ocean',
    label: 'Ocean',
    colors: ['#006994', '#00838f', '#004d40', '#002620'],
    overlayOpacity: 0.45,
  },
  forest: {
    key: 'forest',
    label: 'Forest',
    colors: ['#0a2a0a', '#0d3d0d', '#1a4a1a', '#0a2a0a'],
    overlayOpacity: 0.45,
  },
  candy: {
    key: 'candy',
    label: 'Candy',
    colors: ['#ff9a9e', '#fad0c4', '#fbc2eb', '#a18cd1'],
    overlayOpacity: 0.45,
  },
  dino: {
    key: 'dino',
    label: 'Dino',
    colors: ['#ff8f00', '#ef6c00', '#e65100', '#bf360c', '#5d4037', '#3e2723'],
    overlayOpacity: 0.45,
  },
  rainbow: {
    key: 'rainbow',
    label: 'Rainbow',
    colors: ['#ff6b6b', '#ffa502', '#ffd93d', '#6bcb77', '#4d96ff', '#6f42c1', '#9b59b6'],
    overlayOpacity: 0.45,
  },
};

export const THEME_KEYS = Object.keys(THEMES);

export const GESTURE_GUIDE = [
  { emoji: '😊', mood: 'Happy!', description: 'Smile with both sides of mouth' },
  { emoji: '😲', mood: 'Curious!', description: 'Raise both eyebrows' },
  { emoji: '😟', mood: 'I need help', description: 'Touch ear or side of face' },
  { emoji: '😤', mood: 'Frustrated!', description: 'Furrowed brows + nose scrunch or tight lips' },
  { emoji: '🤩', mood: 'Excited!', description: 'Open jaw wide' },
  { emoji: '😜', mood: 'Silly!', description: 'Squint eyes + puff cheeks' },
  { emoji: '🤔', mood: 'Wondering...', description: 'Pucker lips or hand on chin' },
  { emoji: '😐', mood: 'Everyday', description: 'Neutral / resting face' },
];
