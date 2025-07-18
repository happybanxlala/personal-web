/* eslint-disable react-hooks/exhaustive-deps */
'use client'

import { Article } from "@/types/article";
import { TAGS_TREK_TW } from "../../constants";
import { Dispatch, SetStateAction, createContext, useContext, useMemo, useState } from "react";
import ArticleList from "@/types/article_list";

const TrekTwArticleContext = createContext(
  {} as {
    article: Article,
    index: number,
    setIndex: Dispatch<SetStateAction<number>>,
    articles: ArticleList
  }
);

export const TrekTwArticleProvider = ({ articles, children }: { 
  articles: Article[],
  children: React.ReactNode
}) => {
  const articleList = new ArticleList(TAGS_TREK_TW, articles);
  const [index, setIndex] = useState(0);
  const article = useMemo(() => articleList.get(index), [index]);
  return (
    <TrekTwArticleContext.Provider value={{ article, index, setIndex, articles: articleList }}>
      {children}
    </TrekTwArticleContext.Provider>
  );
}

export const useTrekTwArticle = () => useContext(TrekTwArticleContext);