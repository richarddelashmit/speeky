import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MoodData } from '../data/moods';

interface TickerProps {
  moodData: MoodData;
  tickerText: string;
  onRepeat: () => void;
}

export function Ticker({ moodData, tickerText, onRepeat }: TickerProps) {
  const insets = useSafeAreaInsets();

  return (
    <TouchableOpacity
      style={[styles.container, { paddingTop: insets.top + 4 }]}
      onPress={onRepeat}
      activeOpacity={0.7}
    >
      <Text style={styles.emoji}>{moodData.emoji}</Text>
      <Text style={styles.text} numberOfLines={1}>
        {tickerText || `${moodData.label}`}
      </Text>
      {tickerText ? (
        <Text style={styles.hint}>tap to repeat</Text>
      ) : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: 'rgba(0,0,0,0.4)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    zIndex: 100,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  emoji: {
    fontSize: 28,
    marginRight: 12,
  },
  text: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    opacity: 0.9,
    maxWidth: '60%',
    textAlign: 'center',
  },
  hint: {
    fontSize: 13,
    color: '#fff',
    opacity: 0.5,
    marginLeft: 12,
  },
});
