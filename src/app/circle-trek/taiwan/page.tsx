'use client';

import Image from "next/image";
import { useEffect, useMemo } from 'react'
import { ASSETS_PHOTO_NOT_FOUND, TAGS_TREK_TW } from '@/lib/constants';
import { useTrekTwArticle } from "@/lib/hooks/TrekTwArticleHook";
import { formatDate } from "@/lib/dateFormat";
import ArticleHelper from "@/lib/ArticleHelper";

export default function TrekTwDaily() {
  const { article } = useTrekTwArticle();
  const { title, attributes, coverImg, content } = article;
  const { departureDay } = useMemo(() => {
    console.log('useMemo');
    return {
      departureDay: formatDate(ArticleHelper.getAttrValue(article, '出發日期')),
    }
  }, [article]);

  useEffect(() => {console.log('useEffect'); }, [article]);

  return (
    <main className="px-10">
      <DemoButton />

      <div className="relative mx-auto w-[80%] h-[600px]">
        <Image
          src={coverImg || ASSETS_PHOTO_NOT_FOUND}
          alt={`Cover Image for ${title}`}
          sizes="srcset"
          fill
          className="shadow-lg object-cover"
        />
      </div>

      <div className="flex flex-col my-8 items-center bg-opacity-100">
        <hr className="m-5 w-1/12" />
        <h1 className="mb-3 text-5xl font-bold">繁星所在，必眷我路</h1>
        <p className="mb-10 text-3xl font-normal text-gray-500">Day 1</p>
        <p className="mb-2 text-xl font-normal text-gray-900">新竹交大    --    新竹湖口</p>
        <p className="mb-2 text-sm font-normal text-gray-500 ">出發日期: {departureDay}</p>
        <hr className="mt-5 w-1/12" />
      </div>


      <div className="flex h-[95vh]">


        <article className="prose w-[3/7] p-5 overflow-y-auto">
          <h1>{title}</h1>
          <div className="" dangerouslySetInnerHTML={{ __html: content.html }} />
        </article>

        <div className="flex-1 w-[4/7]">


          {/* TODO: Parallel Router for Image */}
          <div className="px-20 pt-10 pb-20 bg-gray-200/20 ">
            <Image
              src={coverImg || ASSETS_PHOTO_NOT_FOUND}
              alt={`Cover Image for ${title}`}
              className="w-full shadow-sm rounded-lg"
              width={400}
              height={100}
            />
          </div>


          <div className="prose">
            <ul className="grid grid-cols-2">
              {attributes.filter(attribute => attribute.key !== '出發日期').map(attribute => (
                <li key={attribute.key}>
                  <span className="font-b">{attribute.key}: </span>
                  {attribute.value}
                </li>
              ))}
            </ul>
          </div>


        </div>


      </div>
    </main>

  )
}

const DemoButton = () => {
  const { index, setIndex, articles } = useTrekTwArticle();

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

  const inputCss = "px-2 w-15 border-2 rounded-md hover:border-gray-400"
  const buttonCss = "px-2 w-15 border-2 rounded-md hover:border-gray-400 hover:bg-gray-400 hover:ring hover:outline-2 hover:ring-4";

  return (

    <div className="fixed bottom-5 right-24 flex gap-2 my-1 p-2 bg-gray-100 border rounded-md items-center justify-end">
      <p>Demo: </p>
      <button className={buttonCss} onClick={() => handlePageChange('first')}>First</button>
      <button className={buttonCss} onClick={() => handlePageChange('prev')}>Prev</button>
      <input className={inputCss} type="number" value={index + 1} min={1} max={articles.count}
        onChange={(e) => handlePageChange(e.target.value)} />
      <button className={buttonCss} onClick={() => handlePageChange('next')}>Next</button>
      <button className={buttonCss} onClick={() => handlePageChange('last')}>Last</button>

    </div>
  )
}

