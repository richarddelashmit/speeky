import React, { useEffect, useCallback, useRef } from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Animated as RNAnimated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Audio } from 'expo-av';

import { Ticker } from '../src/components/Ticker';
import { BubbleRing } from '../src/components/BubbleRing';
import { CategorySlider } from '../src/components/CategorySlider';
import { BackButton } from '../src/components/BackButton';
import { SettingsModal } from '../src/components/SettingsModal';
import { FaceDetectionWebView } from '../src/components/FaceDetectionWebView';
import { useSpeekyState } from '../src/hooks/useSpeekyState';
import { THEMES } from '../src/data/themes';
import { MOODS } from '../src/data/moods';
import { stripEmojis } from '../src/data/imageMap';

export default function SpeekyScreen() {
  const insets = useSafeAreaInsets();
  const state = useSpeekyState();

  const tickerHeight = 80;
  const sliderHeight = 80;

  const moodTransition = useRef(new RNAnimated.Value(1)).current;
  const prevMoodRef = useRef(state.currentMood);

  useEffect(() => {
    Audio.setAudioModeAsync({
      playsInSilentModeIOS: true,
      staysActiveInBackground: false,
    });
    state.initServer();
  }, []);

  useEffect(() => {
    if (prevMoodRef.current !== state.currentMood) {
      moodTransition.setValue(0);
      RNAnimated.timing(moodTransition, {
        toValue: 1,
        duration: 800,
        useNativeDriver: false,
      }).start();
      prevMoodRef.current = state.currentMood;
    }
  }, [state.currentMood]);

  const theme = THEMES[state.selectedTheme] || THEMES.default;
  const moodGradient = state.moodData.gradient;

  const bgColors = state.selectedTheme === 'default'
    ? moodGradient
    : theme.colors;

  const branchLabel = state.inBranch && state.branchStack.length > 0
    ? stripEmojis(state.branchStack[state.branchStack.length - 1])
    : undefined;

  const handleCameraReady = useCallback(() => {}, []);
  const handleCameraError = useCallback((msg: string) => {
    console.warn('Face detection error:', msg);
  }, []);

  return (
    <View style={styles.root}>
      <LinearGradient
        colors={bgColors as [string, string, ...string[]]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      {state.selectedTheme !== 'default' && (
        <RNAnimated.View style={[StyleSheet.absoluteFill, { opacity: RNAnimated.multiply(moodTransition, theme.overlayOpacity) }]}>
          <LinearGradient
            colors={moodGradient as [string, string, ...string[]]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
        </RNAnimated.View>
      )}

      <Ticker
        moodData={state.moodData}
        tickerText={state.tickerText}
        onRepeat={state.repeatLastPhrase}
      />

      <BackButton
        visible={state.inBranch}
        branchStack={state.branchStack}
        moodEmoji={state.moodData.emoji}
        moodLabel={state.moodData.label}
        onGoBack={state.goBack}
      />

      <BubbleRing
        phrases={state.phrases}
        moodData={state.moodData}
        highlightedIndex={state.highlightedIndex}
        onBubbleTap={state.onBubbleTap}
        inBranch={state.inBranch}
        branchLabel={branchLabel}
        containerTop={state.inBranch ? tickerHeight + 40 : tickerHeight}
        containerBottom={sliderHeight}
      />

      <CategorySlider
        currentMood={state.currentMood}
        onMoodChange={state.selectMoodByIndex}
      />

      <TouchableOpacity
        style={[styles.settingsBtn, { top: insets.top + 10, right: 16 }]}
        onPress={() => state.setSettingsVisible(true)}
        activeOpacity={0.7}
      >
        <Text style={styles.settingsIcon}>⚙️</Text>
      </TouchableOpacity>

      <FaceDetectionWebView
        enabled={state.cameraEnabled}
        showPreview={state.cameraPreviewVisible}
        onDetection={state.onDetection}
        onReady={handleCameraReady}
        onError={handleCameraError}
      />

      <SettingsModal
        visible={state.settingsVisible}
        onClose={() => state.setSettingsVisible(false)}
        holdTime={state.holdTime}
        onHoldTimeChange={state.setHoldTime}
        cameraEnabled={state.cameraEnabled}
        onCameraToggle={state.setCameraEnabled}
        cameraPreviewVisible={state.cameraPreviewVisible}
        onCameraPreviewToggle={state.setCameraPreviewVisible}
        selectedVoice={state.selectedVoice}
        onVoiceChange={state.setSelectedVoice}
        selectedTheme={state.selectedTheme}
        onThemeChange={state.setSelectedTheme}
        elevenLabsAvailable={state.elevenLabsAvailable}
        serverUrl={state.serverUrl}
        onServerUrlChange={state.setServerUrl}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  settingsBtn: {
    position: 'absolute',
    zIndex: 150,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingsIcon: {
    fontSize: 20,
  },
});
