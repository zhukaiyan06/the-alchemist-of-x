'use client';

import { ReactNode } from 'react';
import clsx from 'clsx';
import { GoldenDivider } from '@/components/ui/GoldenDivider';

interface ThreeColumnLayoutProps {
  left: ReactNode;
  center: ReactNode;
  right: ReactNode;
  className?: string;
}

export function ThreeColumnLayout({ left, center, right, className }: ThreeColumnLayoutProps) {
  return (
    <div className={clsx('h-screen w-full flex overflow-hidden', className)}>
      {/* 左侧 - The Scroll of Discourse */}
      <div className="w-[30%] min-w-[320px] max-w-[400px] h-full p-4 flex flex-col">
        {left}
      </div>

      {/* 分隔线 */}
      <div className="h-full py-8">
        <GoldenDivider vertical ornate />
      </div>

      {/* 中间 - The Living Portrait */}
      <div className="flex-1 h-full py-4 px-2 flex flex-col">
        {center}
      </div>

      {/* 分隔线 */}
      <div className="h-full py-8">
        <GoldenDivider vertical ornate />
      </div>

      {/* 右侧 - The Digital Codex */}
      <div className="w-[30%] min-w-[320px] max-w-[400px] h-full p-4 flex flex-col">
        {right}
      </div>
    </div>
  );
}

// 响应式三列布局（移动端堆叠）
export function ResponsiveThreeColumnLayout({ 
  left, 
  center, 
  right, 
  className 
}: ThreeColumnLayoutProps) {
  return (
    <div className={clsx('min-h-screen w-full', className)}>
      {/* 桌面端：三列 */}
      <div className="hidden lg:flex h-screen">
        <div className="w-[28%] min-w-[280px] max-w-[360px] h-full p-golden-lg flex flex-col">
          {left}
        </div>
        <div className="h-full py-6">
          <GoldenDivider vertical ornate />
        </div>
        <div className="flex-1 h-full py-4 px-2 flex flex-col">
          {center}
        </div>
        <div className="h-full py-6">
          <GoldenDivider vertical ornate />
        </div>
        <div className="w-[28%] min-w-[280px] max-w-[360px] h-full p-golden-lg flex flex-col">
          {right}
        </div>
      </div>

      {/* 移动端：堆叠 */}
      <div className="lg:hidden flex flex-col gap-6 p-4">
        <div className="min-h-[400px]">
          {left}
        </div>
        <GoldenDivider ornate />
        <div className="min-h-[500px]">
          {center}
        </div>
        <GoldenDivider ornate />
        <div className="min-h-[300px]">
          {right}
        </div>
      </div>
    </div>
  );
}