'use client';

import { ReactNode } from 'react';
import clsx from 'clsx';
import type { SentimentScore } from '@/types/sentiment';
import { EMOTION_CONFIGS } from '@/types/sentiment';

interface GildedFrameProps {
  children: ReactNode;
  sentimentScore: SentimentScore;
  className?: string;
}

export function GildedFrame({ children, sentimentScore, className }: GildedFrameProps) {
  const emotionConfig = EMOTION_CONFIGS[sentimentScore];

  return (
    <div className={clsx('relative', className)}>
      {/* 外层装饰边框 */}
      <div 
        className="absolute -inset-4 pointer-events-none"
        style={{
          background: `linear-gradient(135deg, ${emotionConfig.color}20, transparent, ${emotionConfig.color}20)`,
          borderRadius: '20px',
        }}
      />

      {/* 主框架 */}
      <div 
        className="relative rounded-lg overflow-hidden shadow-frame-shadow"
        style={{
          border: `8px solid transparent`,
          borderImage: `linear-gradient(135deg, #9A7D26, #D4AF37, #F5E6B8, #D4AF37, #9A7D26) 1`,
        }}
      >
        {/* 内层装饰线 */}
        <div 
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            border: '2px solid rgba(212, 175, 55, 0.2)',
            margin: '4px',
          }}
        />

        {/* 角落装饰 */}
        <CornerDecoration position="top-left" />
        <CornerDecoration position="top-right" />
        <CornerDecoration position="bottom-left" />
        <CornerDecoration position="bottom-right" />

        {/* 内容 */}
        <div className="relative aspect-[3/4] w-64 md:w-72 lg:w-80">
          {children}
        </div>
      </div>

      {/* 光晕效果 */}
      <div 
        className="absolute inset-0 pointer-events-none animate-glow-pulse"
        style={{
          boxShadow: `0 0 30px ${emotionConfig.color}30`,
          borderRadius: '16px',
        }}
      />
    </div>
  );
}

// 角落装饰组件
function CornerDecoration({ position }: { position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' }) {
  const positionClasses = {
    'top-left': 'top-2 left-2',
    'top-right': 'top-2 right-2 rotate-90',
    'bottom-left': 'bottom-2 left-2 -rotate-90',
    'bottom-right': 'bottom-2 right-2 rotate-180',
  };

  return (
    <div className={`absolute z-20 ${positionClasses[position]} pointer-events-none`}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path 
          d="M2 2 L2 10 M2 2 L10 2" 
          stroke="rgba(212, 175, 55, 0.6)" 
          strokeWidth="2" 
          strokeLinecap="round"
        />
        <circle cx="2" cy="2" r="2" fill="rgba(212, 175, 55, 0.4)" />
      </svg>
    </div>
  );
}

// 简化版框架（用于其他地方）
export function SimpleFrame({ 
  children, 
  className 
}: { 
  children: ReactNode; 
  className?: string;
}) {
  return (
    <div 
      className={clsx(
        'relative rounded-lg overflow-hidden',
        'border-4 border-sulfur-400/30',
        className
      )}
    >
      {/* 内层光晕 */}
      <div className="absolute inset-0 bg-gradient-to-b from-sulfur-400/5 to-transparent pointer-events-none" />
      
      {/* 内容 */}
      {children}
    </div>
  );
}