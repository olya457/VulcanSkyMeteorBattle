import React from 'react';
import {
  Image,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import {AppBackground} from '../components/AppBackground';
import {HeaderBar} from '../components/HeaderBar';
import {PrimaryButton} from '../components/PrimaryButton';
import {SecondaryButton} from '../components/SecondaryButton';
import {colors, platformBottomInset} from '../constants/theme';
import {stories} from '../data/stories';
import {GameState, GameStateUpdater} from '../storage/gameStorage';

type StoryDetailScreenProps = {
  storyId: string;
  state: GameState;
  updateState: GameStateUpdater;
  onBack: () => void;
};

export function StoryDetailScreen({
  storyId,
  state,
  updateState,
  onBack,
}: StoryDetailScreenProps) {
  const story = stories.find(item => item.id === storyId) ?? stories[0];
  const favorite = state.favoriteStories.includes(story.id);
  const {width, height} = useWindowDimensions();
  const compact = width < 360 || height < 730;

  const toggleFavorite = () => {
    updateState(current => ({
      ...current,
      favoriteStories: favorite
        ? current.favoriteStories.filter(item => item !== story.id)
        : [...current.favoriteStories, story.id],
    }));
  };

  const share = () => {
    Share.share({
      message: `${story.title}\n\n${story.text}`,
    });
  };

  return (
    <AppBackground>
      <HeaderBar title="Story" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          {
            paddingBottom: platformBottomInset + 18,
          },
        ]}>
        <Image
          source={story.image}
          style={[styles.image, compact && styles.imageCompact]}
          resizeMode="cover"
        />
        <View style={styles.panel}>
          <Text style={[styles.title, compact && styles.titleCompact]} numberOfLines={2} adjustsFontSizeToFit>
            {story.title}
          </Text>
          <Text style={[styles.body, compact && styles.bodyCompact]}>{story.text}</Text>
          <View style={styles.actions}>
            <SecondaryButton label="Back" icon="‹" onPress={onBack} style={styles.backButton} />
            <PrimaryButton label="Share" onPress={share} style={styles.shareButton} />
            <SecondaryButton
              label={favorite ? '♥' : '♡'}
              onPress={toggleFavorite}
              style={styles.heartButton}
            />
          </View>
        </View>
      </ScrollView>
    </AppBackground>
  );
}

const styles = StyleSheet.create({
  scroll: {
    alignItems: 'center',
  },
  image: {
    width: '96%',
    height: 176,
    borderRadius: 9,
    borderWidth: 1.4,
    borderColor: colors.gold,
  },
  imageCompact: {
    height: 136,
  },
  panel: {
    width: '96%',
    borderRadius: 8,
    borderWidth: 1.3,
    borderColor: colors.gold,
    backgroundColor: colors.wineSoft,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 16,
    marginTop: 8,
    alignItems: 'center',
  },
  title: {
    color: colors.goldLight,
    fontSize: 28,
    fontWeight: '900',
    textAlign: 'center',
    textShadowColor: '#160000',
    textShadowOffset: {width: 1, height: 1},
    textShadowRadius: 2,
  },
  titleCompact: {
    fontSize: 24,
  },
  body: {
    marginTop: 16,
    color: colors.white,
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
  },
  bodyCompact: {
    fontSize: 13,
    lineHeight: 18,
  },
  actions: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },
  backButton: {
    width: 104,
  },
  shareButton: {
    flex: 1,
    marginHorizontal: 8,
    minHeight: 52,
  },
  heartButton: {
    width: 62,
  },
});
