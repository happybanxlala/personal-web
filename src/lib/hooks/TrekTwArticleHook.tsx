import ArticleList from "@/types/ArticleList";
import { TAGS_TREK_TW } from "../constants";
import { Article } from "contentlayer/generated";
import { Dispatch, SetStateAction, createContext, useContext, useEffect, useMemo, useState } from "react";

const TrekTwArticleContext = createContext(
  {} as {
    article: Article,
    setArticle: Dispatch<SetStateAction<Article>>,
    index: number,
    setIndex: Dispatch<SetStateAction<number>>,
    articles: ArticleList
  }
);

export const TrekTwArticleProvider = ({ children }: { children: React.ReactNode}) => {
  const articles = useMemo(() => new ArticleList(TAGS_TREK_TW), []);
  const [article, setArticle] = useState(articles.first());
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setArticle(articles.get(index));
  }, [articles, index]);

  useEffect(() => {
    setIndex(articles.findIndexBySlug(article.slug));
  }, [article]);

  return (
    <TrekTwArticleContext.Provider value={{ article, setArticle, index, setIndex, articles }}>
      {children}
    </TrekTwArticleContext.Provider>
  );
}

export const useTrekTwArticle = () => useContext(TrekTwArticleContext);