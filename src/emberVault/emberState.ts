import AsyncStorage from '@react-native-async-storage/async-storage';
import {BattleOrderKey} from '../skyRoutes/routeMarks';

export type ResourceKey = 'gold' | 'obsidian' | 'chaos' | 'magma';
export type AmmoKey = 'gold' | 'obsidian' | 'chaos';
export type SkinKey = 'classic' | 'obsidian' | 'azure' | 'golden';

export type EmberState = {
  onboardingComplete: boolean;
  selectedMode: BattleOrderKey;
  resources: Record<ResourceKey, number>;
  ammo: Record<AmmoKey, number>;
  unlockedSkins: SkinKey[];
  selectedSkin: SkinKey;
  favoriteStories: string[];
  oracleLastResult: 'Yes' | 'No' | null;
};

export type EmberStateUpdater = (
  next: EmberState | ((current: EmberState) => EmberState),
) => void;

export const defaultEmberState: EmberState = {
  onboardingComplete: false,
  selectedMode: 'easy',
  resources: {
    gold: 35,
    obsidian: 15,
    chaos: 45,
    magma: 25,
  },
  ammo: {
    gold: 20,
    obsidian: 20,
    chaos: 20,
  },
  unlockedSkins: ['classic'],
  selectedSkin: 'classic',
  favoriteStories: [],
  oracleLastResult: null,
};

const storageKey = '@vulcan_sky_meteor_battle_state_v1';

export async function loadEmberState() {
  try {
    const raw = await AsyncStorage.getItem(storageKey);

    if (!raw) {
      return defaultEmberState;
    }

    const parsed = JSON.parse(raw) as Partial<EmberState>;

    const ammo = {
      ...defaultEmberState.ammo,
      ...parsed.ammo,
    };
    const legacyAmmo =
      ammo.gold === 0 && ammo.obsidian === 10 && ammo.chaos === 0;

    return {
      ...defaultEmberState,
      ...parsed,
      resources: {
        ...defaultEmberState.resources,
        ...parsed.resources,
      },
      ammo: legacyAmmo ? defaultEmberState.ammo : ammo,
      unlockedSkins: parsed.unlockedSkins?.length
        ? parsed.unlockedSkins
        : defaultEmberState.unlockedSkins,
      favoriteStories: parsed.favoriteStories ?? defaultEmberState.favoriteStories,
    };
  } catch {
    return defaultEmberState;
  }
}

export async function saveEmberState(state: EmberState) {
  await AsyncStorage.setItem(storageKey, JSON.stringify(state));
}

export async function clearEmberState() {
  await AsyncStorage.removeItem(storageKey);
}
