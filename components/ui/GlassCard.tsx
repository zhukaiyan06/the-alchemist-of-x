'use client';

import { ReactNode } from 'react';
import clsx from 'clsx';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  onClick?: () => void;
}

export function GlassCard({ 
  children, 
  className, 
  hover = false,
  glow = false,
  onClick 
}: GlassCardProps) {
  return (
    <div
      className={clsx(
        // 基础玻璃态样式
        'bg-white/[0.03] backdrop-blur-xl border border-sulfur-400/15',
        'rounded-ornate transition-all duration-300',
        // 悬停效果
        hover && 'hover:border-sulfur-400/30 hover:bg-white/[0.05] cursor-pointer',
        // 光晕效果
        glow && 'animate-glow-pulse',
        // 点击效果
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
}

// 小型玻璃态组件
export function GlassCardCompact({ 
  children, 
  className,
  onClick 
}: Omit<GlassCardProps, 'hover' | 'glow'>) {
  return (
    <div
      className={clsx(
        'bg-white/[0.02] backdrop-blur-lg border border-white/10',
        'rounded-lg px-4 py-3 transition-colors duration-200',
        'hover:bg-white/[0.04] hover:border-white/15',
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
}