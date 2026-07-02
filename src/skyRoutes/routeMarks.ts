export type VulcanTabKey = 'game' | 'market' | 'oracle' | 'story' | 'about';

export type BattleOrderKey = 'easy' | 'normal' | 'hard';

export type VulcanRoute =
  | {name: 'splash'}
  | {name: 'onboarding'}
  | {name: 'main'; tab: VulcanTabKey}
  | {name: 'battle'; mode: BattleOrderKey}
  | {name: 'storyDetail'; storyId: string};
