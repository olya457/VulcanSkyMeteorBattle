import React, {useCallback, useEffect, useState} from 'react';
import {CitadelAboutView} from '../vulcanScenes/CitadelAboutView';
import {MeteorDuelView} from '../vulcanScenes/MeteorDuelView';
import {ForgeArenaView} from '../vulcanScenes/ForgeArenaView';
import {ObsidianMarketView} from '../vulcanScenes/ObsidianMarketView';
import {IgnitionBriefingView} from '../vulcanScenes/IgnitionBriefingView';
import {OracleFlameView} from '../vulcanScenes/OracleFlameView';
import {EmberWakeView} from '../vulcanScenes/EmberWakeView';
import {ChronicleDetailView} from '../vulcanScenes/ChronicleDetailView';
import {ChronicleShelfView} from '../vulcanScenes/ChronicleShelfView';
import {VulcanRoute, BattleOrderKey, VulcanTabKey} from './routeMarks';
import {
  defaultEmberState,
  EmberState,
  loadEmberState,
  saveEmberState,
} from '../emberVault/emberState';

export function VulcanRouteForge() {
  const [route, setRoute] = useState<VulcanRoute>({name: 'splash'});
  const [gameState, setGameState] = useState<EmberState>(defaultEmberState);

  useEffect(() => {
    let active = true;

    const boot = async () => {
      const [stored] = await Promise.all([
        loadEmberState(),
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
    (next: EmberState | ((current: EmberState) => EmberState)) => {
      setGameState(current => {
        const updated = typeof next === 'function' ? next(current) : next;
        saveEmberState(updated);
        return updated;
      });
    },
    [],
  );

  const openTab = useCallback((tab: VulcanTabKey) => {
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
    (mode: BattleOrderKey) => {
      updateGameState(current => ({
        ...current,
        selectedMode: mode,
      }));
      setRoute({name: 'battle', mode});
    },
    [updateGameState],
  );

  if (route.name === 'splash') {
    return <EmberWakeView />;
  }

  if (route.name === 'onboarding') {
    return <IgnitionBriefingView onComplete={completeOnboarding} />;
  }

  if (route.name === 'battle') {
    return (
      <MeteorDuelView
        mode={route.mode}
        state={gameState}
        updateState={updateGameState}
        onBack={() => setRoute({name: 'main', tab: 'game'})}
      />
    );
  }

  if (route.name === 'storyDetail') {
    return (
      <ChronicleDetailView
        storyId={route.storyId}
        state={gameState}
        updateState={updateGameState}
        onBack={() => setRoute({name: 'main', tab: 'story'})}
      />
    );
  }

  if (route.tab === 'market') {
    return <ObsidianMarketView state={gameState} updateState={updateGameState} onOpenTab={openTab} />;
  }

  if (route.tab === 'oracle') {
    return <OracleFlameView state={gameState} updateState={updateGameState} onOpenTab={openTab} />;
  }

  if (route.tab === 'story') {
    return (
      <ChronicleShelfView
        state={gameState}
        updateState={updateGameState}
        onOpenTab={openTab}
        onOpenStory={storyId => setRoute({name: 'storyDetail', storyId})}
      />
    );
  }

  if (route.tab === 'about') {
    return <CitadelAboutView onOpenTab={openTab} />;
  }

  return (
    <ForgeArenaView
      state={gameState}
      updateState={updateGameState}
      onOpenTab={openTab}
      onStartBattle={startBattle}
    />
  );
}
