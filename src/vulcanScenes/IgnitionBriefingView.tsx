import React, {useState} from 'react';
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
import {LavaActionButton} from '../forgeControls/LavaActionButton';
import {colors} from '../magmaStyle/magmaTheme';
import {ignitionBriefingSlides} from '../vulcanCodex/ignitionBriefing';

type IgnitionBriefingViewProps = {
  onComplete: () => void;
};

export function IgnitionBriefingView({onComplete}: IgnitionBriefingViewProps) {
  const [index, setIndex] = useState(0);
  const {width, height} = useWindowDimensions();
  const compact = width < 360 || height < 750;
  const slide = ignitionBriefingSlides[index];
  const imageSize = Math.min(width - 28, compact ? 330 : 362);

  const handleNext = () => {
    if (index === ignitionBriefingSlides.length - 1) {
      onComplete();
      return;
    }

    setIndex(current => current + 1);
  };

  return (
    <EmberBackdrop>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scroll, compact && styles.scrollCompact]}>
        <View style={styles.card}>
          <Image
            source={slide.image}
            style={[
              styles.image,
              {
                width: imageSize,
                height: imageSize,
              },
              compact && styles.imageCompact,
            ]}
            resizeMode="cover"
          />
          <View style={styles.copyBox}>
            <Text style={[styles.title, compact && styles.titleCompact]} numberOfLines={2} adjustsFontSizeToFit>
              {slide.title}
            </Text>
            <Text style={[styles.body, compact && styles.bodyCompact]}>{slide.body}</Text>
            <LavaActionButton label={slide.button} onPress={handleNext} style={styles.button} />
          </View>
        </View>
        <View style={styles.dots}>
          {ignitionBriefingSlides.map((item, dotIndex) => (
            <Pressable key={item.title} onPress={() => setIndex(dotIndex)} style={styles.dotWrap}>
              <View style={[styles.dot, dotIndex === index && styles.dotActive]} />
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </EmberBackdrop>
  );
}

const styles = StyleSheet.create({
  scroll: {
    minHeight: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 18,
    paddingBottom: 34,
  },
  scrollCompact: {
    paddingTop: 8,
    paddingBottom: 18,
  },
  card: {
    width: '100%',
    alignItems: 'center',
  },
  image: {
    borderWidth: 1.5,
    borderColor: colors.goldLight,
    overflow: 'hidden',
    borderRadius: 22,
  },
  imageCompact: {
    borderRadius: 18,
  },
  copyBox: {
    width: '86%',
    minHeight: 242,
    borderTopWidth: 1.2,
    borderLeftWidth: 1.2,
    borderRightWidth: 1.2,
    borderBottomWidth: 1.2,
    borderColor: colors.gold,
    borderRadius: 18,
    backgroundColor: colors.wineSoft,
    alignItems: 'center',
    paddingHorizontal: 22,
    paddingTop: 18,
    paddingBottom: 18,
    marginTop: 14,
  },
  title: {
    color: colors.goldLight,
    fontSize: 20,
    fontWeight: '900',
    textAlign: 'center',
    textShadowColor: '#190000',
    textShadowOffset: {width: 1, height: 1},
    textShadowRadius: 2,
  },
  titleCompact: {
    fontSize: 17,
  },
  body: {
    marginTop: 24,
    color: colors.white,
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'center',
  },
  bodyCompact: {
    marginTop: 14,
    fontSize: 14,
    lineHeight: 19,
  },
  button: {
    marginTop: 18,
    width: 240,
    minHeight: 52,
  },
  dots: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 26,
  },
  dotWrap: {
    padding: 8,
  },
  dot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(246, 194, 26, 0.72)',
  },
  dotActive: {
    width: 34,
    backgroundColor: colors.goldLight,
  },
});
