'use client';

import { FormEvent, useState, useRef, useEffect } from 'react';
import { Send, Loader2, Scroll } from 'lucide-react';
import clsx from 'clsx';
import { GlassCard } from '@/components/ui/GlassCard';
import { MessageBubble } from './MessageBubble';
import { SentimentIndicator } from './SentimentIndicator';
import { useGLMChat } from '@/hooks/useGLMChat';
import type { SentimentScore } from '@/types/sentiment';
import { PLACEHOLDERS } from '@/lib/constants';

interface ScrollOfDiscourseProps {
  onSentimentChange?: (score: SentimentScore, messageContent?: string) => void;
}

export function ScrollOfDiscourse({ onSentimentChange }: ScrollOfDiscourseProps) {
  const { messages, status, sendMessage, isLoading } = useGLMChat();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // 自动滚动到底部
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // 当最后一条消息有情绪分数时，通知父组件
  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    if (lastMessage?.role === 'assistant' && lastMessage.sentimentScore !== undefined) {
      onSentimentChange?.(lastMessage.sentimentScore, lastMessage.content);
    }
  }, [messages, onSentimentChange]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      sendMessage(input);
      setInput('');
    }
  };

  // 获取当前情绪状态
  const currentSentiment = messages
    .filter(m => m.role === 'assistant' && m.sentimentScore !== undefined)
    .pop()?.sentimentScore ?? 1;

  return (
    <GlassCard className="h-full flex flex-col">
      {/* 标题栏 */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-sulfur-400/15">
        <div className="flex items-center gap-3">
          <Scroll className="w-5 h-5 text-sulfur-400" />
          <h2 className="font-display text-lg text-sulfur-400 tracking-wide">
            The Scroll of Discourse
          </h2>
        </div>
        <SentimentIndicator score={currentSentiment as SentimentScore} />
      </div>

      {/* 消息区域 */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center px-6">
            <div className="w-16 h-16 rounded-full border-2 border-sulfur-400/30 flex items-center justify-center mb-4">
              <Scroll className="w-8 h-8 text-sulfur-400/50" />
            </div>
            <p className="text-parchment/50 font-serif italic">
              {PLACEHOLDERS.emptyConversation}
            </p>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
            {isLoading && (
              <div className="flex items-center gap-2 text-sulfur-400/70 text-sm">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="italic">The Alchemist is contemplating...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* 输入区域 */}
      <div className="p-4 border-t border-sulfur-400/15">
        <form onSubmit={handleSubmit} className="flex gap-3">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={PLACEHOLDERS.chatInput}
            disabled={isLoading}
            className={clsx(
              'flex-1 bg-abyss-100 border border-sulfur-400/20 rounded-lg',
              'px-4 py-3 text-parchment placeholder:text-parchment/30',
              'font-serif text-base',
              'focus:outline-none focus:border-sulfur-400/50 focus:ring-1 focus:ring-sulfur-400/30',
              'transition-all duration-200',
              'disabled:opacity-50 disabled:cursor-not-allowed'
            )}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className={clsx(
              'px-5 py-3 rounded-lg',
              'bg-sulfur-400/20 hover:bg-sulfur-400/30',
              'border border-sulfur-400/30',
              'text-sulfur-400 transition-all duration-200',
              'disabled:opacity-40 disabled:cursor-not-allowed',
              'flex items-center gap-2'
            )}
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </button>
        </form>
      </div>
    </GlassCard>
  );
}