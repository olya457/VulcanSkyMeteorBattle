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
import {vulcanArt} from '../vulcanArt';
import {colors, platformTopInset} from '../magmaStyle/magmaTheme';

type EmberBackdropProps = PropsWithChildren<{
  contentStyle?: StyleProp<ViewStyle>;
}>;

export function EmberBackdrop({children, contentStyle}: EmberBackdropProps) {
  return (
    <ImageBackground source={vulcanArt.background} resizeMode="cover" style={styles.root}>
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
