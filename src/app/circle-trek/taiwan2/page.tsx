'use client'

import ArticlesAside from "@/components/layout/articles-aside";
import TrekArticleView from "@/components/layout/trek-article-view";
import TrekTaiwanMap from "@/components/layout/trek-taiwan-page/trek-taiwan-map";
import { getArticlesFirst } from "@/lib/articleApi";
import { TAGS_TREK_TW } from "@/lib/constants";
import { Article } from "contentlayer/generated";
import { Dispatch, SetStateAction, createContext, useState } from "react";

export interface TrekTaiwanContextInterface {
  blog: Article,
  setBlog: Dispatch<SetStateAction<Article>>,
}

export const TrekTaiwanBlogContext = createContext<TrekTaiwanContextInterface>({} as TrekTaiwanContextInterface);

export default function Taiwan() {
  const [blog, setBlog ] = useState(getArticlesFirst(TAGS_TREK_TW));

  return (
    <TrekTaiwanBlogContext.Provider value={{ blog, setBlog }}>
      <main>
        <div>
          <TrekArticleView/>
          <TrekTaiwanMap/>
          <ArticlesAside/>
        </div>
      </main>
    </TrekTaiwanBlogContext.Provider>

  );
}