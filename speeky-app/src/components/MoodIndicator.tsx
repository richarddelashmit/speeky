import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MoodData } from '../data/moods';

interface MoodIndicatorProps {
  moodData: MoodData;
  branchLabel?: string;
}

export function MoodIndicator({ moodData, branchLabel }: MoodIndicatorProps) {
  return (
    <View style={styles.container} pointerEvents="none">
      <Text style={styles.emoji}>{moodData.emoji}</Text>
      <Text style={styles.label}>
        {branchLabel || moodData.label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: '50%',
    top: '50%',
    transform: [{ translateX: -50 }, { translateY: -30 }],
    alignItems: 'center',
    gap: 4,
    zIndex: 5,
    width: 100,
  },
  emoji: {
    fontSize: 36,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#fff',
    opacity: 0.85,
    letterSpacing: 1,
    textTransform: 'uppercase',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
    textAlign: 'center',
  },
});
