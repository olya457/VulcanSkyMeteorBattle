import React, {useMemo} from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import {vulcanArt} from '../vulcanArt';
import {EmberBackdrop} from '../forgeControls/EmberBackdrop';
import {FlameTabRail} from '../forgeControls/FlameTabRail';
import {CitadelHeader} from '../forgeControls/CitadelHeader';
import {LavaActionButton} from '../forgeControls/LavaActionButton';
import {RelicCounterPill} from '../forgeControls/RelicCounterPill';
import {colors, platformBottomInset, spacing} from '../magmaStyle/magmaTheme';
import {battleOrders} from '../vulcanCodex/battleOrders';
import {BattleOrderKey, VulcanTabKey} from '../skyRoutes/routeMarks';
import {EmberState, EmberStateUpdater} from '../emberVault/emberState';

type ForgeArenaViewProps = {
  state: EmberState;
  updateState: EmberStateUpdater;
  onOpenTab: (tab: VulcanTabKey) => void;
  onStartBattle: (mode: BattleOrderKey) => void;
};

export function ForgeArenaView({state, updateState, onOpenTab, onStartBattle}: ForgeArenaViewProps) {
  const {width, height} = useWindowDimensions();
  const compact = width < 360 || height < 730;
  const selectedMode = useMemo(
    () => battleOrders.find(mode => mode.id === state.selectedMode) ?? battleOrders[0],
    [state.selectedMode],
  );

  const handleSelect = (mode: BattleOrderKey) => {
    updateState(current => ({
      ...current,
      selectedMode: mode,
    }));
  };

  return (
    <EmberBackdrop>
      <CitadelHeader title="Game" onLogoPress={() => onOpenTab('about')} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          {
            paddingBottom: platformBottomInset + spacing.navHeight + 16,
          },
        ]}>
        <View style={[styles.modeTitle, compact && styles.modeTitleCompact]}>
          <Text style={styles.modeTitleText}>Choose mode</Text>
        </View>
        {battleOrders.map(mode => {
          const active = state.selectedMode === mode.id;

          return (
            <Pressable
              key={mode.id}
              onPress={() => handleSelect(mode.id)}
              style={({pressed}) => [
                styles.modeCard,
                active && styles.modeCardActive,
                pressed && styles.pressed,
              ]}>
              <Image
                source={mode.image}
                style={[styles.modeImage, compact && styles.modeImageCompact]}
                resizeMode="cover"
              />
              <View style={styles.modeCopy}>
                <Text style={[styles.modeName, compact && styles.modeNameCompact]} numberOfLines={1} adjustsFontSizeToFit>
                  {mode.title}
                </Text>
                <Text style={[styles.modeDescription, compact && styles.modeDescriptionCompact]}>
                  {mode.description}
                </Text>
              </View>
            </Pressable>
          );
        })}
        <View style={styles.resources}>
          <RelicCounterPill icon={vulcanArt.ammoGold} value={state.ammo.gold} compact={compact} />
          <RelicCounterPill icon={vulcanArt.ammoObsidian} value={state.ammo.obsidian} compact={compact} />
          <RelicCounterPill icon={vulcanArt.ammoChaos} value={state.ammo.chaos} compact={compact} />
        </View>
        <LavaActionButton
          label="Choose"
          onPress={() => onStartBattle(selectedMode.id)}
          style={styles.choose}
        />
      </ScrollView>
      <FlameTabRail active="game" onChange={onOpenTab} />
    </EmberBackdrop>
  );
}

const styles = StyleSheet.create({
  scroll: {
    alignItems: 'center',
  },
  modeTitle: {
    height: 44,
    width: '72%',
    borderRadius: 13,
    backgroundColor: colors.wineSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  modeTitleCompact: {
    height: 38,
  },
  modeTitleText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '900',
  },
  modeCard: {
    width: '100%',
    minHeight: 92,
    borderRadius: 8,
    borderWidth: 1.2,
    borderColor: colors.gold,
    backgroundColor: colors.wineSoft,
    flexDirection: 'row',
    padding: 6,
    marginBottom: 10,
  },
  modeCardActive: {
    borderColor: colors.goldLight,
    backgroundColor: 'rgba(75, 0, 9, 0.96)',
  },
  pressed: {
    opacity: 0.8,
  },
  modeImage: {
    width: 96,
    height: 82,
    borderRadius: 6,
  },
  modeImageCompact: {
    width: 82,
    height: 72,
  },
  modeCopy: {
    flex: 1,
    paddingLeft: 10,
    justifyContent: 'center',
  },
  modeName: {
    color: colors.goldLight,
    fontSize: 18,
    fontWeight: '900',
    textShadowColor: '#180000',
    textShadowOffset: {width: 1, height: 1},
    textShadowRadius: 2,
  },
  modeNameCompact: {
    fontSize: 16,
  },
  modeDescription: {
    marginTop: 4,
    color: colors.muted,
    fontSize: 12,
    lineHeight: 16,
  },
  modeDescriptionCompact: {
    fontSize: 11,
    lineHeight: 14,
  },
  resources: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  choose: {
    marginTop: 14,
    width: 184,
    minHeight: 48,
  },
});
