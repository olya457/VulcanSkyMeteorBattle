import React, {useEffect, useRef, useState} from 'react';
import {
  Image,
  ImageBackground,
  GestureResponderEvent,
  Pressable,
  SafeAreaView,
  Share,
  StatusBar,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import {vulcanArt} from '../vulcanArt';
import {RelicCounterPill} from '../forgeControls/RelicCounterPill';
import {ObsidianGhostButton} from '../forgeControls/ObsidianGhostButton';
import {LavaActionButton} from '../forgeControls/LavaActionButton';
import {colors, platformTopInset} from '../magmaStyle/magmaTheme';
import {getBattleOrder} from '../vulcanCodex/battleOrders';
import {BattleOrderKey} from '../skyRoutes/routeMarks';
import {
  AmmoKey,
  defaultEmberState,
  EmberState,
  EmberStateUpdater,
} from '../emberVault/emberState';

type MeteorDuelViewProps = {
  mode: BattleOrderKey;
  state: EmberState;
  updateState: EmberStateUpdater;
  onBack: () => void;
};

type Meteor = {
  id: number;
  x: number;
  y: number;
  size: number;
  icon: ReturnType<typeof require>;
  health: number;
  drift: number;
  speed: number;
};

type ShotEffect = {
  id: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  angle: string;
  distance: number;
  icon: ReturnType<typeof require>;
};

type Point = {
  x: number;
  y: number;
};

const ammoCapacity = 20;
const meteorHealth = 3;
const bottomLimitOffset = 180;
const shotVisualSize = 36;

const modeSettings: Record<
  BattleOrderKey,
  {maxActive: number; spawnDelay: number; speed: number}
> = {
  easy: {maxActive: 3, spawnDelay: 1300, speed: 1.25},
  normal: {maxActive: 4, spawnDelay: 1050, speed: 1.65},
  hard: {maxActive: 5, spawnDelay: 820, speed: 2.05},
};

const weapons: {
  key: AmmoKey;
  icon: ReturnType<typeof require>;
  damage: number;
}[] = [
  {key: 'gold', icon: vulcanArt.ammoGold, damage: 1},
  {key: 'obsidian', icon: vulcanArt.ammoObsidian, damage: 2},
  {key: 'chaos', icon: vulcanArt.ammoChaos, damage: 3},
];

const meteorIcons = [vulcanArt.magmaCluster, vulcanArt.ammoObsidian];

function distanceToShotPath(point: Point, start: Point, end: Point) {
  const deltaX = end.x - start.x;
  const deltaY = end.y - start.y;
  const lengthSquared = deltaX * deltaX + deltaY * deltaY;

  if (lengthSquared === 0) {
    return {distance: Math.hypot(point.x - start.x, point.y - start.y), progress: 0};
  }

  const rawProgress =
    ((point.x - start.x) * deltaX + (point.y - start.y) * deltaY) / lengthSquared;
  const progress = Math.max(0, Math.min(1, rawProgress));
  const closestX = start.x + progress * deltaX;
  const closestY = start.y + progress * deltaY;

  return {
    distance: Math.hypot(point.x - closestX, point.y - closestY),
    progress,
  };
}

function meteorCenter(meteor: Meteor): Point {
  return {
    x: meteor.x + meteor.size / 2,
    y: meteor.y + meteor.size / 2,
  };
}

function findMeteorOnShotPath(meteors: Meteor[], start: Point, end: Point) {
  return meteors
    .map(meteor => {
      const center = meteorCenter(meteor);
      const hit = distanceToShotPath(center, start, end);
      const hitRadius = meteor.size * 0.48 + 12;

      return {
        meteor,
        progress: hit.progress,
        isHit: hit.distance <= hitRadius && hit.progress > 0.02,
      };
    })
    .filter(item => item.isHit)
    .sort((left, right) => left.progress - right.progress)[0]?.meteor;
}

function createMeteor(index: number, width: number, speed: number): Meteor {
  const size = index % 2 === 0 ? 70 : 58;
  const areaWidth = Math.max(width - size - 24, 1);

  return {
    id: index,
    x: 12 + ((index * 83) % areaWidth),
    y: -size - ((index * 31) % 90),
    size,
    icon: meteorIcons[index % meteorIcons.length],
    health: meteorHealth,
    drift: index % 3 === 0 ? 0.24 : index % 3 === 1 ? -0.18 : 0,
    speed,
  };
}

export function MeteorDuelView({mode, state, updateState, onBack}: MeteorDuelViewProps) {
  const modeData = getBattleOrder(mode);
  const settings = modeSettings[mode];
  const {width, height} = useWindowDimensions();
  const [phase, setPhase] = useState<'countdown' | 'play' | 'result'>('countdown');
  const [countdown, setCountdown] = useState(3);
  const [meteors, setMeteors] = useState<Meteor[]>([]);
  const [spawnedCount, setSpawnedCount] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAmmo, setSelectedAmmo] = useState<AmmoKey>('gold');
  const [shotEffect, setShotEffect] = useState<ShotEffect | null>(null);
  const [playAreaSize, setPlayAreaSize] = useState({width, height});
  const playAreaRef = useRef<View | null>(null);
  const awarded = useRef(false);
  const shotLocks = useRef<Set<number>>(new Set());
  const compact = width < 360 || height < 730;

  useEffect(() => {
    setPhase('countdown');
    setCountdown(3);
    setScore(0);
    setShotEffect(null);
    setSpawnedCount(0);
    awarded.current = false;
    shotLocks.current = new Set();
    setMeteors([]);
  }, [height, modeData.meteorCount, width]);

  useEffect(() => {
    const hasLegacyAmmo =
      state.ammo.gold === 0 && state.ammo.obsidian === 10 && state.ammo.chaos === 0;

    if (!hasLegacyAmmo) {
      return;
    }

    updateState(current => ({
      ...current,
      ammo: defaultEmberState.ammo,
    }));
  }, [state.ammo, updateState]);

  useEffect(() => {
    if (state.ammo[selectedAmmo] > 0) {
      return;
    }

    const available = weapons.find(weapon => state.ammo[weapon.key] > 0);

    if (available) {
      setSelectedAmmo(available.key);
    }
  }, [selectedAmmo, state.ammo]);

  useEffect(() => {
    if (phase !== 'countdown') {
      return;
    }

    const id = setInterval(() => {
      setCountdown(current => {
        if (current <= 1) {
          clearInterval(id);
          setPhase('play');
          return 0;
        }

        return current - 1;
      });
    }, 900);

    return () => clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (
      phase !== 'play' ||
      spawnedCount < modeData.meteorCount ||
      meteors.length !== 0 ||
      awarded.current
    ) {
      return;
    }

    awarded.current = true;
    if (score >= modeData.meteorCount) {
      updateState(current => ({
        ...current,
        resources: {
          ...current.resources,
          magma: current.resources.magma + modeData.reward,
        },
      }));
    }
    setPhase('result');
  }, [
    meteors.length,
    modeData.meteorCount,
    modeData.reward,
    phase,
    score,
    spawnedCount,
    updateState,
  ]);

  useEffect(() => {
    if (phase !== 'play') {
      return;
    }

    const hasAmmo = weapons.some(weapon => state.ammo[weapon.key] > 0);

    if (!hasAmmo) {
      setPhase('result');
    }
  }, [phase, state.ammo]);

  useEffect(() => {
    if (
      phase !== 'play' ||
      spawnedCount >= modeData.meteorCount ||
      meteors.length >= settings.maxActive
    ) {
      return;
    }

    const timeout = setTimeout(() => {
      setMeteors(current => {
        if (current.length >= settings.maxActive) {
          return current;
        }

        return [
          ...current,
          createMeteor(spawnedCount, width, settings.speed),
        ];
      });
      setSpawnedCount(value => value + 1);
    }, spawnedCount === 0 ? 120 : settings.spawnDelay);

    return () => clearTimeout(timeout);
  }, [
    meteors.length,
    modeData.meteorCount,
    phase,
    settings.maxActive,
    settings.spawnDelay,
    settings.speed,
    spawnedCount,
    width,
  ]);

  useEffect(() => {
    if (phase !== 'play') {
      return;
    }

    const interval = setInterval(() => {
      setMeteors(current =>
        current
          .map(meteor => ({
            ...meteor,
            x: Math.max(
              8,
              Math.min(width - meteor.size - 8, meteor.x + meteor.drift),
            ),
            y: meteor.y + meteor.speed,
          }))
          .filter(meteor => meteor.y < height - bottomLimitOffset),
      );
    }, 40);

    return () => clearInterval(interval);
  }, [height, phase, width]);

  const consumeShot = (weapon: (typeof weapons)[number]) => {
    updateState(value => ({
      ...value,
      ammo: {
        ...value.ammo,
        [weapon.key]: Math.max(0, value.ammo[weapon.key] - 1),
      },
    }));
  };

  const getShotStart = (): Point => ({
    x: playAreaSize.width / 2,
    y: playAreaSize.height - (compact ? 118 : 142),
  });

  const showShot = (
    start: Point,
    target: Point,
    icon: ReturnType<typeof require>,
  ) => {
    const deltaX = target.x - start.x;
    const deltaY = target.y - start.y;

    setShotEffect({
      id: Date.now(),
      startX: start.x,
      startY: start.y,
      endX: target.x,
      endY: target.y,
      angle: `${Math.atan2(deltaY, deltaX)}rad`,
      distance: Math.max(42, Math.sqrt(deltaX * deltaX + deltaY * deltaY)),
      icon,
    });
  };

  const fireAtTarget = (targetX: number, targetY: number) => {
    if (phase !== 'play' || state.ammo[selectedAmmo] <= 0) {
      return;
    }

    const weapon = weapons.find(item => item.key === selectedAmmo) ?? weapons[0];
    const shotStart = getShotStart();
    const shotTarget = {x: targetX, y: targetY};
    const target = findMeteorOnShotPath(meteors, shotStart, shotTarget);
    const visualTarget = target ? meteorCenter(target) : shotTarget;

    showShot(shotStart, visualTarget, weapon.icon);
    consumeShot(weapon);

    if (!target || shotLocks.current.has(target.id)) {
      return;
    }

    const destroyed = target.health <= weapon.damage;
    shotLocks.current.add(target.id);
    setMeteors(current =>
      current.flatMap(meteor => {
        if (meteor.id !== target.id) {
          return [meteor];
        }

        const health = meteor.health - weapon.damage;

        return health <= 0 ? [] : [{...meteor, health}];
      }),
    );
    if (destroyed) {
      setScore(value => value + 1);
    }
    if (destroyed) {
      updateState(value => ({
        ...value,
        resources: {
          ...value.resources,
          magma: value.resources.magma + 1,
        },
      }));
    }

    setTimeout(() => {
      shotLocks.current.delete(target.id);
    }, 180);
  };

  const fireFromPlayArea = (event: GestureResponderEvent) => {
    const {pageX, pageY, locationX, locationY} = event.nativeEvent;

    playAreaRef.current?.measureInWindow((x, y) => {
      fireAtTarget(pageX - x, pageY - y);
    });

    if (!playAreaRef.current) {
      fireAtTarget(locationX, locationY);
    }
  };

  useEffect(() => {
    if (!shotEffect) {
      return;
    }

    const timeout = setTimeout(() => setShotEffect(null), 420);

    return () => clearTimeout(timeout);
  }, [shotEffect]);

  const share = () => {
    const cleared = meteors.length === 0;
    const totalReward = score + (cleared ? modeData.reward : 0);

    Share.share({
      message: `Coyn Meteor Volcano Clash: ${modeData.title}, destroyed ${score}, magma ${totalReward}.`,
    });
  };

  const cleared = phase === 'result' && score >= modeData.meteorCount;
  const totalReward = score + (cleared ? modeData.reward : 0);

  return (
    <ImageBackground source={modeData.image} resizeMode="cover" style={styles.root}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
      <SafeAreaView style={styles.safe}>
        <View style={[styles.topBar, {paddingTop: platformTopInset + 8}]}>
          <ObsidianGhostButton label="Back" icon="‹" onPress={onBack} style={styles.backButton} />
          <View style={styles.topResources}>
            {weapons.map(weapon => {
              const active = selectedAmmo === weapon.key;
              const disabled = state.ammo[weapon.key] <= 0;

              return (
                <Pressable
                  key={weapon.key}
                  onPress={() => setSelectedAmmo(weapon.key)}
                  disabled={disabled}
                  style={[
                    styles.weaponButton,
                    active && styles.weaponButtonActive,
                    disabled && styles.weaponButtonDisabled,
                  ]}>
                  <Image source={weapon.icon} style={styles.weaponIcon} resizeMode="contain" />
                  <Text style={styles.weaponCount}>
                    {String(state.ammo[weapon.key]).padStart(2, '0')}/{ammoCapacity}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
        <Pressable
          ref={playAreaRef}
          style={styles.playArea}
          onPress={fireFromPlayArea}
          onLayout={event => setPlayAreaSize(event.nativeEvent.layout)}>
          {phase === 'countdown' ? (
            <Text style={[styles.countdown, compact && styles.countdownCompact]}>
              {countdown}
            </Text>
          ) : null}
          {phase === 'play'
            ? meteors.map(meteor => (
                <View
                  key={meteor.id}
                  pointerEvents="none"
                  style={[
                    styles.meteor,
                    {
                      width: meteor.size,
                      height: meteor.size,
                      left: meteor.x,
                      top: meteor.y,
                    },
                  ]}>
                  <Image source={meteor.icon} style={styles.meteorImage} resizeMode="contain" />
                  <View style={styles.healthBar}>
                    <View
                      style={[
                        styles.healthFill,
                        {width: `${(meteor.health / meteorHealth) * 100}%`},
                      ]}
                    />
                  </View>
                </View>
              ))
            : null}
          {shotEffect ? (
            <Image
              source={shotEffect.icon}
              style={[
                styles.shotEffect,
                {
                  left: shotEffect.endX - shotVisualSize / 2,
                  top: shotEffect.endY - shotVisualSize / 2,
                },
              ]}
              resizeMode="contain"
            />
          ) : null}
          {shotEffect ? (
            <View
              pointerEvents="none"
              style={[
                styles.shotTrail,
                {
                  width: shotEffect.distance,
                  left:
                    (shotEffect.startX + shotEffect.endX) / 2 -
                    shotEffect.distance / 2,
                  top: (shotEffect.startY + shotEffect.endY) / 2,
                  transform: [{rotate: shotEffect.angle}],
                },
              ]}
            />
          ) : null}
          <Image
            source={vulcanArt.playerVolcano}
            style={[styles.volcano, compact && styles.volcanoCompact]}
            resizeMode="contain"
          />
          {phase === 'result' ? (
            <View style={styles.resultCard}>
              <Text style={styles.resultMode}>{modeData.title}</Text>
              <Text style={styles.resultLabel}>{cleared ? 'Cleared' : 'No ammo'}</Text>
              <Text style={styles.resultScore}>{score} destroyed</Text>
              <RelicCounterPill icon={vulcanArt.magmaCluster} value={totalReward} />
              <View style={styles.resultActions}>
                <ObsidianGhostButton label="Back" icon="‹" onPress={onBack} style={styles.resultBack} />
                <LavaActionButton label="Share" onPress={share} style={styles.resultShare} />
              </View>
            </View>
          ) : null}
        </Pressable>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.wineDark,
  },
  safe: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  backButton: {
    width: 92,
    height: 48,
  },
  topResources: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  weaponButton: {
    width: 82,
    height: 58,
    borderRadius: 16,
    borderWidth: 1.3,
    borderColor: colors.gold,
    backgroundColor: colors.wineSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 4,
  },
  weaponButtonActive: {
    borderColor: '#16a8ff',
    borderWidth: 2.4,
  },
  weaponButtonDisabled: {
    opacity: 0.42,
  },
  weaponIcon: {
    width: 34,
    height: 34,
  },
  weaponCount: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '900',
    marginTop: -2,
  },
  playArea: {
    flex: 1,
  },
  countdown: {
    position: 'absolute',
    alignSelf: 'center',
    top: '34%',
    color: colors.goldLight,
    fontSize: 96,
    fontWeight: '900',
    textShadowColor: '#8b0000',
    textShadowOffset: {width: 2, height: 3},
    textShadowRadius: 3,
    zIndex: 6,
  },
  countdownCompact: {
    fontSize: 74,
  },
  meteor: {
    position: 'absolute',
    zIndex: 4,
  },
  meteorImage: {
    width: '100%',
    height: '100%',
  },
  healthBar: {
    position: 'absolute',
    left: 8,
    right: 8,
    bottom: 0,
    height: 5,
    borderRadius: 3,
    overflow: 'hidden',
    backgroundColor: 'rgba(38, 0, 4, 0.65)',
  },
  healthFill: {
    height: '100%',
    borderRadius: 3,
    backgroundColor: colors.goldLight,
  },
  shotEffect: {
    position: 'absolute',
    width: shotVisualSize,
    height: shotVisualSize,
    zIndex: 7,
  },
  shotTrail: {
    position: 'absolute',
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 238, 92, 0.88)',
    shadowColor: colors.goldLight,
    shadowOpacity: 0.8,
    shadowRadius: 7,
    shadowOffset: {width: 0, height: 0},
    zIndex: 6,
  },
  volcano: {
    position: 'absolute',
    bottom: 0,
    alignSelf: 'center',
    width: 250,
    height: 182,
    zIndex: 2,
  },
  volcanoCompact: {
    width: 210,
    height: 150,
  },
  resultCard: {
    position: 'absolute',
    left: 28,
    right: 28,
    top: '30%',
    borderRadius: 10,
    borderWidth: 1.4,
    borderColor: colors.gold,
    backgroundColor: colors.wineSoft,
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 16,
    zIndex: 8,
  },
  resultMode: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 10,
  },
  resultLabel: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '900',
    marginBottom: 12,
  },
  resultScore: {
    color: colors.goldLight,
    fontSize: 20,
    fontWeight: '900',
    marginBottom: 12,
  },
  resultActions: {
    flexDirection: 'row',
    marginTop: 18,
  },
  resultBack: {
    width: 92,
  },
  resultShare: {
    flex: 1,
    marginLeft: 10,
    minHeight: 48,
  },
});
