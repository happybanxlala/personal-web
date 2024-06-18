'use client';

import TrekTwNav from '@/components/layout/trek-tw/trek-tw-nav';
import React from 'react'

export default function DailyLayout({ children }: Readonly<{ children: React.ReactNode; }>) {

  return (
    <div>
      <TrekTwNav className="hidden xl:block fixed h-[80%] overflow-y-auto"/>
      {children}
    </div>
  )
}
