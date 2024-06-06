import { useContext, useEffect } from "react";
import { getAttrValue } from "@/lib/articleApi";
import Image from "next/image";
import { ASSETS_PHOTO_NOT_FOUND } from "@/lib/constants";
import { TrekTaiwanBlogContext } from "@/lib/context";

export default function TrekBlogView() {
  const { blog } = useContext(TrekTaiwanBlogContext);

  useEffect(() => { }, [blog]);

  return (
    blog &&
    <article className="flex-initial p-5 w-[40rem] max-h-[87vh]">
      <div className="flex h-[34vh]">
        <div className="prose">
          <h1>{blog.title}</h1>
          <p>出發日期:  {getAttrValue(blog, '出發日期')}</p>
          <ul className="grid grid-cols-2">
            {blog.attributes.map(i => {
              if (i.key != '出發日期')
                return <li key={i.key}>
                  <span className="font-b">{i.key}:  </span>
                  {i.value}
                </li>
            })}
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

      <section className="p-5 h-[50vh] overflow-y-auto">
        <div className="prose"
          dangerouslySetInnerHTML={{ __html: blog.content.html }}/>
      </section>

    </article>
  );
}
