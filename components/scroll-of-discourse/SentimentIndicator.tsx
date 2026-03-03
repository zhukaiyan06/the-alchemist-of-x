'use client';

import clsx from 'clsx';
import type { SentimentScore } from '@/types/sentiment';
import { EMOTION_CONFIGS } from '@/types/sentiment';

interface SentimentIndicatorProps {
  score: SentimentScore;
  showLabel?: boolean;
}

export function SentimentIndicator({ score, showLabel = true }: SentimentIndicatorProps) {
  const config = EMOTION_CONFIGS[score];
  
  const emotionClasses: Record<SentimentScore, string> = {
    0: 'emotion-sorrow',
    1: 'emotion-calm',
    2: 'emotion-fury',
    3: 'emotion-euphoria',
  };

  return (
    <div className="flex items-center gap-2">
      <div 
        className={clsx(
          'emotion-indicator',
          emotionClasses[score]
        )}
      />
      {showLabel && (
        <span 
          className="text-xs font-serif tracking-wide"
          style={{ color: config.color }}
        >
          {config.label}
        </span>
      )}
    </div>
  );
}

// 大型情绪展示组件
export function SentimentDisplay({ score }: { score: SentimentScore }) {
  const config = EMOTION_CONFIGS[score];
  
  return (
    <div className="text-center py-4">
      <div 
        className="inline-flex items-center gap-3 px-4 py-2 rounded-full"
        style={{ 
          backgroundColor: config.bgColor,
          border: `1px solid ${config.color}40`
        }}
      >
        <div 
          className="w-3 h-3 rounded-full animate-pulse"
          style={{ backgroundColor: config.color }}
        />
        <span 
          className="font-serif text-sm tracking-wider"
          style={{ color: config.color }}
        >
          {config.label.toUpperCase()}
        </span>
      </div>
      <p className="mt-2 text-xs text-parchment/40 italic font-serif max-w-[200px]">
        {config.description}
      </p>
    </div>
  );
}