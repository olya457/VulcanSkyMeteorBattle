import React from 'react';
import {Image, StyleSheet, useWindowDimensions, View} from 'react-native';
import {vulcanArt} from '../vulcanArt';
import {EmberBackdrop} from '../forgeControls/EmberBackdrop';
import {MagmaPulseWeb} from '../forgeControls/MagmaPulseWeb';
import {colors} from '../magmaStyle/magmaTheme';

export function EmberWakeView() {
  const {width, height} = useWindowDimensions();
  const compact = width < 360 || height < 730;
  const logoSize = Math.min(width - 80, compact ? 260 : 312);

  return (
    <EmberBackdrop contentStyle={styles.root}>
      <View
        style={[
          styles.logoFrame,
          {
            width: logoSize,
            height: logoSize,
          },
          compact && styles.logoFrameCompact,
        ]}>
        <Image source={vulcanArt.logo} style={styles.logo} resizeMode="cover" />
      </View>
      <View style={[styles.loaderBox, compact && styles.loaderBoxCompact]}>
        <MagmaPulseWeb />
      </View>
    </EmberBackdrop>
  );
}

const styles = StyleSheet.create({
  root: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 40,
  },
  logoFrame: {
    borderWidth: 2,
    borderColor: colors.goldLight,
    overflow: 'hidden',
    backgroundColor: colors.wineSoft,
    borderRadius: 28,
  },
  logoFrameCompact: {
    borderRadius: 24,
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  loaderBox: {
    marginTop: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loaderBoxCompact: {
    marginTop: 34,
  },
});
