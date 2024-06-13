'use client';

import { TrekTwArticleProvider } from '@/lib/hooks/TrekTwArticleHook';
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
  const [activeTab, setActiveTab] = useState(trekTWTabs[0]);
  const router = useRouter();

  const handleTabClick = (selectedTab: string) => {
    setActiveTab(selectedTab);
    router.push(`/circle-trek/taiwan/${selectedTab.toLowerCase()}`);
  };

  const TabList = () => (
    <div className="flex justify-center">
      {trekTWTabs.map(title => (
        <button key={title}
          className={clsx(
            'mx-1 px-1 py-2 w-28 rounded-full',
            (title === activeTab) ? 'bg-blue-600 text-white' : 'text-blue-600 border-blue-600 border-2 hover:bg-blue-400 hover:text-white'
          )}
          onClick={() => title === activeTab || handleTabClick(title)}>
          {title}
        </button>
      ))}
    </div>
  )

  useEffect(() => { }, [activeTab]);

  return (
      <TrekTwArticleProvider>
        <div className="w-full ">
          <TabList />
          <hr className='my-5 w-1/6 mx-auto'/>
          {children}
        </div>
      </TrekTwArticleProvider>
  );
}
