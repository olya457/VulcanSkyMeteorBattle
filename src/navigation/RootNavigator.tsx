import React, {useCallback, useEffect, useState} from 'react';
import {AboutScreen} from '../screens/AboutScreen';
import {BattleScreen} from '../screens/BattleScreen';
import {GameScreen} from '../screens/GameScreen';
import {MarketScreen} from '../screens/MarketScreen';
import {OnboardingScreen} from '../screens/OnboardingScreen';
import {OracleScreen} from '../screens/OracleScreen';
import {SplashScreen} from '../screens/SplashScreen';
import {StoryDetailScreen} from '../screens/StoryDetailScreen';
import {StoryScreen} from '../screens/StoryScreen';
import {AppRoute, GameModeKey, TabKey} from './types';
import {
  defaultGameState,
  GameState,
  loadGameState,
  saveGameState,
} from '../storage/gameStorage';

export function RootNavigator() {
  const [route, setRoute] = useState<AppRoute>({name: 'splash'});
  const [gameState, setGameState] = useState<GameState>(defaultGameState);

  useEffect(() => {
    let active = true;

    const boot = async () => {
      const [stored] = await Promise.all([
        loadGameState(),
        new Promise(resolve => setTimeout(resolve, 5000)),
      ]);

      if (!active) {
        return;
      }

      setGameState(stored);
      setRoute(stored.onboardingComplete ? {name: 'main', tab: 'game'} : {name: 'onboarding'});
    };

    boot();

    return () => {
      active = false;
    };
  }, []);

  const updateGameState = useCallback(
    (next: GameState | ((current: GameState) => GameState)) => {
      setGameState(current => {
        const updated = typeof next === 'function' ? next(current) : next;
        saveGameState(updated);
        return updated;
      });
    },
    [],
  );

  const openTab = useCallback((tab: TabKey) => {
    setRoute({name: 'main', tab});
  }, []);

  const completeOnboarding = useCallback(() => {
    updateGameState(current => ({
      ...current,
      onboardingComplete: true,
    }));
    setRoute({name: 'main', tab: 'game'});
  }, [updateGameState]);

  const startBattle = useCallback(
    (mode: GameModeKey) => {
      updateGameState(current => ({
        ...current,
        selectedMode: mode,
      }));
      setRoute({name: 'battle', mode});
    },
    [updateGameState],
  );

  if (route.name === 'splash') {
    return <SplashScreen />;
  }

  if (route.name === 'onboarding') {
    return <OnboardingScreen onComplete={completeOnboarding} />;
  }

  if (route.name === 'battle') {
    return (
      <BattleScreen
        mode={route.mode}
        state={gameState}
        updateState={updateGameState}
        onBack={() => setRoute({name: 'main', tab: 'game'})}
      />
    );
  }

  if (route.name === 'storyDetail') {
    return (
      <StoryDetailScreen
        storyId={route.storyId}
        state={gameState}
        updateState={updateGameState}
        onBack={() => setRoute({name: 'main', tab: 'story'})}
      />
    );
  }

  if (route.tab === 'market') {
    return <MarketScreen state={gameState} updateState={updateGameState} onOpenTab={openTab} />;
  }

  if (route.tab === 'oracle') {
    return <OracleScreen state={gameState} updateState={updateGameState} onOpenTab={openTab} />;
  }

  if (route.tab === 'story') {
    return (
      <StoryScreen
        state={gameState}
        updateState={updateGameState}
        onOpenTab={openTab}
        onOpenStory={storyId => setRoute({name: 'storyDetail', storyId})}
      />
    );
  }

  if (route.tab === 'about') {
    return <AboutScreen onOpenTab={openTab} />;
  }

  return (
    <GameScreen
      state={gameState}
      updateState={updateGameState}
      onOpenTab={openTab}
      onStartBattle={startBattle}
    />
  );
}
