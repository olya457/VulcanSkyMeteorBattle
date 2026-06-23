import AsyncStorage from '@react-native-async-storage/async-storage';
import {GameModeKey} from '../navigation/types';

export type ResourceKey = 'gold' | 'obsidian' | 'chaos' | 'magma';
export type AmmoKey = 'gold' | 'obsidian' | 'chaos';
export type SkinKey = 'classic' | 'obsidian' | 'azure' | 'golden';

export type GameState = {
  onboardingComplete: boolean;
  selectedMode: GameModeKey;
  resources: Record<ResourceKey, number>;
  ammo: Record<AmmoKey, number>;
  unlockedSkins: SkinKey[];
  selectedSkin: SkinKey;
  favoriteStories: string[];
  oracleLastResult: 'Yes' | 'No' | null;
};

export type GameStateUpdater = (
  next: GameState | ((current: GameState) => GameState),
) => void;

export const defaultGameState: GameState = {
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

export async function loadGameState() {
  try {
    const raw = await AsyncStorage.getItem(storageKey);

    if (!raw) {
      return defaultGameState;
    }

    const parsed = JSON.parse(raw) as Partial<GameState>;

    const ammo = {
      ...defaultGameState.ammo,
      ...parsed.ammo,
    };
    const legacyAmmo =
      ammo.gold === 0 && ammo.obsidian === 10 && ammo.chaos === 0;

    return {
      ...defaultGameState,
      ...parsed,
      resources: {
        ...defaultGameState.resources,
        ...parsed.resources,
      },
      ammo: legacyAmmo ? defaultGameState.ammo : ammo,
      unlockedSkins: parsed.unlockedSkins?.length
        ? parsed.unlockedSkins
        : defaultGameState.unlockedSkins,
      favoriteStories: parsed.favoriteStories ?? defaultGameState.favoriteStories,
    };
  } catch {
    return defaultGameState;
  }
}

export async function saveGameState(state: GameState) {
  await AsyncStorage.setItem(storageKey, JSON.stringify(state));
}

export async function clearGameState() {
  await AsyncStorage.removeItem(storageKey);
}
