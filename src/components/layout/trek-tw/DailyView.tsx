'use client'
import { useEffect, useRef } from "react";
import { useTrekTwArticle } from "@/lib/hooks/provider/TrekTwArticleHook";
import ArticleHelper from "@/lib/ArticleHelper";
import DailyInfoCard from "./DailyInfoCard";
import DailyBody from "./DailyBody";
import NotFound from "@/app/not-found";
import { useSyncedScroll } from "@/lib/hooks/useSyncedScroll";
import DailyNav from "./DailyNav";
import DailyCarousel from "./DailyCarousel";

export default function DailyView({ params }: { params: { slug: string[] } }) {

  // 三個區塊的 DOM refs
  const mainRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  useSyncedScroll(mainRef, [leftRef, rightRef]);

  // 取得文章並設定 provider index
  const { setIndex, articles } = useTrekTwArticle();
  const idx = params.slug ? articles.findIndexBySlug(params.slug[0]) : 0;
  useEffect(() => { setIndex(idx) }, [idx, setIndex]);

  if (idx < 0) return NotFound();
  const article = articles.get(idx)!;

  // 文章內容拆解
  const { title, subtitle, created_date, modified_date, html } = article;
  const viewParams = ArticleHelper.viewParams(article);
  const wordCount = ArticleHelper.contentWordCount(article);

  return (
    <main className="relative pt-header h-[100vh] overflow-hidden">
      {/* 主文章置中、固定寬度 768px */}
      <div ref={mainRef}
        className="absolute inset-y-0 left-1/2 w-[768px] transform -translate-x-1/2 overflow-y-auto scrollbar-hide p-5 mt-header mb-[194px] bg-gray-50 "
      >
        <DailyBody
          className="h-full"
          props={{ title, subtitle, created_date, modified_date, content: { html }, wordCount }}
        />
      </div>

      {/* 左側欄：固定在主文章左邊，不影響主區置中 */}
      <aside ref={leftRef}
        className="absolute inset-y-0 left-[calc(50%-768px/2-250px)] w-[250px] overflow-y-auto scrollbar-hide mt-header mb-[194px] bg-white"
      >
        <DailyNav />
      </aside>

      {/* 右側欄：固定在主文章右邊 */}
      <aside ref={rightRef}
        className="absolute inset-y-0 left-[calc(50%+768px/2)] w-[300px] overflow-y-auto scrollbar-hide mt-header mb-[194px] bg-white"
      >
        <DailyInfoCard props={{ title, subtitle, viewParams }} />
      </aside>

      {/* 底部固定相集區 */}
      <div className="absolute bottom-0 inset-x-0 max-w-screen-2xl mx-auto p-4 rounded-t-lg bg-gray-100">
        <DailyCarousel slug={params.slug[0]} />
      </div>
    </main>
  );
}
