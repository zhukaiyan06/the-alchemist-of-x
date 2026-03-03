'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import clsx from 'clsx';
import { GlassCard } from '@/components/ui/GlassCard';
import { GildedFrame } from './GildedFrame';
import { SentimentDisplay } from '@/components/scroll-of-discourse/SentimentIndicator';
import type { SentimentScore } from '@/types/sentiment';
import { EMOTION_CONFIGS } from '@/types/sentiment';
import { ANIMATION_CONFIG } from '@/lib/constants';

interface LivingPortraitProps {
  sentimentScore: SentimentScore;
}

export function LivingPortrait({ sentimentScore }: LivingPortraitProps) {
  const currentEmotion = EMOTION_CONFIGS[sentimentScore];

  return (
    <GlassCard className="h-full flex flex-col items-center justify-center p-8">
      {/* 标题 */}
      <div className="text-center mb-6">
        <h2 className="font-display text-xl text-sulfur-400 tracking-widest">
          THE LIVING PORTRAIT
        </h2>
        <p className="text-xs text-parchment/40 mt-1 italic font-serif">
          A window into the Alchemist's soul
        </p>
      </div>

      {/* 画像容器 */}
      <div className="relative flex-1 flex items-center justify-center w-full max-w-md">
        <GildedFrame sentimentScore={sentimentScore}>
          <EmotionTransition 
            portraitUrl={currentEmotion.portraitUrl}
            sentimentScore={sentimentScore}
          />
        </GildedFrame>
      </div>

      {/* 情绪展示 */}
      <div className="mt-6">
        <SentimentDisplay score={sentimentScore} />
      </div>
    </GlassCard>
  );
}

// 情绪过渡动画组件
function EmotionTransition({ 
  portraitUrl, 
  sentimentScore 
}: { 
  portraitUrl: string; 
  sentimentScore: SentimentScore;
}) {
  const currentEmotion = EMOTION_CONFIGS[sentimentScore];

  return (
    <div className="relative w-full h-full overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={sentimentScore}
          initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
          transition={ANIMATION_CONFIG.portraitTransition}
          className="absolute inset-0"
        >
          <Image
            src={portraitUrl}
            alt={`Portrait - ${currentEmotion.label}`}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 400px) 100vw, 400px"
          />
          
          {/* 情绪色彩叠加层 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.15 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="absolute inset-0"
            style={{ 
              backgroundColor: currentEmotion.color,
              mixBlendMode: 'overlay'
            }}
          />
          
          {/* 光晕效果 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 bg-gradient-to-t from-abyss via-transparent to-transparent"
          />
        </motion.div>
      </AnimatePresence>

      {/* 魔法粒子效果 */}
      <MagicalParticles color={currentEmotion.color} />
    </div>
  );
}

// 魔法粒子效果
function MagicalParticles({ color }: { color: string }) {
  const particles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    delay: Math.random() * 2,
    duration: 3 + Math.random() * 2,
    x: Math.random() * 100,
    size: 2 + Math.random() * 3,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: `${particle.x}%`,
            bottom: 0,
            width: particle.size,
            height: particle.size,
            backgroundColor: color,
          }}
          animate={{
            y: [-20, -300],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  );
}