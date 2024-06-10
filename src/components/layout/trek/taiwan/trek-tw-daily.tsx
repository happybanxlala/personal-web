'use client';

import Image from "next/image";
import { TrekTaiwanBlogContext } from '@/lib/context';
import { useContext, useEffect } from 'react'
import { getAttrValue } from '@/lib/articleApi';
import { ASSETS_PHOTO_NOT_FOUND } from '@/lib/constants';

export default function TrekTwDaily() {
  const {blog, setBlog} = useContext(TrekTaiwanBlogContext);
  const { title, attributes, coverImg, content } = blog;
  
  useEffect(() => { }, [blog]);

  return (
    blog && <div className="flex items-start">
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
          <p>Departure Date: {getAttrValue(blog, '出發日期')}</p>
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
  )
}
