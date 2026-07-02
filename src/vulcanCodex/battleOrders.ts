import {ImageSourcePropType} from 'react-native';
import {vulcanArt} from '../vulcanArt';
import {BattleOrderKey} from '../skyRoutes/routeMarks';

export type GameMode = {
  id: BattleOrderKey;
  title: string;
  description: string;
  image: ImageSourcePropType;
  meteorCount: number;
  reward: number;
};

export const battleOrders: GameMode[] = [
  {
    id: 'easy',
    title: 'Easy mode',
    description: 'Low speed and frequency of meteorites. Play for fun.',
    image: vulcanArt.battleEasy,
    meteorCount: 7,
    reward: 8,
  },
  {
    id: 'normal',
    title: 'Normal mode',
    description: 'The frequency and speed rise. Be careful.',
    image: vulcanArt.battleNormal,
    meteorCount: 10,
    reward: 14,
  },
  {
    id: 'hard',
    title: 'Hard mode',
    description: 'For real reaction gurus. Do not hesitate.',
    image: vulcanArt.battleHard,
    meteorCount: 13,
    reward: 22,
  },
];

export const getBattleOrder = (mode: BattleOrderKey) =>
  battleOrders.find(item => item.id === mode) ?? battleOrders[0];
