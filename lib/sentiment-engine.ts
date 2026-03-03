import type { SentimentScore, SentimentResult } from '@/types/sentiment';
import { EMOTION_CONFIGS } from '@/types/sentiment';

// 情绪关键词映射
const EMOTION_KEYWORDS: Record<SentimentScore, string[]> = {
  0: [
    '沉思', '忧郁', '悲伤', '孤独', '迷茫', '无奈', '遗憾', '痛苦',
    '担心', '忧虑', '困惑', '反思', '回忆', '怀念', '失落', '沉重',
    'think', 'contemplate', 'melancholy', 'sad', 'lonely', 'worried', 'reflect'
  ],
  1: [
    '平静', '冷静', '理性', '客观', '稳定', '平和', '从容', '淡定',
    '分析', '考虑', '认为', '建议', '正常', '普通', '常规', '标准',
    'calm', 'peaceful', 'rational', 'objective', 'stable', 'consider', 'normal'
  ],
  2: [
    '愤怒', '愤怒', '激进', '革命', '改变', '颠覆', '战斗', '冲击',
    '不可接受', '必须', '立即', '摧毁', '重建', '愤怒', '不满', '抗议',
    'angry', 'furious', 'radical', 'revolution', 'change', 'destroy', 'must', 'now'
  ],
  3: [
    '兴奋', '激动', '狂热', '热情', '期待', '梦想', '未来', '希望',
    '惊人', '不可思议', '震撼', '奇迹', '突破', '创新', '伟大', '历史',
    'excited', 'thrilled', 'passionate', 'amazing', 'incredible', 'dream', 'future', 'hope'
  ],
};

/**
 * 情绪引擎
 * 分析文本情绪并返回分数
 */
export class SentimentEngine {
  /**
   * 分析文本情绪
   */
  analyze(text: string): SentimentResult {
    const lowerText = text.toLowerCase();
    const scores: Record<SentimentScore, number> = { 0: 0, 1: 0, 2: 0, 3: 0 };
    const foundKeywords: Record<SentimentScore, string[]> = { 
      0: [], 1: [], 2: [], 3: [] 
    };

    // 计算每个情绪分数
    for (const [score, keywords] of Object.entries(EMOTION_KEYWORDS)) {
      const emotionScore = parseInt(score) as SentimentScore;
      for (const keyword of keywords) {
        const regex = new RegExp(keyword.toLowerCase(), 'gi');
        const matches = lowerText.match(regex);
        if (matches) {
          scores[emotionScore] += matches.length;
          foundKeywords[emotionScore].push(keyword);
        }
      }
    }

    // 找出最高分数的情绪
    let maxScore: SentimentScore = 1; // 默认平静
    let maxCount = scores[1];

    for (const [score, count] of Object.entries(scores)) {
      if (count > maxCount) {
        maxCount = count;
        maxScore = parseInt(score) as SentimentScore;
      }
    }

    // 计算置信度
    const totalMatches = Object.values(scores).reduce((a, b) => a + b, 0);
    const confidence = totalMatches > 0 ? maxCount / totalMatches : 0.5;

    return {
      score: maxScore,
      confidence: Math.min(confidence + 0.2, 1), // 基础置信度
      keywords: Array.from(new Set(foundKeywords[maxScore])),
    };
  }

  /**
   * 获取情绪配置
   */
  getEmotionConfig(score: SentimentScore) {
    return EMOTION_CONFIGS[score];
  }

  /**
   * 判断是否应该发推
   * 只有情绪为 0 (悲伤) 或 3 (亢奋) 时触发
   */
  shouldTriggerTweet(score: SentimentScore): boolean {
    return score === 0 || score === 3;
  }

  /**
   * 提取推文摘要
   * 从回复中提取适合发推的内容
   */
  extractTweetContent(text: string, maxLength: number = 280): string {
    // 移除情绪标记
    let content = text.replace(/\[EMOTION:\s*[0-3]\]\s*/g, '').trim();
    
    // 如果内容过长，截取关键句子
    if (content.length > maxLength) {
      // 尝试找到第一个完整句子
      const sentences = content.match(/[^.!?。!?]+[.!?。!?]+/g);
      if (sentences && sentences.length > 0) {
        content = sentences.slice(0, 2).join(' ');
      }
      
      // 如果仍然过长，截断并添加省略号
      if (content.length > maxLength) {
        content = content.substring(0, maxLength - 3) + '...';
      }
    }

    return content;
  }
}

// 默认实例
export const sentimentEngine = new SentimentEngine();