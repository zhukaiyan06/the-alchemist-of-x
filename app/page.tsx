'use client';

import { useState } from 'react';
import { ThreeColumnLayout } from '@/components/layout';
import { ScrollOfDiscourse } from '@/components/scroll-of-discourse/ScrollOfDiscourse';
import { LivingPortrait } from '@/components/living-portrait';
import { DigitalCodex } from '@/components/digital-codex';
import type { SentimentScore } from '@/types/sentiment';

export default function Home() {
  const [sentimentScore, setSentimentScore] = useState<SentimentScore>(1);
  const [lastAssistantMessage, setLastAssistantMessage] = useState<string>('');

  // 处理情绪变化和消息内容
  const handleSentimentChange = (score: SentimentScore, messageContent?: string) => {
    setSentimentScore(score);
    if (messageContent) {
      setLastAssistantMessage(messageContent);
    }
  };

  return (
    <main className="min-h-screen">
      <ThreeColumnLayout
        left={
          <ScrollOfDiscourse onSentimentChange={handleSentimentChange} />
        }
        center={
          <LivingPortrait sentimentScore={sentimentScore} />
        }
        right={
          <DigitalCodex 
            sentimentScore={sentimentScore} 
            lastAssistantMessage={lastAssistantMessage}
          />
        }
      />
    </main>
  );
}