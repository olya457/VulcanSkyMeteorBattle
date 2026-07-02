import React, {useMemo, useState} from 'react';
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
import {VulcanTabKey} from '../skyRoutes/routeMarks';
import {AmmoKey, EmberState, EmberStateUpdater, SkinKey} from '../emberVault/emberState';

type ObsidianMarketViewProps = {
  state: EmberState;
  updateState: EmberStateUpdater;
  onOpenTab: (tab: VulcanTabKey) => void;
};

type MarketSection = 'ammo' | 'skins';

const ammoItems: {
  key: AmmoKey;
  title: string;
  icon: ReturnType<typeof require>;
  pack: number;
  price: number;
}[] = [
  {key: 'gold', title: 'Golden shot', icon: vulcanArt.ammoGold, pack: 10, price: 1},
  {key: 'obsidian', title: 'Obsidian shot', icon: vulcanArt.ammoObsidian, pack: 5, price: 5},
  {key: 'chaos', title: 'Chaos shot', icon: vulcanArt.ammoChaos, pack: 1, price: 9},
];

const skinItems: {
  key: SkinKey;
  title: string;
  image: ReturnType<typeof require>;
  price: number;
}[] = [
  {key: 'classic', title: 'Classic skin', image: vulcanArt.thumbFallingFire, price: 0},
  {key: 'obsidian', title: 'Obsidian Core', image: vulcanArt.thumbLastShot, price: 15},
  {key: 'azure', title: 'Azure Magma', image: vulcanArt.thumbChaosMode, price: 20},
  {key: 'golden', title: 'Golden Rift', image: vulcanArt.thumbGoldenRise, price: 25},
];

export function ObsidianMarketView({state, updateState, onOpenTab}: ObsidianMarketViewProps) {
  const [section, setSection] = useState<MarketSection>('ammo');
  const [ammoIndex, setAmmoIndex] = useState(0);
  const [amount, setAmount] = useState(0);
  const {width, height} = useWindowDimensions();
  const compact = width < 360 || height < 730;
  const selectedAmmo = ammoItems[ammoIndex];
  const exchangeUnits = amount / selectedAmmo.pack;
  const cost = useMemo(
    () => exchangeUnits * selectedAmmo.price,
    [exchangeUnits, selectedAmmo.price],
  );
  const canExchange = amount > 0 && state.resources.magma >= cost;

  const moveAmmo = (direction: 1 | -1) => {
    setAmmoIndex(current => {
      const next = current + direction;

      if (next < 0) {
        return ammoItems.length - 1;
      }

      if (next >= ammoItems.length) {
        return 0;
      }

      return next;
    });
    setAmount(0);
  };

  const changeAmount = (direction: 1 | -1) => {
    setAmount(current => {
      const next = current + direction * selectedAmmo.pack;
      return Math.max(0, Math.min(990, next));
    });
  };

  const buyAmmo = () => {
    if (!canExchange) {
      return;
    }

    const ammoKey = selectedAmmo.key;
    const purchaseAmount = amount;
    const purchaseCost = cost;

    updateState(current => {
      if (current.resources.magma < purchaseCost) {
        return current;
      }

      return {
        ...current,
        resources: {
          ...current.resources,
          magma: current.resources.magma - purchaseCost,
        },
        ammo: {
          ...current.ammo,
          [ammoKey]: current.ammo[ammoKey] + purchaseAmount,
        },
      };
    });
    setAmount(0);
  };

  const handleSkin = (skin: SkinKey, price: number) => {
    const unlocked = state.unlockedSkins.includes(skin);

    if (unlocked) {
      updateState(current => ({
        ...current,
        selectedSkin: skin,
      }));
      return;
    }

    if (state.resources.magma < price) {
      return;
    }

    updateState(current => ({
      ...current,
      resources: {
        ...current.resources,
        magma: current.resources.magma - price,
      },
      unlockedSkins: [...current.unlockedSkins, skin],
      selectedSkin: skin,
    }));
  };

  return (
    <EmberBackdrop>
      <CitadelHeader title="Market" onLogoPress={() => onOpenTab('about')} />
      <View style={styles.segment}>
        <Pressable
          onPress={() => setSection('ammo')}
          style={[styles.segmentButton, section === 'ammo' && styles.segmentButtonActive]}>
          <Text style={[styles.segmentText, section === 'ammo' && styles.segmentTextActive]}>
            Ammunition
          </Text>
        </Pressable>
        <Pressable
          onPress={() => setSection('skins')}
          style={[styles.segmentButton, section === 'skins' && styles.segmentButtonActive]}>
          <Text style={[styles.segmentText, section === 'skins' && styles.segmentTextActive]}>
            Skins
          </Text>
        </Pressable>
      </View>
      <View style={styles.resources}>
        <RelicCounterPill icon={vulcanArt.ammoGold} value={state.ammo.gold} compact={compact} />
        <RelicCounterPill icon={vulcanArt.ammoObsidian} value={state.ammo.obsidian} compact={compact} />
        <RelicCounterPill icon={vulcanArt.ammoChaos} value={state.ammo.chaos} compact={compact} />
      </View>
      {section === 'ammo' ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.ammoScroll,
            {
              paddingBottom: platformBottomInset + spacing.navHeight + 16,
            },
          ]}>
          <View style={styles.ammoStage}>
            <Pressable
              testID="ammo-previous"
              onPress={() => moveAmmo(-1)}
              style={styles.arrowButton}>
              <Text style={styles.arrowText}>‹</Text>
            </Pressable>
            <View style={styles.ammoVisual}>
              <Image source={selectedAmmo.icon} style={styles.ammoImage} resizeMode="contain" />
              <Text style={styles.ammoTitle}>{selectedAmmo.title}</Text>
            </View>
            <Pressable
              testID="ammo-next"
              onPress={() => moveAmmo(1)}
              style={styles.arrowButton}>
              <Text style={styles.arrowText}>›</Text>
            </Pressable>
          </View>
          <View style={styles.exchangeBox}>
            <View style={styles.exchangeTop}>
              <View style={styles.rate}>
                <Image source={vulcanArt.magmaCluster} style={styles.rateIcon} resizeMode="contain" />
                <Text style={styles.rateText}>
                  {selectedAmmo.price} = {selectedAmmo.pack}
                </Text>
              </View>
              <RelicCounterPill icon={vulcanArt.magmaCluster} value={state.resources.magma} compact />
            </View>
            <View style={styles.stepper}>
              <Pressable
                testID="ammo-decrease"
                onPress={() => changeAmount(-1)}
                style={styles.stepButton}>
                <Text style={styles.stepText}>−</Text>
              </Pressable>
              <View style={styles.amountBox}>
                <Text style={styles.amountText}>{String(amount).padStart(3, '0')}</Text>
              </View>
              <Pressable
                testID="ammo-increase"
                onPress={() => changeAmount(1)}
                style={styles.stepButton}>
                <Text style={styles.stepText}>+</Text>
              </Pressable>
            </View>
            <LavaActionButton
              testID="ammo-exchange"
              label={`Exchange for ${cost || selectedAmmo.price}`}
              onPress={buyAmmo}
              disabled={!canExchange}
              style={styles.exchangeButton}
              textStyle={styles.exchangeText}
            />
          </View>
        </ScrollView>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.skinScroll,
            {
              paddingBottom: platformBottomInset + spacing.navHeight + 16,
            },
          ]}>
          <RelicCounterPill icon={vulcanArt.magmaCluster} value={state.resources.magma} compact />
          {skinItems.map(skin => {
            const unlocked = state.unlockedSkins.includes(skin.key);
            const selected = state.selectedSkin === skin.key;
            const label = selected ? 'Dressed' : unlocked ? 'To dress' : `Exchange for ${skin.price}`;

            return (
              <View key={skin.key} style={styles.skinCard}>
                <Image source={skin.image} style={styles.skinImage} resizeMode="cover" />
                <View style={styles.skinCopy}>
                  <Text style={styles.skinTitle} numberOfLines={1} adjustsFontSizeToFit>
                    {skin.title}
                  </Text>
                  <LavaActionButton
                    label={label}
                    onPress={() => handleSkin(skin.key, skin.price)}
                    disabled={!unlocked && state.resources.magma < skin.price}
                    style={styles.skinButton}
                    textStyle={styles.skinButtonText}
                  />
                </View>
              </View>
            );
          })}
        </ScrollView>
      )}
      <FlameTabRail active="market" onChange={onOpenTab} />
    </EmberBackdrop>
  );
}

const styles = StyleSheet.create({
  segment: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  segmentButton: {
    flex: 1,
    height: 42,
    borderRadius: 12,
    backgroundColor: colors.wineSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 3,
  },
  segmentButtonActive: {
    borderWidth: 1,
    borderColor: colors.gold,
  },
  segmentText: {
    color: 'rgba(246,194,26,0.55)',
    fontSize: 13,
    fontWeight: '900',
  },
  segmentTextActive: {
    color: colors.goldLight,
  },
  resources: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  ammoScroll: {
    alignItems: 'center',
  },
  ammoStage: {
    width: '100%',
    minHeight: 210,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ammoVisual: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  ammoImage: {
    width: 190,
    height: 190,
  },
  ammoTitle: {
    color: colors.goldLight,
    fontSize: 17,
    fontWeight: '900',
  },
  arrowButton: {
    width: 34,
    height: 34,
    borderRadius: 9,
    backgroundColor: colors.wineSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowText: {
    color: colors.goldLight,
    fontSize: 30,
    lineHeight: 31,
    fontWeight: '900',
  },
  exchangeBox: {
    width: '78%',
    minHeight: 140,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.gold,
    backgroundColor: colors.wineSoft,
    padding: 12,
    alignItems: 'center',
  },
  exchangeTop: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rate: {
    height: 28,
    minWidth: 86,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: colors.gold,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 7,
  },
  rateIcon: {
    width: 21,
    height: 21,
    marginRight: 5,
  },
  rateText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: '900',
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
  },
  stepButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepText: {
    color: colors.goldLight,
    fontSize: 19,
    fontWeight: '900',
  },
  amountBox: {
    width: 78,
    height: 34,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
  },
  amountText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '900',
  },
  exchangeButton: {
    marginTop: 12,
    minHeight: 34,
    minWidth: 134,
    borderRadius: 13,
  },
  exchangeText: {
    fontSize: 11,
  },
  skinScroll: {
    alignItems: 'center',
  },
  skinCard: {
    width: '100%',
    minHeight: 88,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.gold,
    backgroundColor: colors.wineSoft,
    flexDirection: 'row',
    padding: 6,
    marginTop: 8,
  },
  skinImage: {
    width: 78,
    height: 76,
    borderRadius: 6,
  },
  skinCopy: {
    flex: 1,
    paddingLeft: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  skinTitle: {
    color: colors.goldLight,
    fontSize: 16,
    fontWeight: '900',
    marginBottom: 8,
  },
  skinButton: {
    minHeight: 32,
    minWidth: 112,
    borderRadius: 12,
  },
  skinButtonText: {
    fontSize: 11,
  },
});
