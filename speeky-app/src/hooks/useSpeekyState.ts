import { useState, useCallback, useRef } from 'react';
import { MOODS, MOOD_KEYS, MoodData } from '../data/moods';
import { BRANCHES } from '../data/branches';
import { speak, checkServerHealth } from '../services/tts';
import { detectMoodFromDetection, DetectionResult } from '../services/faceDetection';

export function useSpeekyState() {
  const [currentMood, setCurrentMoodState] = useState('everyday');
  const [phrases, setPhrases] = useState<string[]>(MOODS.everyday.phrases);
  const [tickerText, setTickerText] = useState('');
  const [inBranch, setInBranch] = useState(false);
  const [branchStack, setBranchStack] = useState<string[]>([]);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [selectedTheme, setSelectedTheme] = useState('default');
  const [selectedVoice, setSelectedVoice] = useState('el_will');
  const [cameraEnabled, setCameraEnabled] = useState(true);
  const [cameraPreviewVisible, setCameraPreviewVisible] = useState(true);
  const [holdTime, setHoldTime] = useState(1200);
  const [serverAvailable, setServerAvailable] = useState(false);
  const [elevenLabsAvailable, setElevenLabsAvailable] = useState(false);
  const [settingsVisible, setSettingsVisible] = useState(false);
  const [serverUrl, setServerUrl] = useState('https://speeky.replit.app');

  const pendingMoodRef = useRef<string | null>(null);
  const pendingMoodTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inBranchRef = useRef(false);

  const moodData = MOODS[currentMood] || MOODS.everyday;

  const setMood = useCallback((mood: string) => {
    if (!MOODS[mood]) return;
    setCurrentMoodState(mood);
    setPhrases(MOODS[mood].phrases);
    setInBranch(false);
    setBranchStack([]);
    setHighlightedIndex(0);
    inBranchRef.current = false;
  }, []);

  const onBubbleTap = useCallback((phrase: string) => {
    setTickerText(phrase);
    speak(phrase, {
      voiceId: selectedVoice,
      serverUrl,
      useOnlineVoices: elevenLabsAvailable,
    });

    if (BRANCHES[phrase]) {
      setBranchStack(prev => [...prev, phrase]);
      setInBranch(true);
      inBranchRef.current = true;
      setPhrases(BRANCHES[phrase]);
      setHighlightedIndex(0);

      if (pendingMoodTimerRef.current) {
        clearTimeout(pendingMoodTimerRef.current);
        pendingMoodTimerRef.current = null;
        pendingMoodRef.current = null;
      }
    }
  }, [selectedVoice, serverUrl, elevenLabsAvailable]);

  const goBack = useCallback(() => {
    setBranchStack(prev => {
      const next = [...prev];
      next.pop();

      if (next.length === 0) {
        setInBranch(false);
        inBranchRef.current = false;
        setPhrases(MOODS[currentMood]?.phrases || MOODS.everyday.phrases);
      } else {
        const parentPhrase = next[next.length - 1];
        if (BRANCHES[parentPhrase]) {
          setPhrases(BRANCHES[parentPhrase]);
        } else {
          setInBranch(false);
          inBranchRef.current = false;
          setPhrases(MOODS[currentMood]?.phrases || MOODS.everyday.phrases);
          return [];
        }
      }

      setHighlightedIndex(0);
      return next;
    });
  }, [currentMood]);

  const handleDetectedMood = useCallback((mood: string) => {
    if (inBranchRef.current) return;

    setCurrentMoodState(prev => {
      if (mood === prev) {
        pendingMoodRef.current = null;
        if (pendingMoodTimerRef.current) {
          clearTimeout(pendingMoodTimerRef.current);
          pendingMoodTimerRef.current = null;
        }
        return prev;
      }

      if (mood !== pendingMoodRef.current) {
        pendingMoodRef.current = mood;
        if (pendingMoodTimerRef.current) clearTimeout(pendingMoodTimerRef.current);
        pendingMoodTimerRef.current = setTimeout(() => {
          setMood(mood);
          pendingMoodRef.current = null;
          pendingMoodTimerRef.current = null;
        }, holdTime);
      }

      return prev;
    });
  }, [holdTime, setMood]);

  const onDetection = useCallback((result: DetectionResult) => {
    const mood = detectMoodFromDetection(result);
    handleDetectedMood(mood);
  }, [handleDetectedMood]);

  const initServer = useCallback(async () => {
    const health = await checkServerHealth(serverUrl);
    setServerAvailable(health.available);
    setElevenLabsAvailable(health.elevenLabsAvailable);
  }, [serverUrl]);

  const selectMoodByIndex = useCallback((index: number) => {
    const key = MOOD_KEYS[index % MOOD_KEYS.length];
    setMood(key);
  }, [setMood]);

  const repeatLastPhrase = useCallback(() => {
    if (tickerText) {
      speak(tickerText, {
        voiceId: selectedVoice,
        serverUrl,
        useOnlineVoices: elevenLabsAvailable,
      });
    }
  }, [tickerText, selectedVoice, serverUrl, elevenLabsAvailable]);

  return {
    currentMood,
    moodData,
    phrases,
    tickerText,
    inBranch,
    branchStack,
    highlightedIndex,
    setHighlightedIndex,
    selectedTheme,
    setSelectedTheme,
    selectedVoice,
    setSelectedVoice,
    cameraEnabled,
    setCameraEnabled,
    cameraPreviewVisible,
    setCameraPreviewVisible,
    holdTime,
    setHoldTime,
    serverAvailable,
    elevenLabsAvailable,
    settingsVisible,
    setSettingsVisible,
    serverUrl,
    setServerUrl,
    setMood,
    onBubbleTap,
    goBack,
    onDetection,
    initServer,
    selectMoodByIndex,
    repeatLastPhrase,
  };
}
