import {ImageSourcePropType} from 'react-native';
import {vulcanArt} from '../vulcanArt';

export type OnboardingSlide = {
  title: string;
  body: string;
  button: string;
  image: ImageSourcePropType;
};

export const ignitionBriefingSlides: OnboardingSlide[] = [
  {
    title: 'Control the Vulcan Power',
    body: 'I am your volcano.\nTap the screen to shoot and destroy falling meteors.\nReact fast - each second matters.',
    button: 'Next',
    image: vulcanArt.onboardingControl,
  },
  {
    title: 'Use Ammo Wisely',
    body: 'Different shots - different power.\nSome destroy in one hit, others need more.\nManage your ammo or face the end.',
    button: 'Okay',
    image: vulcanArt.onboardingAmmo,
  },
  {
    title: 'Grow Your Fire',
    body: 'Collect magma, unlock skins, upgrade your arsenal.\nAsk me your questions - I will answer Yes or No.\nSurvive the chaos and become unstoppable.',
    button: 'Start',
    image: vulcanArt.onboardingGrow,
  },
];
