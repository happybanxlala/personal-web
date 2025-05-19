'use client'
import { useEffect, useRef } from "react";
import { useTrekTwArticle } from "@/lib/hooks/provider/TrekTwArticleHook";
import ArticleHelper from "@/lib/ArticleHelper";
import DailyInfoCard from "./DailyInfoCard";
import DailyBody from "./DailyBody";
import NotFound from "@/app/not-found";
import { useSyncedScroll } from "@/lib/hooks/useSyncedScroll";
import DailyNav from "./DailyNav";

export default function DailyView({ params }: { params: { slug: string[] } }) {
  const mainRef  = useRef<HTMLDivElement>(null);
  const leftRef  = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useSyncedScroll(mainRef, [leftRef, rightRef]);

  // 同步 setIndex
  const { setIndex, articles } = useTrekTwArticle();
  const idx = params.slug ? articles.findIndexBySlug(params.slug[0]) : 0;
  useEffect(() => { setIndex(idx) });

  if (idx < 0) return NotFound();
  const article = articles.get(idx)!;

  const { title, subtitle, created_date, modified_date, html } = article;
  const viewParams = ArticleHelper.viewParams(article);
  const wordCount  = ArticleHelper.contentWordCount(article);

  return (
    <main className="pt-header h-[100vh] overflow-hidden">
      <div className="flex h-full mx-auto justify-center">
        <DailyNav
          ref={leftRef}
          className="flex-shrink-0 w-[250px] h-full overflow-y-auto scrollbar-hide bg-white"
        />
        <DailyBody
          ref={mainRef}
          className="flex-shrink-0 w-[768px] p-5 h-full overflow-y-auto scrollbar-hide bg-white"
          props={{ title, subtitle, created_date, modified_date, content: { html }, wordCount }}
        />
        <DailyInfoCard
          ref={rightRef}
          className="flex-shrink-0 w-[300px] h-full overflow-y-auto scrollbar-hide bg-white"
          props={{ title, subtitle, viewParams }}
        />
      </div>
    </main>
  );
}
