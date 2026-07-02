import React from 'react';
import {Image, ScrollView, Share, StyleSheet, Text, useWindowDimensions, View} from 'react-native';
import {vulcanArt} from '../vulcanArt';
import {EmberBackdrop} from '../forgeControls/EmberBackdrop';
import {FlameTabRail} from '../forgeControls/FlameTabRail';
import {CitadelHeader} from '../forgeControls/CitadelHeader';
import {LavaActionButton} from '../forgeControls/LavaActionButton';
import {colors, platformBottomInset, spacing} from '../magmaStyle/magmaTheme';
import {VulcanTabKey} from '../skyRoutes/routeMarks';

type CitadelAboutViewProps = {
  onOpenTab: (tab: VulcanTabKey) => void;
};

export function CitadelAboutView({onOpenTab}: CitadelAboutViewProps) {
  const {width, height} = useWindowDimensions();
  const compact = width < 360 || height < 730;
  const logoHeight = Math.min(
    compact ? 190 : 260,
    Math.max(compact ? 150 : 210, height * (compact ? 0.23 : 0.29)),
  );

  const share = () => {
    Share.share({
      message:
        'Coyn Meteor Volcano Clash is an action arcade game where you control a powerful volcano and defend the world from falling meteors.',
    });
  };

  return (
    <EmberBackdrop>
      <CitadelHeader title="About" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          compact && styles.scrollCompact,
          {
            paddingBottom: platformBottomInset + spacing.navHeight + 32,
          },
        ]}>
        <View style={styles.card}>
          <Image
            source={vulcanArt.logo}
            style={[styles.logo, compact && styles.logoCompact, {height: logoHeight}]}
            resizeMode="cover"
          />
          <View style={[styles.body, compact && styles.bodyCompact]}>
            <Text style={[styles.text, compact && styles.textCompact]}>
              Coyn Meteor Volcano Clash is an action arcade game where you control
              a powerful volcano and defend the world from falling meteors. Shoot,
              upgrade your weapons, collect emblems, unlock volcano skins, and
              test your fate with a simple yes-or-no answer from the volcano
              itself.
            </Text>
            <LavaActionButton
              label="Share"
              onPress={share}
              style={[styles.share, compact && styles.shareCompact]}
            />
          </View>
        </View>
      </ScrollView>
      <FlameTabRail active="about" onChange={onOpenTab} />
    </EmberBackdrop>
  );
}

const styles = StyleSheet.create({
  scroll: {
    alignItems: 'center',
    paddingTop: 2,
  },
  scrollCompact: {
    paddingTop: 0,
  },
  card: {
    width: '86%',
    maxWidth: 380,
    borderRadius: 16,
    borderWidth: 1.4,
    borderColor: colors.goldLight,
    backgroundColor: colors.wineSoft,
    alignItems: 'center',
    overflow: 'hidden',
  },
  logo: {
    width: '100%',
    backgroundColor: colors.wineSoft,
  },
  logoCompact: {
    width: '100%',
  },
  body: {
    width: '100%',
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 18,
    alignItems: 'center',
    backgroundColor: 'rgba(54, 0, 7, 0.94)',
  },
  bodyCompact: {
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 14,
  },
  text: {
    color: colors.white,
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
  },
  textCompact: {
    fontSize: 13,
    lineHeight: 18,
  },
  share: {
    width: '74%',
    minWidth: 180,
    maxWidth: 248,
    minHeight: 50,
    marginTop: 14,
    borderRadius: 17,
  },
  shareCompact: {
    minHeight: 46,
    marginTop: 12,
  },
});
