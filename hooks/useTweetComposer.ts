'use client';

import { useState, useCallback } from 'react';
import type { Tweet, TweetAnimationState, UseTweetComposerReturn } from '@/types/tweet';
import { ELON_MUSK_PERSONA } from '@/types/tweet';
import { sentimentEngine } from '@/lib/sentiment-engine';
import { generateId } from '@/lib/glm-client';

export function useTweetComposer(): UseTweetComposerReturn {
  const [currentTweet, setCurrentTweet] = useState<Tweet | null>(null);
  const [animationState, setAnimationState] = useState<TweetAnimationState>('idle');

  const generateTweet = useCallback((summary: string, sentimentScore: number) => {
    // 检查是否应该发推 (只有 0 或 3 触发)
    if (!sentimentEngine.shouldTriggerTweet(sentimentScore as 0 | 1 | 2 | 3)) {
      return;
    }

    // 提取推文内容
    const tweetContent = sentimentEngine.extractTweetContent(summary);

    if (!tweetContent.trim()) {
      return;
    }

    // 开始动画序列
    setAnimationState('composing');

    // 创建推文
    const newTweet: Tweet = {
      id: generateId(),
      content: tweetContent,
      timestamp: new Date(),
      sentimentScore,
      isGenerating: true,
    };

    setCurrentTweet(newTweet);

    // 模拟发推动画
    setTimeout(() => {
      setAnimationState('posting');
      
      setTimeout(() => {
        setAnimationState('posted');
        setCurrentTweet(prev => prev ? { ...prev, isGenerating: false } : null);
      }, 800);
    }, 1200);
  }, []);

  const resetTweet = useCallback(() => {
    setAnimationState('idle');
    setCurrentTweet(null);
  }, []);

  return {
    currentTweet,
    animationState,
    generateTweet,
    resetTweet,
  };
}

// 导出用户信息供组件使用
export { ELON_MUSK_PERSONA };