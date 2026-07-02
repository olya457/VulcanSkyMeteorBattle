import React from 'react';
import {Image, ImageSourcePropType, StyleSheet, Text, View} from 'react-native';
import {colors} from '../magmaStyle/magmaTheme';

type RelicCounterPillProps = {
  icon: ImageSourcePropType;
  value: number;
  compact?: boolean;
};

export function RelicCounterPill({icon, value, compact}: RelicCounterPillProps) {
  return (
    <View style={[styles.pill, compact && styles.compact]}>
      <Image source={icon} style={styles.icon} resizeMode="contain" />
      <Text style={[styles.value, compact && styles.valueCompact]} numberOfLines={1}>
        {String(value).padStart(3, '0')}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    height: 40,
    minWidth: 70,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: colors.gold,
    backgroundColor: colors.wineSoft,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  compact: {
    height: 34,
    minWidth: 58,
    paddingHorizontal: 6,
  },
  icon: {
    width: 24,
    height: 24,
    marginRight: 6,
  },
  value: {
    color: colors.white,
    fontWeight: '900',
    fontSize: 13,
  },
  valueCompact: {
    fontSize: 11,
  },
});
