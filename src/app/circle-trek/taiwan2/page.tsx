'use client'


import BlogsNav from "@/components/layout/blogs-nav";
import TrekBlogView from "@/components/layout/trek-blog-view";
import TrekTaiwanMap from "@/components/layout/trek-taiwan-page/trek-taiwan-map";
import { getArticlesFirst } from "@/lib/articleApi";
import { TAGS_TREK_TW } from "@/lib/constants";
import { TrekTaiwanBlogContext } from "@/lib/context";
import { useState } from "react";

export default function Taiwan() {
  const [blog, setBlog ] = useState(getArticlesFirst(TAGS_TREK_TW));

  return (
    <TrekTaiwanBlogContext.Provider value={{ blog, setBlog }}>
      <main>
        <div className="flex gap-10">
          <TrekBlogView/>
          <TrekTaiwanMap/>
          <BlogsNav tags={TAGS_TREK_TW}/>
        </div>
      </main>
    </TrekTaiwanBlogContext.Provider>

  );
}