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
import {AppBackground} from '../components/AppBackground';
import {FloatingNav} from '../components/FloatingNav';
import {HeaderBar} from '../components/HeaderBar';
import {PrimaryButton} from '../components/PrimaryButton';
import {colors, platformBottomInset, spacing} from '../constants/theme';
import {stories} from '../data/stories';
import {TabKey} from '../navigation/types';
import {GameState, GameStateUpdater} from '../storage/gameStorage';

type StoryScreenProps = {
  state: GameState;
  updateState: GameStateUpdater;
  onOpenTab: (tab: TabKey) => void;
  onOpenStory: (storyId: string) => void;
};

export function StoryScreen({state, updateState, onOpenTab, onOpenStory}: StoryScreenProps) {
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
    <AppBackground>
      <HeaderBar title="Story" onLogoPress={() => onOpenTab('about')} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          {
            paddingBottom: platformBottomInset + spacing.navHeight + 16,
          },
        ]}>
        {stories.map(story => {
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
                <PrimaryButton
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
      <FloatingNav active="story" onChange={onOpenTab} />
    </AppBackground>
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
