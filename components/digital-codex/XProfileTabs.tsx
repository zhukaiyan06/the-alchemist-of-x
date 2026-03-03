'use client';

import { useState } from 'react';
import clsx from 'clsx';

const TABS = ['Posts', 'Replies', 'Highlights', 'Media'] as const;
type TabType = typeof TABS[number];

interface XProfileTabsProps {
  activeTab?: TabType;
  onTabChange?: (tab: TabType) => void;
}

export function XProfileTabs({ activeTab = 'Posts', onTabChange }: XProfileTabsProps) {
  const [internalTab, setInternalTab] = useState<TabType>(activeTab);
  
  const currentTab = onTabChange ? activeTab : internalTab;
  const handleTabClick = (tab: TabType) => {
    if (onTabChange) {
      onTabChange(tab);
    } else {
      setInternalTab(tab);
    }
  };

  return (
    <div className="border-b border-gray-800 bg-black">
      <div className="flex">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => handleTabClick(tab)}
            className={clsx(
              'flex-1 py-4 text-sm font-medium transition-colors relative hover:bg-gray-900/50',
              currentTab === tab
                ? 'text-white'
                : 'text-gray-500'
            )}
          >
            {tab}
            {currentTab === tab && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-1 bg-blue-500 rounded-full" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}