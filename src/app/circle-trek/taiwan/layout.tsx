'use client';

import TrekTwTabs from '@/components/layout/trek-tw/trek-tw-tabs';
import { TrekTwArticleProvider } from '@/lib/hooks/TrekTwArticleHook';

const trekTWTabs = [
  'Daily',
  'Album',
  'Pre-Trip',
  'Project',
  'Blogs'
]

export default function TrekTwLayout({ children }: Readonly<{ children: React.ReactNode; }>) {

  return (
      <TrekTwArticleProvider>
        <div className="w-full ">
          <TrekTwTabs />
          <hr className='my-5 w-1/6 mx-auto'/>
          {children}
        </div>
      </TrekTwArticleProvider>
  );
}
