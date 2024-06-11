'use client';

import Image from "next/image";
import { TrekTaiwanBlogContext } from '@/lib/context';
import { useContext, useEffect, useMemo } from 'react'
import { ASSETS_PHOTO_NOT_FOUND, TAGS_TREK_TW } from '@/lib/constants';
import { Journal } from "@/types/journal";

export default function TrekTwDaily() {
  const { page, setPage } = useContext(TrekTaiwanBlogContext);

  const journal = useMemo(() => new Journal(TAGS_TREK_TW), []);
  const article = journal.get(page);
  const { title, attributes, coverImg, content } = article;

  const handlePageChange = (action: string) => {
    const newPage = {
      next: page + 1,
      prev: page - 1,
      first: 0,
      last: journal.length - 1,
    }[action]; //dict

    if (newPage && journal.get(newPage))
      setPage(newPage);
    else if(journal.get(+action + 1))
      setPage(+action + 1);
  };

  useEffect(() => {}, [page]);

  return (
    <div>
      <div className="flex gap-2 ">
        <button onClick={() => handlePageChange('first')}>First</button>
        <button onClick={() => handlePageChange('prev')}>Prev</button>
        <input type="number" value={page + 1} onChange={(e) => handlePageChange(e.target.value)} />
        <button onClick={() => handlePageChange('next')}>Next</button>
        <button onClick={() => handlePageChange('last')}>Last</button>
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
          {<p>Departure Date: {article.getAttrValue('出發日期')}</p>}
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
    </div>

  )
}