import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Switch,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { THEMES, THEME_KEYS, GESTURE_GUIDE } from '../data/themes';
import { ELEVENLABS_VOICES } from '../data/voices';

interface SettingsModalProps {
  visible: boolean;
  onClose: () => void;
  holdTime: number;
  onHoldTimeChange: (ms: number) => void;
  cameraEnabled: boolean;
  onCameraToggle: (enabled: boolean) => void;
  cameraPreviewVisible: boolean;
  onCameraPreviewToggle: (visible: boolean) => void;
  selectedVoice: string;
  onVoiceChange: (voiceId: string) => void;
  selectedTheme: string;
  onThemeChange: (theme: string) => void;
  elevenLabsAvailable: boolean;
  serverUrl: string;
  onServerUrlChange: (url: string) => void;
}

const HOLD_TIME_OPTIONS = [
  { label: 'Fast (0.6s)', value: 600 },
  { label: 'Normal (1.2s)', value: 1200 },
  { label: 'Slow (2.0s)', value: 2000 },
  { label: 'Very Slow (3.0s)', value: 3000 },
];

export function SettingsModal({
  visible,
  onClose,
  holdTime,
  onHoldTimeChange,
  cameraEnabled,
  onCameraToggle,
  cameraPreviewVisible,
  onCameraPreviewToggle,
  selectedVoice,
  onVoiceChange,
  selectedTheme,
  onThemeChange,
  elevenLabsAvailable,
}: SettingsModalProps) {
  const insets = useSafeAreaInsets();

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View style={[styles.container, { paddingTop: insets.top + 16 }]}>
        <View style={styles.header}>
          <Text style={styles.title}>Caregiver Settings</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <Text style={styles.closeBtnText}>Done</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Camera & Detection</Text>
            <View style={styles.toggleRow}>
              <View>
                <Text style={styles.toggleLabel}>Expression Detection</Text>
                <Text style={styles.toggleDesc}>Use camera to detect facial expressions</Text>
              </View>
              <Switch
                value={cameraEnabled}
                onValueChange={onCameraToggle}
                trackColor={{ true: '#6c5ce7' }}
              />
            </View>
            <View style={[styles.toggleRow, { marginTop: 8 }]}>
              <View>
                <Text style={styles.toggleLabel}>Camera Preview</Text>
                <Text style={styles.toggleDesc}>Show camera feed on screen</Text>
              </View>
              <Switch
                value={cameraPreviewVisible}
                onValueChange={onCameraPreviewToggle}
                trackColor={{ true: '#6c5ce7' }}
                disabled={!cameraEnabled}
              />
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Mood Hold Time</Text>
            <Text style={styles.sectionDesc}>
              How long an expression must be held before switching moods
            </Text>
            <View style={styles.speedOptions}>
              {HOLD_TIME_OPTIONS.map(opt => (
                <TouchableOpacity
                  key={opt.value}
                  style={[
                    styles.speedOption,
                    holdTime === opt.value && styles.speedOptionActive,
                  ]}
                  onPress={() => onHoldTimeChange(opt.value)}
                >
                  <Text style={[
                    styles.speedOptionText,
                    holdTime === opt.value && styles.speedOptionTextActive,
                  ]}>
                    {opt.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Voice</Text>
            {elevenLabsAvailable ? (
              <View style={styles.voiceList}>
                {ELEVENLABS_VOICES.map(voice => (
                  <TouchableOpacity
                    key={voice.id}
                    style={[
                      styles.voiceItem,
                      selectedVoice === voice.id && styles.voiceItemActive,
                    ]}
                    onPress={() => onVoiceChange(voice.id)}
                  >
                    <View style={{ flex: 1 }}>
                      <Text style={styles.voiceName}>{voice.name}</Text>
                      <Text style={styles.voiceMeta}>
                        {voice.gender} · {voice.age} · {voice.description}
                      </Text>
                    </View>
                    {selectedVoice === voice.id && (
                      <Text style={styles.checkmark}>✓</Text>
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            ) : (
              <Text style={styles.unavailable}>
                AI voices unavailable — using device speech
              </Text>
            )}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Background Theme</Text>
            <View style={styles.themeGrid}>
              {THEME_KEYS.map(key => {
                const theme = THEMES[key];
                return (
                  <TouchableOpacity
                    key={key}
                    style={[
                      styles.themeItem,
                      selectedTheme === key && styles.themeItemActive,
                    ]}
                    onPress={() => onThemeChange(key)}
                  >
                    <View style={[
                      styles.themePreview,
                      { backgroundColor: theme.colors[0] },
                    ]}>
                      <View style={[
                        styles.themePreviewGrad,
                        { backgroundColor: theme.colors[theme.colors.length - 1] },
                      ]} />
                    </View>
                    <Text style={styles.themeLabel}>{theme.label}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Gesture Guide</Text>
            {GESTURE_GUIDE.map((g, i) => (
              <View key={i} style={styles.gestureItem}>
                <Text style={styles.gestureEmoji}>{g.emoji}</Text>
                <View style={styles.gestureInfo}>
                  <Text style={styles.gestureMood}>{g.mood}</Text>
                  <Text style={styles.gestureDesc}>{g.description}</Text>
                </View>
              </View>
            ))}
          </View>

          <View style={{ height: 40 }} />
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
  },
  closeBtn: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(108,92,231,0.3)',
    borderRadius: 20,
  },
  closeBtnText: {
    color: '#a29bfe',
    fontSize: 16,
    fontWeight: '600',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  section: {
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
  },
  sectionDesc: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.5)',
    marginBottom: 12,
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
    padding: 14,
    borderRadius: 12,
  },
  toggleLabel: {
    fontSize: 16,
    color: '#fff',
  },
  toggleDesc: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.4)',
    marginTop: 2,
  },
  speedOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  speedOption: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  speedOptionActive: {
    backgroundColor: 'rgba(108,92,231,0.3)',
    borderColor: '#6c5ce7',
  },
  speedOptionText: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 14,
    fontWeight: '600',
  },
  speedOptionTextActive: {
    color: '#fff',
  },
  voiceList: {
    gap: 6,
  },
  voiceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  voiceItemActive: {
    backgroundColor: 'rgba(108,92,231,0.2)',
    borderColor: '#6c5ce7',
  },
  voiceName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  voiceMeta: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 12,
    marginTop: 2,
  },
  checkmark: {
    color: '#6c5ce7',
    fontSize: 18,
    fontWeight: '700',
  },
  unavailable: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 14,
    fontStyle: 'italic',
  },
  themeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  themeItem: {
    width: 100,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  themeItemActive: {
    borderColor: '#6c5ce7',
    shadowColor: '#6c5ce7',
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 5,
  },
  themePreview: {
    height: 60,
    position: 'relative',
  },
  themePreviewGrad: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%',
    opacity: 0.7,
  },
  themeLabel: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
    paddingVertical: 6,
    backgroundColor: 'rgba(0,0,0,0.5)',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  gestureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.06)',
  },
  gestureEmoji: {
    fontSize: 32,
  },
  gestureInfo: {
    flex: 1,
  },
  gestureMood: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  gestureDesc: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 13,
    marginTop: 2,
  },
});
