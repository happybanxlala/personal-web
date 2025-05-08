/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { useTrekTwArticle } from "@/lib/hooks/TrekTwArticleHook";
import ArticleHelper from "@/lib/ArticleHelper";
import { useEffect } from "react";
import NotFound from "@/app/not-found";
import MySwiper from "@/components/ui/MySwiper";
import { InfoCard } from "./InfoCard";
import { BobyView } from "./BodyView";
import { PrevNextNav } from "./PrevNextNav";

export default function TrekTwArticleView({ params }: { params: { slug: string[] } }) {
  const { setIndex, articles } = useTrekTwArticle();

  const index = params.slug ? articles.findIndexBySlug(params.slug[0]) : 0;
  
  useEffect(() => setIndex(index), []);

  if (index < 0 )
    return NotFound();
  const article = articles.get(index);
  
  if (!article)
    return NotFound();
  
  const { title, subtitle, created_date, modified_date, html } = article;
  const viewParams = ArticleHelper.viewParams(article);
  const wordCount = ArticleHelper.contentWordCount(article);

  const prevArticle = articles.get(index - 1);
  const nextArticle = articles.get(index + 1);

  // TODO Params HashTag #

  return (
    <main className="mx-auto md:w-[740px]">
      {/* <DemoButton className="fixed bottom-5 right-24 z-10" /> */}
      {/* <MySwiper slug={article.slug} /> */}
      <div className="mx-auto bg-gray-100">
        {/* <hr className="mx-auto w-[80%]" /> */}
        <InfoCard className="sticky z-10 top-0 px-5 md:px-10 py-5 bg-gray-100 border-b"
          props={{
            title: title,
            subtitle: subtitle,
            viewParams: viewParams
          }} />
        <BobyView className="mx-5 md:mx-10 my-5"
          props={{
            created_date: created_date,
            modified_date: modified_date,
            content: {html: html},
            wordCount: wordCount
          }} />
        <hr className="mx-5 md:mx-10 py-1 border-gray-300" />
        <PrevNextNav className="mx-5 md:mx-10 pb-10" props={{
          prev: prevArticle && { slug: prevArticle.slug, title: prevArticle.title, subtitle: prevArticle.subtitle },
          next: prevArticle && { slug: nextArticle.slug, title: nextArticle.title, subtitle: nextArticle.subtitle },
          withSubtitle: true
        }} />
      </div>
    </main>
  )
} 

