import React from 'react';
import {StyleSheet, View} from 'react-native';
import WebView from 'react-native-webview';

const loaderHtml = `
<!doctype html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0">
    <style>
      html, body {
        width: 100%;
        height: 100%;
        margin: 0;
        overflow: hidden;
        background: transparent;
      }
      .stage {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .grid {
        width: 118px;
        height: 60px;
        position: relative;
      }
      .sq {
        width: 26px;
        height: 26px;
        border-radius: 3px;
        position: absolute;
        background: #ff8a00;
        box-shadow: 0 0 14px rgba(255, 138, 0, 0.46);
        animation: pulse 1.15s ease-in-out infinite;
      }
      .sq:nth-child(1) { left: 0; top: 8px; animation-delay: 0s; }
      .sq:nth-child(2) { left: 30px; top: 8px; animation-delay: .12s; }
      .sq:nth-child(3) { left: 60px; top: 8px; animation-delay: .24s; }
      .sq:nth-child(4) { left: 90px; top: 8px; animation-delay: .36s; }
      .sq:nth-child(5) { left: 60px; top: 38px; animation-delay: .48s; }
      @keyframes pulse {
        0%, 100% { transform: translateY(0) scale(1); opacity: .72; }
        45% { transform: translateY(-9px) scale(1.12); opacity: 1; }
      }
    </style>
  </head>
  <body>
    <div class="stage">
      <div class="grid">
        <div class="sq"></div>
        <div class="sq"></div>
        <div class="sq"></div>
        <div class="sq"></div>
        <div class="sq"></div>
      </div>
    </div>
  </body>
</html>
`;

export function LoaderWebAnimation() {
  return (
    <View pointerEvents="none" style={styles.shell}>
      <WebView
        source={{html: loaderHtml}}
        originWhitelist={['*']}
        scrollEnabled={false}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        style={styles.web}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    width: 202,
    height: 120,
    backgroundColor: 'rgba(255,255,255,0.9)',
    overflow: 'hidden',
  },
  web: {
    flex: 1,
    backgroundColor: 'transparent',
  },
});
