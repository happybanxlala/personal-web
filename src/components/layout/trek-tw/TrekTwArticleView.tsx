'use client';

import { useTrekTwArticle } from "@/lib/hooks/TrekTwArticleHook";
import ArticleHelper from "@/lib/ArticleHelper";
import { useEffect } from "react";
import NotFound from "@/app/not-found";
import MySwiper from "@/components/ui/MySwiper";
import { InfoCard } from "./InfoCard";
import { BobyView } from "./BodyView";
import { PrevNextNav } from "./PrevNextNav";
import { DailyGallery } from "./DailyGallery";

export default function TrekTwArticleView({ params }: { params: { slug: string[] } }) {
  const { setIndex, articles } = useTrekTwArticle();

  const index = params.slug ? articles.findIndexBySlug(params.slug[0]) : 0;

  useEffect(() => setIndex(index), []);

  if (index < 0)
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
    <main className="flex">
      {/* <DemoButton className="fixed bottom-5 right-24 z-10" /> */}

      {/* 文章區 */}
      <div className="w-192 flex-auto md:flex-none bg-gray-100">
        {/* <hr className="mx-auto w-[80%]" /> */}

        {/* 標題區塊 (InfoCard) */}
        <InfoCard className="sticky top-0 z-10 px-5 md:px-10 py-5 bg-gray-300 border-b"
          props={{
            title: title,
            subtitle: subtitle,
            viewParams: viewParams
          }} />

        {/* 文章內容 (BodyView) */}
        <BobyView className="mx-5 my-5"
          props={{
            created_date,
            modified_date,
            content: { html: html },
            wordCount
          }} />

        <hr className="mx-5 md:mx-10 py-1 border-gray-300" />

        {/* 上一篇 / 下一篇 (PrevNextNav) */}
        <PrevNextNav className="mx-5 md:mx-10 pb-10" props={{
          prev: prevArticle && { slug: prevArticle.slug, title: prevArticle.title, subtitle: prevArticle.subtitle },
          next: prevArticle && { slug: nextArticle.slug, title: nextArticle.title, subtitle: nextArticle.subtitle },
          withSubtitle: true
        }} />
      </div>

      {/* 大螢幕相集區 */}
      {/* <MySwiper slug={article.slug} /> */}
      <DailyGallery className="hidden md:block flex-1 space-y-4 top-24" slug={article.slug} />

    </main>
  )
}