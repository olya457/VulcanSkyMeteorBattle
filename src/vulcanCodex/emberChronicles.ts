import {ImageSourcePropType} from 'react-native';
import {vulcanArt} from '../vulcanArt';

export type Story = {
  id: string;
  title: string;
  summary: string;
  image: ImageSourcePropType;
  thumb: ImageSourcePropType;
  text: string;
};

export const emberChronicles: Story[] = [
  {
    id: 'falling-fire',
    title: 'Falling Fire',
    summary: 'The sky split apart without warning...',
    image: vulcanArt.storyFallingFire,
    thumb: vulcanArt.thumbFallingFire,
    text: 'The sky split without warning. At first, it was just small fiery dots that slowly moved downward, but in a few seconds they turned into a stream of destruction. The earth trembled, and at that moment the volcano woke up - not as a threat, but as the last defense.\n\nYou control a force capable of resisting chaos. Each shot is not just an action, but a precise decision on which everything depends. Meteors become faster, there are more of them, and they fall without pity.\n\nAt first you have time to think. Then you just react. And at some point you realize: this is no longer just a game against the sky. This is a test of your endurance.',
  },
  {
    id: 'last-shot',
    title: 'Last Shot',
    summary: 'The air is hot, the sky is burning...',
    image: vulcanArt.storyLastShot,
    thumb: vulcanArt.thumbLastShot,
    text: 'The air is hot, the sky is burning, and the meteors do not stop. You open the last ammo slot - and you see only one charge. One.\n\nEvery previous shot brought you here. Every mistake too. Now you have a choice: shoot now or wait for the perfect moment.\n\nMeteors are falling faster. One wrong move and it is all over.\n\nBut if you hit it right, it might give you another chance.\n\nThe volcano is silent. It will not tell you. This is the moment when the game turns into a decision.',
  },
  {
    id: 'golden-rise',
    title: 'Golden Rise',
    summary: 'Amid the fire, dust, and explosions...',
    image: vulcanArt.storyGoldenRise,
    thumb: vulcanArt.thumbGoldenRise,
    text: 'Amid the fire, dust, and explosions, you notice something else. Golden light. Emblems appear among the debris, as if the game itself is rewarding you for your endurance.\n\nAt first you do not pay attention. Then you start collecting. And suddenly you understand - these are not just bonuses.\n\nEach emblem is the future. New types of shots. New volcano shapes. A new style of play. You start building your strength right during the battle.\n\nAnd here is the moment when you are no longer just surviving. You become stronger than the chaos that is trying to destroy you.',
  },
  {
    id: 'calm-before',
    title: 'Calm Before',
    summary: 'The sky is clear. There is no sound...',
    image: vulcanArt.storyCalmBefore,
    thumb: vulcanArt.thumbCalmBefore,
    text: 'The sky is clear. There is no sound. The volcano breathes slowly, and everything seems under control.\n\nYou look up and see nothing. Not a meteor. Not a threat. But experience tells you: this is not the end.\n\nIt is a pause. Short, quiet, almost deceptive.\n\nYou check your ammunition. You assess the situation. You prepare. Because you know - when it all starts again, there will be no time for this.\n\nAnd the most dangerous thing in this game is not chaos. But the moment before it.',
  },
  {
    id: 'chaos-mode',
    title: 'Chaos Mode',
    summary: 'It all starts suddenly. Without transition...',
    image: vulcanArt.storyChaosMode,
    thumb: vulcanArt.thumbChaosMode,
    text: 'It all starts suddenly. Without transition. Without warning. Meteors fall from all sides, the speed increases, and space turns into a continuous stream of fire.\n\nYou no longer analyze. You do not plan. Your actions are pure reaction.\n\nYour fingers move faster than thoughts. The eyes do not have time to focus on everything at once. And that is when you realize - this is another level.\n\nThis is a mode where habits do not work. Only instinct works here.\n\nAnd if you hold out just a little longer - you have already become stronger than you were.',
  },
  {
    id: 'oracle-flame',
    title: 'Oracle Flame',
    summary: 'When the battle subsides, you are alone...',
    image: vulcanArt.storyOracleFlame,
    thumb: vulcanArt.thumbOracleFlame,
    text: 'When the battle subsides, you are left alone with the volcano. Its flame is no longer chaotic - it is calm, almost alive.\n\nYou ask a question. Simple. Important. Personal.\n\nAnd you wait.\n\nThe flame reacts. It rises or weakens. Explodes or goes out.\n\nThe answer comes without words.\n\nYes or no.\n\nAnd you suddenly realize that it is not about the answer.\n\nBut that you already knew it, you were just afraid to hear it.\n\nThe volcano only shows what is already inside you.',
  },
  {
    id: 'eternal-core',
    title: 'Eternal Core',
    summary: 'Deep inside the volcano is the core...',
    image: vulcanArt.storyEternalCore,
    thumb: vulcanArt.thumbEternalCore,
    text: 'Deep inside the volcano is the core. It is not visible, but you feel it with every second of the game.\n\nThis is a source of strength. Something that does not fade even when everything around is destroyed. Each wave of meteors is not a threat, but an opportunity to become stronger.\n\nYou begin to notice how you change. Your movements become more precise. Reactions are faster. Decisions are more confident.\n\nThis is no longer just defense. This is development.\n\nAnd while the core is burning, you are not just playing. You become the one who controls the chaos.',
  },
];
