'use client';

import { ReactNode } from 'react';
import clsx from 'clsx';

interface MagicalGlowProps {
  children: ReactNode;
  className?: string;
  color?: 'gold' | 'blue' | 'red' | 'green';
  intensity?: 'low' | 'medium' | 'high';
  pulse?: boolean;
}

const GLOW_COLORS = {
  gold: 'rgba(212, 175, 55, 0.3)',
  blue: 'rgba(92, 107, 192, 0.3)',
  red: 'rgba(211, 47, 47, 0.3)',
  green: 'rgba(76, 175, 80, 0.3)',
};

const GLOW_INTENSITIES = {
  low: { blur: '10px', spread: '0px' },
  medium: { blur: '20px', spread: '5px' },
  high: { blur: '40px', spread: '10px' },
};

export function MagicalGlow({
  children,
  className,
  color = 'gold',
  intensity = 'medium',
  pulse = false,
}: MagicalGlowProps) {
  const glowColor = GLOW_COLORS[color];
  const { blur, spread } = GLOW_INTENSITIES[intensity];

  return (
    <div className={clsx('relative', className)}>
      {/* 光晕层 */}
      <div
        className={clsx(
          'absolute inset-0 rounded-inherit pointer-events-none',
          pulse && 'animate-glow-pulse'
        )}
        style={{
          boxShadow: `0 0 ${blur} ${spread} ${glowColor}`,
        }}
      />
      
      {/* 内容 */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

// 边框光晕效果
export function BorderGlow({
  children,
  className,
  active = false,
}: {
  children: ReactNode;
  className?: string;
  active?: boolean;
}) {
  return (
    <div className={clsx('relative group', className)}>
      {/* 光晕边框 */}
      <div
        className={clsx(
          'absolute -inset-px rounded-ornate opacity-0 transition-opacity duration-500',
          'bg-gradient-to-r from-sulfur-400/0 via-sulfur-400/50 to-sulfur-400/0',
          active && 'opacity-100',
          'group-hover:opacity-60'
        )}
        style={{
          filter: 'blur(2px)',
        }}
      />
      
      {/* 内容 */}
      <div className="relative">{children}</div>
    </div>
  );
}

// 脉冲光点
export function PulseDot({
  color = 'gold',
  size = 'md',
  className,
}: {
  color?: 'gold' | 'blue' | 'red' | 'green';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const sizes = {
    sm: 'w-2 h-2',
    md: 'w-3 h-3',
    lg: 'w-4 h-4',
  };

  const colors = {
    gold: 'bg-sulfur-400',
    blue: 'bg-emotion-sorrow',
    red: 'bg-emotion-fury',
    green: 'bg-emotion-calm',
  };

  return (
    <div className={clsx('relative', className)}>
      {/* 核心点 */}
      <div
        className={clsx(
          'rounded-full',
          sizes[size],
          colors[color]
        )}
      />
      
      {/* 脉冲圈 */}
      <div
        className={clsx(
          'absolute inset-0 rounded-full animate-ping',
          colors[color],
          'opacity-75'
        )}
      />
    </div>
  );
}