// 情绪分数类型 (0-3)
export type SentimentScore = 0 | 1 | 2 | 3;

// 情绪枚举
export enum EmotionType {
  SORROW = 0,    // 悲伤/沉思
  CALM = 1,      // 平静
  FURY = 2,      // 愤怒/激进
  EUPHORIA = 3,  // 开心/亢奋
}

// 情绪配置
export interface EmotionConfig {
  score: SentimentScore;
  name: string;
  label: string;
  description: string;
  color: string;
  bgColor: string;
  portraitUrl: string;
}

// 情绪映射
export const EMOTION_CONFIGS: Record<SentimentScore, EmotionConfig> = {
  0: {
    score: 0,
    name: 'sorrow',
    label: '沉思',
    description: '深邃的思考，如同夜空中的星辰',
    color: '#5C6BC0',
    bgColor: 'rgba(92, 107, 192, 0.2)',
    portraitUrl: '/portraits/musk-sorrow.png',
  },
  1: {
    score: 1,
    name: 'calm',
    label: '平静',
    description: '心如止水，理性的思考者',
    color: '#78909C',
    bgColor: 'rgba(120, 144, 156, 0.2)',
    portraitUrl: '/portraits/musk-calm.png',
  },
  2: {
    score: 2,
    name: 'fury',
    label: '激进',
    description: '改变世界的怒火，创新的驱动力',
    color: '#D32F2F',
    bgColor: 'rgba(211, 47, 47, 0.2)',
    portraitUrl: '/portraits/musk-fury.png',
  },
  3: {
    score: 3,
    name: 'euphoria',
    label: '亢奋',
    description: '对未来的狂热，星际梦想的火焰',
    color: '#FFB300',
    bgColor: 'rgba(255, 179, 0, 0.2)',
    portraitUrl: '/portraits/musk-euphoria.png',
  },
};

// 情绪分析结果
export interface SentimentResult {
  score: SentimentScore;
  confidence: number;
  keywords: string[];
}

// 情绪 Hook 返回类型
export interface UseSentimentReturn {
  currentEmotion: EmotionConfig;
  sentimentScore: SentimentScore;
  analyzeSentiment: (text: string) => SentimentResult;
  setSentimentScore: (score: SentimentScore) => void;
}