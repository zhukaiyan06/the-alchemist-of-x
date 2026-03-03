'use client';

import { useState, useCallback, useMemo } from 'react';
import type { SentimentScore, SentimentResult, UseSentimentReturn } from '@/types/sentiment';
import { EMOTION_CONFIGS } from '@/types/sentiment';
import { sentimentEngine } from '@/lib/sentiment-engine';

export function useSentiment(initialScore: SentimentScore = 1): UseSentimentReturn {
  const [sentimentScore, setSentimentScore] = useState<SentimentScore>(initialScore);

  const analyzeSentiment = useCallback((text: string): SentimentResult => {
    const result = sentimentEngine.analyze(text);
    setSentimentScore(result.score);
    return result;
  }, []);

  const currentEmotion = useMemo(() => {
    return EMOTION_CONFIGS[sentimentScore];
  }, [sentimentScore]);

  return {
    currentEmotion,
    sentimentScore,
    analyzeSentiment,
    setSentimentScore,
  };
}