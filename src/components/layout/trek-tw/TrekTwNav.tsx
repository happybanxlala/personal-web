'use client'

import { TAGS_TREK_TW_C1, TAGS_TREK_TW_C2, TAGS_TREK_TW_C3, TAGS_TREK_TW_C4 } from '@/lib/constants';
import { useTrekTwArticle } from '@/lib/hooks/TrekTwArticleHook'
import ArticleList from '@/types/ArticleList';
import clsx from 'clsx';
import Link from 'next/link';
import React, { useState } from 'react'
import TrekTwMapSvg from '../svg/trek-tw-map-svg';
import { classNameProps } from "@/types/props";

export default function TrekTwNav({ className: outerCss = "" }: classNameProps) {
  const { article: currArticle } = useTrekTwArticle();
  const articleChapters = [
    { articles: new ArticleList(TAGS_TREK_TW_C1), title: '初心躍動－北宜篇' },
    { articles: new ArticleList(TAGS_TREK_TW_C2), title: '獨處尋路－花東篇' },
    { articles: new ArticleList(TAGS_TREK_TW_C3), title: '甜苦共味－東屏篇' },
    { articles: new ArticleList(TAGS_TREK_TW_C4), title: '歸心似箭－南中篇' },
  ]

  // const [isDisplaySvg, setIsDisplaySvg] = useState(false)

  return (
    <nav className={outerCss}>
      <div className='bg-gray-100 border rounded-md'>

        {/* TODO: svg map */}
        {/* <button className="m-2 px-3 py-1 rounded-lg bg-gray-300"
        onClick={() => setIsDisplaySvg(!isDisplaySvg)}>
        看看小地圖
        </button>
        {isDisplaySvg &&
        <div className="fixed z-30 left-[17rem] w-[600px] bg-white border-gray-200 border-4">
        <TrekTwMapSvg />
        </div>
        } */}

        <ul className="pl-4 pt-4">
          {articleChapters.map(({ articles, title }) => (
            <li key={title} className="mb-8">
              <h5 className="mb-3 font-semibold text-slate-900">{title}</h5>
              <ul className="space-y-2 border-l border-slate-100">
                {articles.toArray().map(({ title, slug }) => {
                  const isTarget = slug === currArticle?.slug;
                  return (<li key={slug} data-active={isTarget}>
                    <Link className={
                      clsx("block pl-4 -ml-px border-l-2 border-transparent hover:border-slate-400 text-slate-700 hover:text-slate-900",
                        isTarget && "border-slate-400 text-slate-900 font-bold bg-gray-300"
                      )}
                      href={`/circle-trek/taiwan/daily/${slug}`} scroll={false}
                    >
                      {title}
                    </Link>
                  </li>
                  )
                })}

              </ul>

            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}