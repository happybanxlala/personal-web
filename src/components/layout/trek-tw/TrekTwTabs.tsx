/* eslint-disable react-hooks/exhaustive-deps */
'use client'

import { useTrekTwArticle } from '@/lib/hooks/TrekTwArticleHook';
import clsx from 'clsx'
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react'

const trekTWTabs = [
  'Daily',
  'Album',
  'Pre-Trip',
  'Project',
  'Blogs'
]

export default function TrekTwTabs() {
  const [activeTab, setActiveTab] = useState(trekTWTabs[0]);
  const { article } = useTrekTwArticle();
  const router = useRouter();

  const handleTabClick = (selectedTab: string) => {
    setActiveTab(selectedTab);
  };

  useEffect(() => {
    if (activeTab === 'Daily')
      router.push(`/circle-trek/taiwan/daily/${article.slug}`);
    else
      router.push(`/circle-trek/taiwan/${activeTab.toLowerCase()}`);

  }, [activeTab]);

  return (
    <div className="flex justify-center">
      {trekTWTabs.map(title => (
        <button key={title}
          className={clsx(
            'mx-1 px-2 py-1 rounded-lg text-base',
            (title === activeTab) ? 'bg-gray-500 text-white' : 'text-gray-600 hover:bg-gray-300 hover:text-gray-700'
          )}
          onClick={() => title === activeTab || handleTabClick(title)}>
          {title}
        </button>
      ))}
    </div>
  )
}
