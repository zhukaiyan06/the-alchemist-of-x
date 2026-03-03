'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import clsx from 'clsx';
import type { Tweet } from '@/types/tweet';
import { ELON_MUSK_PERSONA } from '@/types/tweet';

interface TweetCardProps {
  tweet: Tweet;
  isNew?: boolean;
}

export function TweetCard({ tweet, isNew = false }: TweetCardProps) {
  return (
    <motion.div
      initial={isNew ? { scale: 0.95, opacity: 0 } : false}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={clsx(
        'tweet-card p-4',
        isNew && 'ring-1 ring-emotion-euphoria/30'
      )}
    >
      {/* 用户信息 */}
      <div className="flex items-start gap-3 mb-3">
        {/* 头像 */}
        <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-white/10">
          <Image
            src={ELON_MUSK_PERSONA.avatarUrl}
            alt={ELON_MUSK_PERSONA.name}
            fill
            className="object-cover"
          />
        </div>

        {/* 名称和句柄 */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="font-sans font-bold text-white text-sm truncate">
              {ELON_MUSK_PERSONA.name}
            </span>
            {ELON_MUSK_PERSONA.verified && (
              <VerifiedBadge />
            )}
          </div>
          <span className="text-white/50 text-xs font-sans">
            @{ELON_MUSK_PERSONA.handle}
          </span>
        </div>

        {/* 时间 */}
        <span className="text-white/30 text-xs font-sans">
          now
        </span>
      </div>

      {/* 推文内容 */}
      <p className="font-sans text-[15px] text-white/90 leading-normal whitespace-pre-wrap mb-3">
        {tweet.content}
      </p>

      {/* 交互按钮 */}
      <div className="flex items-center justify-between pt-3 border-t border-white/5">
        <InteractionButton 
          icon={<CommentIcon />} 
          count={Math.floor(Math.random() * 100)} 
        />
        <InteractionButton 
          icon={<RetweetIcon />} 
          count={Math.floor(Math.random() * 500)} 
        />
        <InteractionButton 
          icon={<LikeIcon />} 
          count={Math.floor(Math.random() * 2000)} 
          highlight
        />
        <InteractionButton 
          icon={<ShareIcon />} 
        />
      </div>
    </motion.div>
  );
}

// 认证徽章
function VerifiedBadge() {
  return (
    <svg viewBox="0 0 22 22" className="w-4 h-4 text-emotion-euphoria">
      <path
        fill="currentColor"
        d="M20.396 11c-.018-.646-.215-1.275-.57-1.816-.354-.54-.852-.972-1.438-1.246.223-.607.27-1.264.14-1.897-.131-.634-.437-1.218-.882-1.687-.47-.445-1.053-.75-1.687-.882-.633-.13-1.29-.083-1.897.14-.273-.587-.704-1.086-1.245-1.44S11.647 1.62 11 1.604c-.646.017-1.273.213-1.813.568s-.969.854-1.24 1.44c-.608-.223-1.267-.272-1.902-.14-.635.13-1.22.436-1.69.882-.445.47-.749 1.055-.878 1.688-.13.633-.08 1.29.144 1.896-.587.274-1.087.705-1.443 1.245-.356.54-.555 1.17-.574 1.817.02.647.218 1.276.574 1.817.356.54.856.972 1.443 1.245-.224.606-.274 1.263-.144 1.896.13.634.433 1.218.877 1.688.47.443 1.054.747 1.687.878.633.132 1.29.084 1.897-.136.274.586.705 1.084 1.246 1.439.54.354 1.17.551 1.816.569.647-.016 1.276-.213 1.817-.567s.972-.854 1.245-1.44c.604.239 1.266.296 1.903.164.636-.132 1.22-.447 1.68-.907.46-.46.776-1.044.908-1.681s.075-1.299-.165-1.903c.586-.274 1.084-.705 1.439-1.246.354-.54.551-1.17.569-1.816zM9.662 14.85l-3.429-3.428 1.293-1.302 2.072 2.072 4.4-4.794 1.347 1.246z"
      />
    </svg>
  );
}

// 交互按钮
function InteractionButton({ 
  icon, 
  count, 
  highlight = false 
}: { 
  icon: React.ReactNode; 
  count?: number; 
  highlight?: boolean;
}) {
  return (
    <button 
      className={clsx(
        'flex items-center gap-1.5 group transition-colors',
        highlight ? 'text-white/50 hover:text-rose-400' : 'text-white/40 hover:text-emotion-calm'
      )}
    >
      <span className="w-[18px] h-[18px] flex items-center justify-center">
        {icon}
      </span>
      {count !== undefined && (
        <span className="text-xs font-sans">
          {formatCount(count)}
        </span>
      )}
    </button>
  );
}

// 格式化数字
function formatCount(count: number): string {
  if (count >= 1000000) {
    return `${(count / 1000000).toFixed(1)}M`;
  }
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}K`;
  }
  return count.toString();
}

// 图标组件
function CommentIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 21a9 9 0 1 0-6.08-2.2l.65 2.2 2.2-.65A8.96 8.96 0 0 0 12 21z" />
    </svg>
  );
}

function RetweetIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4.5 12.5v-5a2 2 0 0 1 2-2h8M20 11.5v5a2 2 0 0 1-2 2h-8M17 3l3 3-3 3M7 21l-3-3 3-3" />
    </svg>
  );
}

function LikeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M16 5l-4-4-4 4M12 1v12" />
    </svg>
  );
}