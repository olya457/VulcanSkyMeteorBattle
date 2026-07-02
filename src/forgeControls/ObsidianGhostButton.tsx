import React from 'react';
import {Pressable, StyleProp, StyleSheet, Text, ViewStyle} from 'react-native';
import {colors} from '../magmaStyle/magmaTheme';

type ObsidianGhostButtonProps = {
  label: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  icon?: string;
};

export function ObsidianGhostButton({label, onPress, style, icon}: ObsidianGhostButtonProps) {
  return (
    <Pressable onPress={onPress} style={({pressed}) => [styles.button, pressed && styles.pressed, style]}>
      {icon ? <Text style={styles.icon}>{icon}</Text> : null}
      <Text style={styles.text} numberOfLines={1} adjustsFontSizeToFit>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 46,
    borderRadius: 12,
    borderWidth: 1.2,
    borderColor: colors.gold,
    backgroundColor: colors.wineSoft,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  pressed: {
    opacity: 0.75,
  },
  text: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '800',
  },
  icon: {
    color: colors.goldLight,
    fontSize: 23,
    marginRight: 8,
  },
});
