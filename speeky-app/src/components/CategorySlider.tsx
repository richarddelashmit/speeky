import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Slider from './SliderControl';
import { MOOD_KEYS, MOODS } from '../data/moods';

interface CategorySliderProps {
  currentMood: string;
  onMoodChange: (index: number) => void;
}

export function CategorySlider({ currentMood, onMoodChange }: CategorySliderProps) {
  const currentIndex = MOOD_KEYS.indexOf(currentMood);

  return (
    <View style={styles.container}>
      <Text style={styles.hint}>Slide to browse moods</Text>
      <View style={styles.sliderRow}>
        {MOOD_KEYS.map((key, i) => (
          <Text
            key={key}
            style={[
              styles.moodEmoji,
              i === currentIndex && styles.moodEmojiActive,
            ]}
            onPress={() => onMoodChange(i)}
          >
            {MOODS[key].emoji}
          </Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 16,
    left: 20,
    right: 20,
    alignItems: 'center',
  },
  hint: {
    fontSize: 10,
    fontWeight: '600',
    color: '#fff',
    opacity: 0.4,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  sliderRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  moodEmoji: {
    fontSize: 28,
    opacity: 0.5,
    padding: 4,
  },
  moodEmojiActive: {
    opacity: 1,
    fontSize: 34,
    transform: [{ scale: 1.2 }],
  },
});
