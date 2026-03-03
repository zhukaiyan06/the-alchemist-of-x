'use client';

import clsx from 'clsx';
import type { ChatMessage } from '@/types/chat';
import type { SentimentScore } from '@/types/sentiment';
import { EMOTION_CONFIGS } from '@/types/sentiment';

interface MessageBubbleProps {
  message: ChatMessage;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user';
  const emotionConfig = message.sentimentScore !== undefined 
    ? EMOTION_CONFIGS[message.sentimentScore as SentimentScore] 
    : null;

  return (
    <div
      className={clsx(
        'flex flex-col gap-1',
        isUser ? 'items-end' : 'items-start'
      )}
    >
      {/* 消息气泡 */}
      <div
        className={clsx(
          'max-w-[85%] px-4 py-3 rounded-lg',
          'font-serif text-base leading-relaxed',
          'transition-all duration-200',
          isUser 
            ? 'bg-sulfur-400/10 border border-sulfur-400/20 text-parchment' 
            : 'bg-abyss-200 border border-white/10 text-parchment/90'
        )}
      >
        <p className="whitespace-pre-wrap">{message.content}</p>
      </div>

      {/* 情绪标签 - 仅助手消息显示 */}
      {!isUser && emotionConfig && (
        <div className="flex items-center gap-2 px-1">
          <div 
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: emotionConfig.color }}
          />
          <span 
            className="text-xs font-serif tracking-wide"
            style={{ color: emotionConfig.color }}
          >
            {emotionConfig.label}
          </span>
        </div>
      )}

      {/* 时间戳 */}
      <span className="text-[10px] text-parchment/30 px-1">
        {message.timestamp.toLocaleTimeString('en-US', { 
          hour: '2-digit', 
          minute: '2-digit' 
        })}
      </span>
    </div>
  );
}