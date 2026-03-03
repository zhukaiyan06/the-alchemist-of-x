'use client';

import clsx from 'clsx';

interface GoldenDividerProps {
  className?: string;
  vertical?: boolean;
  ornate?: boolean;
}

export function GoldenDivider({ 
  className, 
  vertical = false,
  ornate = false 
}: GoldenDividerProps) {
  if (vertical) {
    return (
      <div className={clsx('relative h-full w-px', className)}>
        {/* 主线条 */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-sulfur-400/40 to-transparent" />
        
        {/* 装饰点 */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-sulfur-400/60" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-sulfur-400/60" />
        
        {ornate && (
          <>
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full border border-sulfur-400/40" />
            <div className="absolute top-3/4 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full border border-sulfur-400/40" />
          </>
        )}
      </div>
    );
  }

  return (
    <div className={clsx('relative w-full h-px', className)}>
      {/* 主线条 */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-sulfur-400/40 to-transparent" />
      
      {/* 装饰点 */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-sulfur-400/60" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-sulfur-400/60" />
      
      {ornate && (
        <>
          <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border border-sulfur-400/40" />
          <div className="absolute left-3/4 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border border-sulfur-400/40" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full border border-sulfur-400/50 bg-abyss" />
        </>
      )}
    </div>
  );
}

// 带文字的分隔线
export function GoldenDividerWithText({ 
  text, 
  className 
}: { 
  text: string; 
  className?: string;
}) {
  return (
    <div className={clsx('relative flex items-center gap-4', className)}>
      <div className="flex-1 h-px bg-gradient-to-r from-transparent to-sulfur-400/30" />
      <span className="text-xs font-serif text-sulfur-400/60 tracking-widest uppercase">
        {text}
      </span>
      <div className="flex-1 h-px bg-gradient-to-l from-transparent to-sulfur-400/30" />
    </div>
  );
}