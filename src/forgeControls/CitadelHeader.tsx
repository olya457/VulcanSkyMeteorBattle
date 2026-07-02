import React from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import {vulcanArt} from '../vulcanArt';
import {colors} from '../magmaStyle/magmaTheme';

type CitadelHeaderProps = {
  title: string;
  onLogoPress?: () => void;
};

export function CitadelHeader({title, onLogoPress}: CitadelHeaderProps) {
  const {width, height} = useWindowDimensions();
  const compact = width < 360 || height < 730;
  const logoSize = compact ? 52 : 62;

  return (
    <View style={[styles.row, compact && styles.rowCompact]}>
      <View style={[styles.titleBox, compact && styles.titleBoxCompact]}>
        <Text style={[styles.title, compact && styles.titleCompact]} numberOfLines={1} adjustsFontSizeToFit>
          {title}
        </Text>
      </View>
      <Pressable
        onPress={onLogoPress}
        style={({pressed}) => [
          styles.logoBox,
          {width: logoSize, height: logoSize, borderRadius: compact ? 14 : 17},
          pressed && styles.logoPressed,
        ]}>
        <Image source={vulcanArt.logo} style={styles.logo} resizeMode="contain" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
    marginBottom: 12,
  },
  rowCompact: {
    marginTop: 8,
    marginBottom: 8,
  },
  titleBox: {
    flex: 1,
    height: 64,
    borderRadius: 16,
    borderWidth: 1.4,
    borderColor: colors.gold,
    backgroundColor: colors.wineSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    paddingHorizontal: 16,
  },
  titleBoxCompact: {
    height: 50,
    borderRadius: 13,
  },
  title: {
    color: colors.white,
    fontSize: 24,
    fontWeight: '900',
  },
  titleCompact: {
    fontSize: 20,
  },
  logoBox: {
    borderWidth: 1.4,
    borderColor: colors.gold,
    backgroundColor: colors.wineSoft,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  logoPressed: {
    opacity: 0.85,
  },
  logo: {
    width: '96%',
    height: '96%',
  },
});
