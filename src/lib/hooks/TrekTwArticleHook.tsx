/* eslint-disable react-hooks/exhaustive-deps */
'use client'

import ArticleList from "@/types/ArticleList";
import { TAGS_TREK_TW } from "../constants";
import { Article, allArticles } from "contentlayer/generated";
import { Dispatch, SetStateAction, createContext, useContext, useEffect, useMemo, useState } from "react";

const TrekTwArticleContext = createContext(
  {} as {
    article: Article,
    index: number,
    setIndex: Dispatch<SetStateAction<number>>,
    articles: ArticleList
  }
);

export const TrekTwArticleProvider = ({ children }: { children: React.ReactNode}) => {
  const articles = useMemo(() => new ArticleList(TAGS_TREK_TW), [allArticles]);
  const [index, setIndex] = useState(0);
  const article = useMemo(() => articles.getAtIndex(index), [index]);
  return (
    <TrekTwArticleContext.Provider value={{ article, index, setIndex, articles }}>
      {children}
    </TrekTwArticleContext.Provider>
  );
}

export const useTrekTwArticle = () => useContext(TrekTwArticleContext);