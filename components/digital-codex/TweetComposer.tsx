'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

interface TweetComposerProps {
  content: string;
  onComplete: () => void;
}

export function TweetComposer({ content, onComplete }: TweetComposerProps) {
  const [displayedContent, setDisplayedContent] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  // 打字机效果
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < content.length) {
        setDisplayedContent(content.slice(0, index + 1));
        index++;
      } else {
        setIsTyping(false);
        clearInterval(timer);
        setTimeout(onComplete, 300);
      }
    }, 20);

    return () => clearInterval(timer);
  }, [content, onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="tweet-card p-4"
    >
      {/* 用户信息骨架 */}
      <div className="flex items-start gap-3 mb-3">
        <div className="w-10 h-10 rounded-full bg-white/5 animate-pulse" />
        <div className="flex-1">
          <div className="h-4 w-24 bg-white/5 rounded animate-pulse mb-1" />
          <div className="h-3 w-16 bg-white/5 rounded animate-pulse" />
        </div>
      </div>

      {/* 打字内容 */}
      <div className="font-sans text-[15px] text-white/90 leading-normal min-h-[60px]">
        <span>{displayedContent}</span>
        {isTyping && (
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.5, repeat: Infinity }}
            className="inline-block w-0.5 h-4 bg-emotion-euphoria ml-0.5"
          />
        )}
      </div>

      {/* 发布状态 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex items-center gap-2 mt-3 pt-3 border-t border-white/5"
      >
        <div className="w-2 h-2 rounded-full bg-emotion-euphoria animate-pulse" />
        <span className="text-xs text-white/40 font-sans">
          {isTyping ? 'Composing...' : 'Ready to post'}
        </span>
      </motion.div>
    </motion.div>
  );
}