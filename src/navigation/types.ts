export type TabKey = 'game' | 'market' | 'oracle' | 'story' | 'about';

export type GameModeKey = 'easy' | 'normal' | 'hard';

export type AppRoute =
  | {name: 'splash'}
  | {name: 'onboarding'}
  | {name: 'main'; tab: TabKey}
  | {name: 'battle'; mode: GameModeKey}
  | {name: 'storyDetail'; storyId: string};
