'use client';

import { getArticlesFirst } from '@/lib/articleApi';
import { TAGS_TREK_TW } from '@/lib/constants';
import { TrekTaiwanBlogContext } from '@/lib/context';
import clsx from 'clsx';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

const trekTWTabs = [
  'Daily',
  'Album',
  'Pre-Trip',
  'Project',
  'Blogs'
]

export default function TrekTwLayout({ children }: Readonly<{ children: React.ReactNode; }>) {
  const [blog, setBlog] = useState(getArticlesFirst(TAGS_TREK_TW));
  const [activeTab, setActiveTab] = useState(trekTWTabs[0]);
  const router = useRouter();

  const handleTabClick = (selectedTab: string) => {
    setActiveTab(selectedTab);
    router.push(`/circle-trek/taiwan/${selectedTab.toLowerCase()}`);
  };

  const TabList = () => (
    <div className="flex">
      {trekTWTabs.map(title => (
        <button key={title}
          className={clsx(
            'mx-1 px-1 py-2 w-28 justify-center rounded-full',
            (title === activeTab) ? 'bg-blue-600 text-white' : 'text-blue-600 border-blue-600 border-2'
          )}
          onClick={() => title === activeTab || handleTabClick(title)}>
          {title}
        </button>
      ))}
    </div>
  )

  useEffect(() => { }, [activeTab]);

  return (
      <TrekTaiwanBlogContext.Provider value={{ blog, setBlog }}>
        <div>
          <TabList />
          {children}
        </div>
      </TrekTaiwanBlogContext.Provider>
  );
}
