'use client'

import BlogsNav from "@/components/layout/blogs-nav";
import TrekBlogView from "@/components/layout/trek-blog-view";
import TrekTaiwanMapSvg from "@/components/layout/trek-taiwan-page/trek-taiwan-map-svg";
import { getArticlesFirst } from "@/lib/articleApi";
import { TAGS_TREK_TW } from "@/lib/constants";
import { TrekTaiwanBlogContext } from "@/lib/context";
import { useState } from "react";

export default function Taiwan() {
  const [blog, setBlog] = useState(getArticlesFirst(TAGS_TREK_TW));

  return (
    <TrekTaiwanBlogContext.Provider value={{ blog, setBlog }}>
      <div className="flex">
        <BlogsNav tags={TAGS_TREK_TW} />
        <main className="flex-auto">
          <div className="flex">
            <TrekBlogView />
            <div className="flex-auto">
              <TrekTaiwanMapSvg />
            </div>
          </div>
        </main>
      </div>

    </TrekTaiwanBlogContext.Provider>

  );
}