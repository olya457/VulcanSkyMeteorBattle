import React, {PropsWithChildren} from 'react';
import {
  ImageBackground,
  SafeAreaView,
  StatusBar,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import {assets} from '../assets';
import {colors, platformTopInset} from '../constants/theme';

type AppBackgroundProps = PropsWithChildren<{
  contentStyle?: StyleProp<ViewStyle>;
}>;

export function AppBackground({children, contentStyle}: AppBackgroundProps) {
  return (
    <ImageBackground source={assets.background} resizeMode="cover" style={styles.root}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
      <SafeAreaView style={styles.safe}>
        <View style={[styles.content, {paddingTop: platformTopInset}, contentStyle]}>
          {children}
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.wineDark,
  },
  safe: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 10,
  },
});
