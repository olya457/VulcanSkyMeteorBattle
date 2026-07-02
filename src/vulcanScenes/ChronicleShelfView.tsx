import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import {EmberBackdrop} from '../forgeControls/EmberBackdrop';
import {FlameTabRail} from '../forgeControls/FlameTabRail';
import {CitadelHeader} from '../forgeControls/CitadelHeader';
import {LavaActionButton} from '../forgeControls/LavaActionButton';
import {colors, platformBottomInset, spacing} from '../magmaStyle/magmaTheme';
import {emberChronicles} from '../vulcanCodex/emberChronicles';
import {VulcanTabKey} from '../skyRoutes/routeMarks';
import {EmberState, EmberStateUpdater} from '../emberVault/emberState';

type ChronicleShelfViewProps = {
  state: EmberState;
  updateState: EmberStateUpdater;
  onOpenTab: (tab: VulcanTabKey) => void;
  onOpenStory: (storyId: string) => void;
};

export function ChronicleShelfView({state, updateState, onOpenTab, onOpenStory}: ChronicleShelfViewProps) {
  const {width, height} = useWindowDimensions();
  const compact = width < 360 || height < 730;

  const toggleFavorite = (storyId: string) => {
    updateState(current => {
      const exists = current.favoriteStories.includes(storyId);

      return {
        ...current,
        favoriteStories: exists
          ? current.favoriteStories.filter(item => item !== storyId)
          : [...current.favoriteStories, storyId],
      };
    });
  };

  return (
    <EmberBackdrop>
      <CitadelHeader title="Story" onLogoPress={() => onOpenTab('about')} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          {
            paddingBottom: platformBottomInset + spacing.navHeight + 16,
          },
        ]}>
        {emberChronicles.map(story => {
          const favorite = state.favoriteStories.includes(story.id);

          return (
            <View key={story.id} style={[styles.card, compact && styles.cardCompact]}>
              <Image
                source={story.thumb}
                style={[styles.thumb, compact && styles.thumbCompact]}
                resizeMode="cover"
              />
              <View style={styles.copy}>
                <Text style={[styles.title, compact && styles.titleCompact]} numberOfLines={1} adjustsFontSizeToFit>
                  {story.title}
                </Text>
                <Text style={[styles.summary, compact && styles.summaryCompact]} numberOfLines={1}>
                  {story.summary}
                </Text>
                <LavaActionButton
                  label="More"
                  onPress={() => onOpenStory(story.id)}
                  style={[styles.more, compact && styles.moreCompact]}
                  textStyle={styles.moreText}
                />
              </View>
              <Pressable onPress={() => toggleFavorite(story.id)} style={styles.heartButton}>
                <Text style={[styles.heart, favorite && styles.heartActive]}>
                  {favorite ? '♥' : '♡'}
                </Text>
              </Pressable>
            </View>
          );
        })}
      </ScrollView>
      <FlameTabRail active="story" onChange={onOpenTab} />
    </EmberBackdrop>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingTop: 4,
  },
  card: {
    minHeight: 112,
    borderRadius: 8,
    borderWidth: 1.3,
    borderColor: colors.gold,
    backgroundColor: colors.wineSoft,
    flexDirection: 'row',
    padding: 7,
    marginBottom: 10,
    alignItems: 'center',
  },
  cardCompact: {
    minHeight: 96,
  },
  thumb: {
    width: 108,
    height: 96,
    borderRadius: 6,
  },
  thumbCompact: {
    width: 86,
    height: 78,
  },
  copy: {
    flex: 1,
    paddingLeft: 12,
    justifyContent: 'center',
  },
  title: {
    color: colors.goldLight,
    fontSize: 22,
    fontWeight: '900',
    textShadowColor: '#160000',
    textShadowOffset: {width: 1, height: 1},
    textShadowRadius: 2,
  },
  titleCompact: {
    fontSize: 18,
  },
  summary: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 6,
  },
  summaryCompact: {
    fontSize: 11,
    marginTop: 4,
  },
  more: {
    minHeight: 30,
    minWidth: 134,
    width: 134,
    borderRadius: 14,
    marginTop: 10,
  },
  moreCompact: {
    minHeight: 28,
    width: 112,
  },
  moreText: {
    fontSize: 12,
  },
  heartButton: {
    width: 36,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heart: {
    color: colors.goldLight,
    fontSize: 28,
  },
  heartActive: {
    color: '#fff279',
  },
});
