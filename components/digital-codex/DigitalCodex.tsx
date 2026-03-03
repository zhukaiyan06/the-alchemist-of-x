'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XProfileHeader } from './XProfileHeader';
import { XProfileTabs } from './XProfileTabs';
import { XTweetCard } from './XTweetCard';
import type { SentimentScore } from '@/types/sentiment';
import type { Tweet } from '@/types/tweet';
import { generateId } from '@/lib/glm-client';

interface DigitalCodexProps {
  sentimentScore: SentimentScore;
  lastAssistantMessage?: string;
}

// 模拟历史推文数据
const SAMPLE_TWEETS: Tweet[] = [
  {
    id: 'sample-1',
    content: 'The future of humanity is multiplanetary. Mars awaits. 🚀',
    timestamp: new Date(Date.now() - 3600000 * 2),
    sentimentScore: 3,
    isGenerating: false,
  },
  {
    id: 'sample-2',
    content: 'AI will transform everything. The question is not if, but when.',
    timestamp: new Date(Date.now() - 3600000 * 5),
    sentimentScore: 1,
    isGenerating: false,
  },
  {
    id: 'sample-3',
    content: 'Tesla is accelerating the world\'s transition to sustainable energy. ⚡',
    timestamp: new Date(Date.now() - 3600000 * 12),
    sentimentScore: 3,
    isGenerating: false,
  },
];

export function DigitalCodex({ sentimentScore, lastAssistantMessage }: DigitalCodexProps) {
  const [tweets, setTweets] = useState<Tweet[]>(SAMPLE_TWEETS);
  const [newTweetId, setNewTweetId] = useState<string | null>(null);
  const [isComposing, setIsComposing] = useState(false);
  const [activeTab, setActiveTab] = useState<'Posts' | 'Replies' | 'Highlights' | 'Media'>('Posts');
  const prevMessageRef = useRef<string>('');

  // 当情绪变化且有新消息时，生成新推文
  useEffect(() => {
    const isMessageChanged = lastAssistantMessage !== prevMessageRef.current;
    
    if (lastAssistantMessage && (sentimentScore === 0 || sentimentScore === 3) && isMessageChanged) {
      setIsComposing(true);
      
      setTimeout(() => {
        const tweet: Tweet = {
          id: generateId(),
          content: lastAssistantMessage.slice(0, 280) + (lastAssistantMessage.length > 280 ? '...' : ''),
          timestamp: new Date(),
          sentimentScore,
          isGenerating: false,
        };
        
        setTweets(prev => [tweet, ...prev]);
        setNewTweetId(tweet.id);
        setIsComposing(false);
        prevMessageRef.current = lastAssistantMessage;
        
        setTimeout(() => setNewTweetId(null), 3000);
      }, 1500);
    }
  }, [sentimentScore, lastAssistantMessage]);

  return (
    <div className="h-full flex flex-col bg-black text-white overflow-hidden rounded-lg border border-gray-800">
      {/* 可滚动区域 */}
      <div className="flex-1 overflow-y-auto">
        {/* 个人资料头部 */}
        <XProfileHeader />
        
        {/* 标签栏 */}
        <XProfileTabs activeTab={activeTab} onTabChange={setActiveTab} />
        
        {/* 推文列表 */}
        <div className="relative">
          {/* 正在生成提示 */}
          <AnimatePresence>
            {isComposing && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="px-4 py-3 border-b border-gray-800 bg-blue-500/5"
              >
                <div className="flex items-center gap-2 text-blue-400 text-sm">
                  <div className="w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
                  <span>Composing new post...</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 推文流 */}
          {activeTab === 'Posts' && tweets.map((tweet) => (
            <XTweetCard 
              key={tweet.id} 
              tweet={tweet} 
              isNew={newTweetId === tweet.id}
            />
          ))}
          
          {activeTab !== 'Posts' && (
            <div className="p-8 text-center text-gray-500">
              <p>No {activeTab.toLowerCase()} yet</p>
            </div>
          )}
        </div>
      </div>

      {/* 底部状态指示器 */}
      <div className="flex-shrink-0 px-4 py-2 border-t border-gray-800 bg-black">
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-500">
            {sentimentScore === 0 || sentimentScore === 3 ? (
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-400">Auto-posting enabled</span>
              </span>
            ) : (
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-gray-600" />
                <span className="text-gray-500">Listening mode</span>
              </span>
            )}
          </span>
        </div>
      </div>
    </div>
  );
}