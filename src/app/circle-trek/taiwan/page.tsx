'use client';

import Image from "next/image";
import { useContext, useEffect, useMemo } from 'react'
import { ASSETS_PHOTO_NOT_FOUND, TAGS_TREK_TW } from '@/lib/constants';
import ArticleList from "@/types/ArticleList";
import ArticleHelper from "@/lib/ArticleHelper";
import { useTrekTwArticle } from "@/lib/hooks/TrekTwArticleHook";

export default function TrekTwDaily() {
  const { article, index, setIndex, articles} = useTrekTwArticle();
  const { title, attributes, coverImg, content } = article;

  const handlePageChange = (action: string) => {
    const newPage = {
      next: index + 1,
      prev: index - 1,
      first: 0,
      last: articles.count - 1,
    }[action]; //dict

    if (newPage != undefined && articles.get(newPage))
      setIndex(newPage);
    else if (articles.get(+action + 1))
      setIndex(+action + 1);
  };

  useEffect(() => { }, [article]);

  return (
    <main>

      <div className="flex gap-2 my-1">
        <p>Demo: </p>
        <button className="px-2 w-15 border-2 rounded-md" onClick={() => handlePageChange('first')}>First</button>
        <button className="px-2 w-15 border-2 rounded-md" onClick={() => handlePageChange('prev')}>Prev</button>
        <input className="px-2 w-15 border-2 rounded-md" type="number" value={index + 1} onChange={(e) => handlePageChange(e.target.value)} />
        <button className="px-2 w-15 border-2 rounded-md" onClick={() => handlePageChange('next')}>Next</button>
        <button className="px-2 w-15 border-2 rounded-md" onClick={() => handlePageChange('last')}>Last</button>
      </div>

      <div className="flex">
        <div className="w-2/3">
          {/* TODO: Parallel Router for Image */}
          <div className="p-5">
            <Image
              src={coverImg || ASSETS_PHOTO_NOT_FOUND}
              alt={`Cover Image for ${title}`}
              className="shadow-sm w-full rounded-lg"
              width={400}
              height={100}
            />
          </div>

          <div className="prose">
            <h1>{title}</h1>
            {<p>Departure Date: {ArticleHelper.getAttrValue(article, '出發日期')}</p>}
            <ul className="grid grid-cols-4">
              {attributes.filter(attribute => attribute.key !== '出發日期').map(attribute => (
                <li key={attribute.key}>
                  <span className="font-b">{attribute.key}: </span>
                  {attribute.value}
                </li>
              ))}
            </ul>
          </div>

        </div>

        <article className="w-1/3 p-5 overflow-y-auto">
          <div className="prose" dangerouslySetInnerHTML={{ __html: content.html }} />
        </article>

      </div>
    </main>

  )
}