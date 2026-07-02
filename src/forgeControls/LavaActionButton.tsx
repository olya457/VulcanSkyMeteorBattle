import React from 'react';
import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  ViewStyle,
} from 'react-native';
import {colors} from '../magmaStyle/magmaTheme';

type LavaActionButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  testID?: string;
};

export function LavaActionButton({
  label,
  onPress,
  disabled,
  style,
  textStyle,
  testID,
}: LavaActionButtonProps) {
  return (
    <Pressable
      testID={testID}
      disabled={disabled}
      onPress={onPress}
      style={({pressed}) => [
        styles.button,
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed,
        style,
      ]}>
      <Text style={[styles.text, textStyle]} numberOfLines={1} adjustsFontSizeToFit>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 54,
    minWidth: 140,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 22,
    backgroundColor: colors.goldLight,
    shadowColor: colors.orange,
    shadowOpacity: 0.8,
    shadowRadius: 12,
    shadowOffset: {width: 0, height: 4},
    elevation: 6,
  },
  disabled: {
    opacity: 0.5,
  },
  pressed: {
    transform: [{scale: 0.98}],
  },
  text: {
    color: '#090000',
    fontSize: 18,
    fontWeight: '800',
  },
});
