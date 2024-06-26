'use client'

import DrawingView from '@/components/layout/portfolio/DrawingView';
import PaintingView from '@/components/layout/portfolio/PaintingView';
import PhotoCityBeatsView from '@/components/layout/portfolio/PhotoCityBeatsView';
import PhotoThemeView from '@/components/layout/portfolio/PhotoThemeView';
import PhotoWaysOfSeeingView from '@/components/layout/portfolio/PhotoWaysOfSeeingView';
import BreadCrumbs from '@/components/ui/bread-crumbs';
import clsx from 'clsx';
import React, { useState } from 'react'

// TODO: Icon
const Catelogy = ['Drawing', 'Painting', 'Theme', 'City Beats', 'Ways Of Seeings']

export default function PortfolioCertArtDesign() {
  const [activeTab, setActiveTab] = useState(Catelogy[0]);

  return (
    <main className='mx-auto md:w-[800px]'>
      <BreadCrumbs className='my-2' />
      <div className='mb-5 flex text-sm sm:text-base justify-center'>
        {Catelogy.map(tab => {
          return <button key={tab}
            onClick={() => tab === activeTab || setActiveTab(tab)}
            className={clsx(
              'mx-1 px-2 py-1 rounded-lg',
              (tab === activeTab) ? 'bg-gray-400 text-gray-900' : 'text-gray-800 hover:bg-gray-300'
            )}
          >
            {tab}
          </button>
        })}
      </div>

      {activeTab === 'Drawing' && <DrawingView />}
      {activeTab === 'Painting' && <PaintingView />}
      {activeTab === 'Theme' && <PhotoThemeView />}
      {activeTab === 'City Beats' && <PhotoCityBeatsView />}
      {activeTab === 'Ways Of Seeings' && <PhotoWaysOfSeeingView />}
    </main>
  )
}
