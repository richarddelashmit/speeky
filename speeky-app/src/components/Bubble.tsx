import React, { useEffect, useRef } from 'react';
import { View, Text, Image, TouchableOpacity, Animated, StyleSheet } from 'react-native';
import { getImageForPhrase, stripEmojis } from '../data/imageMap';
import { BRANCHES } from '../data/branches';

interface BubbleProps {
  phrase: string;
  x: number;
  y: number;
  isHighlighted: boolean;
  index: number;
  onTap: (phrase: string) => void;
  accent: string;
  bubbleText: string;
  delay: number;
}

export const Bubble = React.memo(function Bubble({
  phrase,
  x,
  y,
  isHighlighted,
  index,
  onTap,
  accent,
  bubbleText,
  delay,
}: BubbleProps) {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const highlightAnim = useRef(new Animated.Value(0)).current;
  const rippleAnim = useRef(new Animated.Value(0)).current;
  const rippleOpacity = useRef(new Animated.Value(0)).current;

  const imageSource = getImageForPhrase(phrase);
  const hasBranch = !!BRANCHES[phrase];
  const cleanText = stripEmojis(phrase) || phrase;

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      delay,
      friction: 6,
      tension: 40,
      useNativeDriver: true,
    }).start();
  }, [delay]);

  useEffect(() => {
    Animated.spring(highlightAnim, {
      toValue: isHighlighted ? 1 : 0,
      friction: 8,
      useNativeDriver: true,
    }).start();
  }, [isHighlighted]);

  const handlePress = () => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(rippleAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
        Animated.timing(rippleOpacity, { toValue: 1, duration: 100, useNativeDriver: true }),
      ]),
      Animated.timing(rippleOpacity, { toValue: 0, duration: 300, useNativeDriver: true }),
    ]).start(() => {
      rippleAnim.setValue(0);
    });

    onTap(phrase);
  };

  const scale = Animated.add(
    scaleAnim,
    Animated.multiply(highlightAnim, new Animated.Value(0.2))
  );

  const bubbleSize = isHighlighted ? 90 : 72;

  if (imageSource) {
    return (
      <Animated.View
        style={[
          styles.bubbleContainer,
          {
            left: x,
            top: y,
            transform: [
              { translateX: -bubbleSize / 2 },
              { translateY: -(bubbleSize + 20) / 2 },
              { scale },
            ],
            zIndex: isHighlighted ? 20 : 10,
          },
        ]}
      >
        <Animated.View
          style={[
            styles.ripple,
            {
              opacity: rippleOpacity,
              transform: [{ scale: Animated.multiply(rippleAnim, new Animated.Value(2)) }],
              backgroundColor: accent,
            },
          ]}
        />
        <TouchableOpacity onPress={handlePress} activeOpacity={0.7}>
          <View style={[
            styles.imgWrap,
            {
              width: bubbleSize,
              height: bubbleSize,
              borderColor: isHighlighted ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.25)',
              borderWidth: isHighlighted ? 2.5 : 2,
              shadowOpacity: isHighlighted ? 0.3 : 0.15,
            },
          ]}>
            <Image source={imageSource} style={styles.image} />
            {hasBranch && (
              <View style={styles.branchBadge}>
                <Text style={styles.branchBadgeText}>+</Text>
              </View>
            )}
          </View>
          <View style={[
            styles.labelWrap,
            {
              backgroundColor: isHighlighted
                ? `${accent}80`
                : 'rgba(0,0,0,0.35)',
              borderColor: isHighlighted
                ? 'rgba(255,255,255,0.25)'
                : 'rgba(255,255,255,0.08)',
            },
          ]}>
            <Text style={[
              styles.label,
              {
                fontSize: isHighlighted ? 12 : 10,
                color: bubbleText,
              },
            ]} numberOfLines={1}>
              {cleanText}
            </Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  }

  return (
    <Animated.View
      style={[
        styles.textBubbleContainer,
        {
          left: x,
          top: y,
          transform: [
            { translateX: -60 },
            { translateY: -20 },
            { scale },
          ],
          zIndex: isHighlighted ? 20 : 10,
        },
      ]}
    >
      <Animated.View
        style={[
          styles.ripple,
          {
            opacity: rippleOpacity,
            transform: [{ scale: Animated.multiply(rippleAnim, new Animated.Value(2)) }],
            backgroundColor: accent,
          },
        ]}
      />
      <TouchableOpacity
        onPress={handlePress}
        activeOpacity={0.7}
        style={[
          styles.textBubble,
          {
            backgroundColor: isHighlighted
              ? `${accent}40`
              : 'rgba(255,255,255,0.22)',
            borderColor: isHighlighted
              ? 'rgba(255,255,255,0.5)'
              : 'rgba(255,255,255,0.3)',
          },
        ]}
      >
        <Text style={[styles.textBubbleText, { color: bubbleText }]} numberOfLines={1}>
          {phrase}
        </Text>
        {hasBranch && (
          <View style={styles.branchBadgeSmall}>
            <Text style={styles.branchBadgeText}>+</Text>
          </View>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  bubbleContainer: {
    position: 'absolute',
    alignItems: 'center',
    gap: 5,
  },
  ripple: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    left: -4,
    top: -4,
  },
  imgWrap: {
    borderRadius: 100,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.08)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 12,
    elevation: 5,
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 100,
  },
  branchBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(108,92,231,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#fff',
  },
  branchBadgeSmall: {
    position: 'absolute',
    top: -6,
    right: -6,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: 'rgba(108,92,231,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#fff',
  },
  branchBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 14,
  },
  labelWrap: {
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderWidth: 1,
    marginTop: 4,
    alignSelf: 'center',
  },
  label: {
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 0.2,
  },
  textBubbleContainer: {
    position: 'absolute',
    alignItems: 'center',
  },
  textBubble: {
    borderRadius: 50,
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 5,
  },
  textBubbleText: {
    fontSize: 16,
    fontWeight: '700',
  },
});
