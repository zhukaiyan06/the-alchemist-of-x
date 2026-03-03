// 推文类型
export interface Tweet {
  id: string;
  content: string;
  timestamp: Date;
  sentimentScore: number;
  isGenerating: boolean;
}

// 推文生成动画状态
export type TweetAnimationState = 'idle' | 'composing' | 'posting' | 'posted';

// 推文 Hook 返回类型
export interface UseTweetComposerReturn {
  currentTweet: Tweet | null;
  animationState: TweetAnimationState;
  generateTweet: (summary: string, sentimentScore: number) => void;
  resetTweet: () => void;
}

// X (Twitter) 风格的用户信息
export interface TwitterUser {
  name: string;
  handle: string;
  avatarUrl: string;
  verified: boolean;
}

// Elon Musk 人设的用户信息
export const ELON_MUSK_PERSONA: TwitterUser = {
  name: 'Elon Musk',
  handle: 'elonmusk',
  avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&auto=format',
  verified: true,
};