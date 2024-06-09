import { useContext, useEffect } from "react";
import { getAttrValue } from "@/lib/articleApi";
import Image from "next/image";
import { ASSETS_PHOTO_NOT_FOUND } from "@/lib/constants";
import { TrekTaiwanBlogContext } from "@/lib/context";

export default function TrekBlogView() {
  const { blog } = useContext(TrekTaiwanBlogContext);
  const { title, attributes, coverImg, content } = blog;

  useEffect(() => { }, [blog]);

  return (
    blog && <article className="flex-initial p-5 w-[40rem] max-h-[87vh]">
      <div className="flex h-[34vh]">
        <div className="prose">
          <h1>{title}</h1>
          <p>Departure Date: {getAttrValue(blog, '出發日期')}</p>
          <ul className="grid grid-cols-2">
            {attributes.filter(attribute => attribute.key !== '出發日期').map(attribute => (
              <li key={attribute.key}>
                <span className="font-b">{attribute.key}: </span>
                {attribute.value}
              </li>
            ))}
          </ul>
        </div>
        <div className="p-5">
          <Image
            src={coverImg || ASSETS_PHOTO_NOT_FOUND}
            alt={`Cover Image for ${title}`}
            className="shadow-sm w-full rounded-lg"
            width={400}
            height={100}
          />
        </div>
      </div>

      <section className="p-5 h-[50vh] overflow-y-auto">
        <div className="prose" dangerouslySetInnerHTML={{ __html: content.html }} />
      </section>

    </article>
  );
}
