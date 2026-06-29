import {Platform} from 'react-native';

export const colors = {
  wine: '#4b0009',
  wineDark: '#eee9eaff',
  wineSoft: 'rgba(75, 0, 9, 0.88)',
  gold: '#f6c21a',
  goldLight: '#fff46d',
  orange: '#ff8a00',
  cream: '#fff3d0',
  white: '#ffffff',
  muted: '#e7c9b5',
  blackGlass: 'rgba(12, 0, 3, 0.58)',
};

export const spacing = {
  androidInset: 30,
  iosNavInset: 20,
  navHeight: 68,
};

export const platformTopInset = Platform.OS === 'android' ? spacing.androidInset : 0;
export const platformBottomInset =
  Platform.OS === 'android' ? spacing.androidInset : spacing.iosNavInset;
