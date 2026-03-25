import React, { useRef, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';
import { MEDIAPIPE_WEBVIEW_HTML, DetectionResult } from '../services/faceDetection';

interface FaceDetectionWebViewProps {
  enabled: boolean;
  showPreview: boolean;
  onDetection: (result: DetectionResult) => void;
  onReady?: () => void;
  onError?: (message: string) => void;
}

export function FaceDetectionWebView({
  enabled,
  showPreview,
  onDetection,
  onReady,
  onError,
}: FaceDetectionWebViewProps) {
  const webViewRef = useRef<WebView>(null);

  const handleMessage = useCallback((event: any) => {
    try {
      const msg = JSON.parse(event.nativeEvent.data);
      if (msg.type === 'detection') {
        onDetection({
          blendshapes: msg.blendshapes || {},
          handNearFace: msg.handNearFace || false,
          handNearEar: msg.handNearEar || false,
          handNearChin: msg.handNearChin || false,
        });
      } else if (msg.type === 'ready') {
        onReady?.();
      } else if (msg.type === 'error') {
        onError?.(msg.message);
      }
    } catch {}
  }, [onDetection, onReady, onError]);

  if (!enabled) return null;

  return (
    <View style={[
      styles.container,
      showPreview ? styles.visible : styles.hidden,
    ]}>
      <WebView
        ref={webViewRef}
        source={{ html: MEDIAPIPE_WEBVIEW_HTML }}
        style={styles.webview}
        onMessage={handleMessage}
        javaScriptEnabled
        mediaPlaybackRequiresUserAction={false}
        allowsInlineMediaPlayback
        mediaCapturePermissionGrantType="grant"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    zIndex: 200,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  visible: {
    bottom: 120,
    right: 16,
    width: 160,
    height: 120,
    opacity: 1,
  },
  hidden: {
    width: 1,
    height: 1,
    opacity: 0,
    bottom: 0,
    right: 0,
  },
  webview: {
    flex: 1,
    backgroundColor: '#000',
  },
});
