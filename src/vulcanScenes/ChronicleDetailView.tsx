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
import {EmberBackdrop} from '../forgeControls/EmberBackdrop';
import {CitadelHeader} from '../forgeControls/CitadelHeader';
import {LavaActionButton} from '../forgeControls/LavaActionButton';
import {ObsidianGhostButton} from '../forgeControls/ObsidianGhostButton';
import {colors, platformBottomInset} from '../magmaStyle/magmaTheme';
import {emberChronicles} from '../vulcanCodex/emberChronicles';
import {EmberState, EmberStateUpdater} from '../emberVault/emberState';

type ChronicleDetailViewProps = {
  storyId: string;
  state: EmberState;
  updateState: EmberStateUpdater;
  onBack: () => void;
};

export function ChronicleDetailView({
  storyId,
  state,
  updateState,
  onBack,
}: ChronicleDetailViewProps) {
  const story = emberChronicles.find(item => item.id === storyId) ?? emberChronicles[0];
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
    <EmberBackdrop>
      <CitadelHeader title="Story" />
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
            <ObsidianGhostButton label="Back" icon="‹" onPress={onBack} style={styles.backButton} />
            <LavaActionButton label="Share" onPress={share} style={styles.shareButton} />
            <ObsidianGhostButton
              label={favorite ? '♥' : '♡'}
              onPress={toggleFavorite}
              style={styles.heartButton}
            />
          </View>
        </View>
      </ScrollView>
    </EmberBackdrop>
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
