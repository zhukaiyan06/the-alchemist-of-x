'use client';

import { useState, useCallback } from 'react';
import type { 
  ChatMessage, 
  ChatStatus, 
  UseGLMChatReturn,
  GLMMessage 
} from '@/types/chat';
import { extractSentimentScore, cleanEmotionTag, generateId } from '@/lib/glm-client';

export function useGLMChat(): UseGLMChatReturn {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [status, setStatus] = useState<ChatStatus>('idle');
  const [error, setError] = useState<string | null>(null);

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim()) return;

    setStatus('loading');
    setError(null);

    // 创建用户消息
    const userMessage: ChatMessage = {
      id: generateId(),
      role: 'user',
      content: content.trim(),
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);

    try {
      // 构建历史消息
      const history: GLMMessage[] = messages.map(msg => ({
        role: msg.role,
        content: msg.content,
      }));

      // 调用 API Route
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: content,
          history,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response from server');
      }

      const data = await response.json();
      const responseText = data.content || '';

      // 提取情绪分数和清理内容
      const sentimentScore = extractSentimentScore(responseText);
      const cleanContent = cleanEmotionTag(responseText);

      // 创建助手消息
      const assistantMessage: ChatMessage = {
        id: generateId(),
        role: 'assistant',
        content: cleanContent,
        timestamp: new Date(),
        sentimentScore: sentimentScore as 0 | 1 | 2 | 3,
      };

      setMessages(prev => [...prev, assistantMessage]);
      setStatus('success');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      setStatus('error');
      
      // 错误时添加一个默认回复
      const fallbackMessage: ChatMessage = {
        id: generateId(),
        role: 'assistant',
        content: "Hmm, the cosmic connection seems interrupted. Let me try to reconnect to the future... 🚀\n\n[EMOTION:1]",
        timestamp: new Date(),
        sentimentScore: 1,
      };
      setMessages(prev => [...prev, fallbackMessage]);
    }
  }, [messages]);

  const clearMessages = useCallback(() => {
    setMessages([]);
    setStatus('idle');
    setError(null);
  }, []);

  return {
    messages,
    status,
    error,
    sendMessage,
    clearMessages,
    isLoading: status === 'loading',
  };
}