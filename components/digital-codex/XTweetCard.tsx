'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import clsx from 'clsx';
import type { Tweet } from '@/types/tweet';

interface XTweetCardProps {
  tweet: Tweet;
  isNew?: boolean;
  showActions?: boolean;
}

// 使用 tweet.id 生成确定性的随机数（避免水合错误）
function getSeededRandom(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    const char = seed.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}

export function XTweetCard({ tweet, isNew = false, showActions = true }: XTweetCardProps) {
  // 使用 useMemo 确保客户端和服务端生成相同的值
  const stats = useMemo(() => {
    const seed = getSeededRandom(tweet.id);
    return {
      replies: (seed % 500) + 10,
      retweets: ((seed * 2) % 2000) + 50,
      likes: ((seed * 3) % 10000) + 100,
      views: ((seed * 4) % 500000) + 10000,
    };
  }, [tweet.id]);

  const formatNumber = (num: number): string => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <motion.div
      initial={isNew ? { opacity: 0, y: 10 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={clsx(
        'px-4 py-3 border-b border-gray-800 hover:bg-gray-900/30 transition-colors cursor-pointer',
        isNew && 'bg-blue-500/5'
      )}
    >
      {/* 用户头部 */}
      <div className="flex gap-3">
        {/* 头像 - 使用您上传的图片 */}
        <div className="flex-shrink-0">
          <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-700">
            <Image
              src="/portraits/musk-avatar.png"
              alt="Elon Musk"
              width={40}
              height={40}
              className="object-cover"
            />
          </div>
        </div>

        {/* 内容区 */}
        <div className="flex-1 min-w-0">
          {/* 用户名行 */}
          <div className="flex items-center gap-1 flex-wrap">
            <span className="font-bold text-white text-sm hover:underline">Elon Musk</span>
            {/* 认证徽章 */}
            <svg viewBox="0 0 22 22" className="w-4 h-4 text-yellow-400 flex-shrink-0">
              <path
                fill="currentColor"
                d="M20.396 11c-.018-.646-.215-1.275-.57-1.816-.354-.54-.852-.972-1.438-1.246.223-.607.27-1.264.14-1.897-.131-.634-.437-1.218-.882-1.687-.47-.445-1.053-.75-1.687-.882-.633-.13-1.29-.083-1.897.14-.273-.587-.704-1.086-1.245-1.44S11.647 1.62 11 1.604c-.646.017-1.273.213-1.813.568s-.969.854-1.24 1.44c-.608-.223-1.267-.272-1.902-.14-.635.13-1.22.436-1.69.882-.445.47-.749 1.055-.878 1.688-.13.633-.08 1.29.144 1.896-.587.274-1.087.705-1.443 1.245-.356.54-.555 1.17-.574 1.817.02.647.218 1.276.574 1.817.356.54.856.972 1.443 1.245-.224.606-.274 1.263-.144 1.896.13.634.433 1.218.877 1.688.47.443 1.054.747 1.687.878.633.132 1.29.084 1.897-.136.274.586.705 1.084 1.246 1.439.54.354 1.17.551 1.816.569.647-.016 1.276-.213 1.817-.567s.972-.854 1.245-1.44c.604.239 1.266.296 1.903.164.636-.132 1.22-.447 1.68-.907.46-.46.776-1.044.908-1.681s.075-1.299-.165-1.903c.586-.274 1.084-.705 1.439-1.246.354-.54.551-1.17.569-1.816zM9.662 14.85l-3.429-3.428 1.293-1.302 2.072 2.072 4.4-4.794 1.347 1.246z"
              />
            </svg>
            <span className="text-gray-500 text-sm">@elonmusk</span>
            <span className="text-gray-500 text-sm">·</span>
            <span className="text-gray-500 text-sm hover:underline">now</span>
          </div>

          {/* 推文内容 */}
          <p className="text-white text-[15px] mt-1 leading-normal whitespace-pre-wrap">
            {tweet.content}
          </p>

          {/* 互动栏 */}
          {showActions && (
            <div className="flex items-center justify-between mt-3 max-w-md">
              {/* 回复 */}
              <button className="flex items-center gap-1 text-gray-500 hover:text-blue-400 group transition-colors">
                <div className="p-2 rounded-full group-hover:bg-blue-400/10 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 21a9 9 0 1 0-6.08-2.2l.65 2.2 2.2-.65A8.96 8.96 0 0 0 12 21z" />
                  </svg>
                </div>
                <span className="text-xs">{formatNumber(stats.replies)}</span>
              </button>

              {/* 转发 */}
              <button className="flex items-center gap-1 text-gray-500 hover:text-green-400 group transition-colors">
                <div className="p-2 rounded-full group-hover:bg-green-400/10 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4.5 12.5v-5a2 2 0 0 1 2-2h8M20 11.5v5a2 2 0 0 1-2 2h-8M17 3l3 3-3 3M7 21l-3-3 3-3" />
                  </svg>
                </div>
                <span className="text-xs">{formatNumber(stats.retweets)}</span>
              </button>

              {/* 点赞 */}
              <button className="flex items-center gap-1 text-gray-500 hover:text-pink-400 group transition-colors">
                <div className="p-2 rounded-full group-hover:bg-pink-400/10 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </div>
                <span className="text-xs">{formatNumber(stats.likes)}</span>
              </button>

              {/* 浏览量 */}
              <button className="flex items-center gap-1 text-gray-500 hover:text-blue-400 group transition-colors">
                <div className="p-2 rounded-full group-hover:bg-blue-400/10 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <span className="text-xs">{formatNumber(stats.views)}</span>
              </button>

              {/* 分享 */}
              <button className="flex items-center gap-1 text-gray-500 hover:text-blue-400 group transition-colors">
                <div className="p-2 rounded-full group-hover:bg-blue-400/10 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M16 5l-4-4-4 4M12 1v12" />
                  </svg>
                </div>
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}