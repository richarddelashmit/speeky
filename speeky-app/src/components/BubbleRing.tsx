import React, { useMemo } from 'react';
import { View, StyleSheet, useWindowDimensions } from 'react-native';
import { Bubble } from './Bubble';
import { MoodIndicator } from './MoodIndicator';
import { MoodData } from '../data/moods';

interface BubbleRingProps {
  phrases: string[];
  moodData: MoodData;
  highlightedIndex: number;
  onBubbleTap: (phrase: string) => void;
  inBranch: boolean;
  branchLabel?: string;
  containerTop: number;
  containerBottom: number;
}

function generateCircularPositions(
  count: number,
  containerWidth: number,
  containerHeight: number,
  topOffset: number,
): { x: number; y: number; radius: number }[] {
  const availH = containerHeight - topOffset;
  const cx = containerWidth / 2;
  const cy = topOffset + availH / 2;

  if (count === 0) return [];
  if (count === 1) {
    return [{ x: cx, y: cy, radius: 0 }];
  }

  const maxR = (Math.min(containerWidth, availH) / 2) - 70;
  const bubbleChord = 110;
  const sinAngle = Math.sin(Math.PI / count);
  const minR = bubbleChord / (2 * sinAngle);
  const radius = Math.min(Math.max(minR, 100), maxR);

  const positions = [];
  for (let i = 0; i < count; i++) {
    const angle = (2 * Math.PI * i / count) - Math.PI / 2;
    positions.push({
      x: cx + radius * Math.cos(angle),
      y: cy + radius * Math.sin(angle),
      radius,
    });
  }
  return positions;
}

export function BubbleRing({
  phrases,
  moodData,
  highlightedIndex,
  onBubbleTap,
  inBranch,
  branchLabel,
  containerTop,
  containerBottom,
}: BubbleRingProps) {
  const { width, height } = useWindowDimensions();
  const containerHeight = height - containerTop - containerBottom;

  const positions = useMemo(
    () => generateCircularPositions(
      phrases.length,
      width,
      containerHeight,
      inBranch ? 40 : 0
    ),
    [phrases.length, width, containerHeight, inBranch]
  );

  return (
    <View style={[styles.container, { top: containerTop, bottom: containerBottom }]}>
      <MoodIndicator
        moodData={moodData}
        branchLabel={branchLabel}
      />
      {phrases.map((phrase, i) => {
        const pos = positions[i];
        if (!pos) return null;
        return (
          <Bubble
            key={`${phrase}-${i}`}
            phrase={phrase}
            x={pos.x}
            y={pos.y}
            isHighlighted={i === highlightedIndex}
            index={i}
            onTap={onBubbleTap}
            accent={moodData.accent}
            bubbleText={moodData.bubbleText}
            delay={i * 40}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    overflow: 'hidden',
  },
});
