import {ImageSourcePropType} from 'react-native';
import {assets} from '../assets';
import {GameModeKey} from '../navigation/types';

export type GameMode = {
  id: GameModeKey;
  title: string;
  description: string;
  image: ImageSourcePropType;
  meteorCount: number;
  reward: number;
};

export const gameModes: GameMode[] = [
  {
    id: 'easy',
    title: 'Easy mode',
    description: 'Low speed and frequency of meteorites. Play for fun.',
    image: assets.battleEasy,
    meteorCount: 7,
    reward: 8,
  },
  {
    id: 'normal',
    title: 'Normal mode',
    description: 'The frequency and speed rise. Be careful.',
    image: assets.battleNormal,
    meteorCount: 10,
    reward: 14,
  },
  {
    id: 'hard',
    title: 'Hard mode',
    description: 'For real reaction gurus. Do not hesitate.',
    image: assets.battleHard,
    meteorCount: 13,
    reward: 22,
  },
];

export const getMode = (mode: GameModeKey) =>
  gameModes.find(item => item.id === mode) ?? gameModes[0];
