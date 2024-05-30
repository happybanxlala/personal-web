import { TrekTaiwanBlogContext } from "@/app/circle-trek/taiwan2/page";
import { useContext, useEffect, useState } from "react";
import { getAttrValue } from "@/lib/articleApi";
import Image from "next/image";
import { ASSETS_PHOTO_NOT_FOUND } from "@/lib/constants";
import clsx from "clsx";

export default function TrekArticleView() {
  const { blog } = useContext(TrekTaiwanBlogContext);

  useEffect(() => { }, [blog]);

  return (
    <article className="p-5 bg-gray-100">
      <div className="flex">
        <div className="prose">

          <h1>{blog.title}</h1>
          <p>出發日期:  {getAttrValue(blog, '出發日期')}</p>
          <ul className="grid grid-cols-2">
            {
              blog.attributes.map(i => {
                if (i.key != '出發日期')
                  return <li key={i.key}>
                    <span className="font-b">{i.key}:  </span>:
                    {i.value}
                  </li>
              })
            }
          </ul>
        </div>
        <div className="p-5">
          <Image
            src={blog.coverImg ?? ASSETS_PHOTO_NOT_FOUND}
            alt={`Cover Image for ${blog.title}`}
            className=" shadow-sm w-full rounded-lg"
            width={400}
            height={100}
          />
        </div>

      </div>
      <section className="p-5 bg-gray-200">
        <div className="prose"
          dangerouslySetInnerHTML={{ __html: blog.content.html }}
        />
      </section>
    </article>
  );
}
