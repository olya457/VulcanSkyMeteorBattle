import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {colors, platformBottomInset} from '../magmaStyle/magmaTheme';
import {VulcanTabKey} from '../skyRoutes/routeMarks';

type FlameTabRailProps = {
  active: VulcanTabKey;
  onChange: (tab: VulcanTabKey) => void;
};

const tabs: {key: VulcanTabKey; icon: string}[] = [
  {key: 'game', icon: '🎮'},
  {key: 'market', icon: '🛒'},
  {key: 'oracle', icon: '❔'},
  {key: 'story', icon: '📜'},
  {key: 'about', icon: 'ℹ️'},
];

export function FlameTabRail({active, onChange}: FlameTabRailProps) {
  return (
    <View style={[styles.shell, {bottom: platformBottomInset}]}>
      {tabs.map(tab => {
        const isActive = active === tab.key;

        return (
          <Pressable
            key={tab.key}
            onPress={() => onChange(tab.key)}
            style={({pressed}) => [
              styles.item,
              isActive && styles.itemActive,
              pressed && styles.itemPressed,
            ]}>
            <Text style={[styles.icon, isActive && styles.iconActive]}>{tab.icon}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    position: 'absolute',
    left: 14,
    right: 14,
    minHeight: 60,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 216, 66, 0.34)',
    backgroundColor: 'rgba(38, 0, 4, 0.42)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
  },
  item: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 1.2,
    borderColor: 'rgba(246, 194, 26, 0.7)',
    backgroundColor: 'rgba(75, 0, 9, 0.72)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemActive: {
    borderColor: colors.goldLight,
    backgroundColor: 'rgba(255, 244, 109, 0.22)',
  },
  itemPressed: {
    transform: [{scale: 0.96}],
  },
  icon: {
    fontSize: 21,
    opacity: 0.72,
  },
  iconActive: {
    opacity: 1,
  },
});
