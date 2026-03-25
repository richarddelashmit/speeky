import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';

interface BackButtonProps {
  visible: boolean;
  branchStack: string[];
  moodEmoji: string;
  moodLabel: string;
  onGoBack: () => void;
}

export function BackButton({ visible, branchStack, moodEmoji, moodLabel, onGoBack }: BackButtonProps) {
  if (!visible) return null;

  const breadcrumbs = branchStack.map(p =>
    p.replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, '').trim()
  );

  return (
    <View style={styles.wrapper}>
      <TouchableOpacity style={styles.backBtn} onPress={onGoBack} activeOpacity={0.7}>
        <Text style={styles.backArrow}>←</Text>
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>
      <View style={styles.breadcrumb}>
        <Text style={styles.crumbRoot}>{moodEmoji} {moodLabel}</Text>
        {breadcrumbs.map((crumb, i) => (
          <React.Fragment key={i}>
            <Text style={styles.crumbSep}> › </Text>
            <Text style={[
              styles.crumbItem,
              i === breadcrumbs.length - 1 && styles.crumbCurrent,
            ]}>
              {crumb}
            </Text>
          </React.Fragment>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    top: 84,
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 50,
    gap: 12,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    gap: 4,
  },
  backArrow: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  backText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  breadcrumb: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
  },
  crumbRoot: {
    color: '#fff',
    fontSize: 13,
    opacity: 0.6,
  },
  crumbSep: {
    color: '#fff',
    fontSize: 13,
    opacity: 0.4,
  },
  crumbItem: {
    color: '#fff',
    fontSize: 13,
    opacity: 0.6,
  },
  crumbCurrent: {
    opacity: 1,
    fontWeight: '700',
  },
});
