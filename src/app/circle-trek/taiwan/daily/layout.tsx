// src/app/circle-trek/taiwan/daily/layout.tsx
import { Metadata } from "next";
import ArticleList from "@/types/ArticleList";
import { TAGS_TREK_TW } from "@/lib/constants";
import ArticleHelper from "@/lib/ArticleHelper";

import TrekTwNav from "@/components/layout/trek-tw/TrekTwNav";
import { InfoCard } from "@/components/layout/trek-tw/InfoCard";
import { AlbumCarousel } from "@/components/layout/trek-tw/AlbumCarousel";
import { PrevNextNav } from "@/components/layout/trek-tw/PrevNextNav";

export async function generateMetadata({ params }: { params: { slug: string[] } }): Promise<Metadata> {
  const articles = new ArticleList(TAGS_TREK_TW);
  const article = params.slug 
    ? articles.findBySlug(params.slug[0]) 
    : articles.first();
  return {
    title: ArticleHelper.metaTitle(article),
    description: ArticleHelper.metaDescription(article),
  };
}

export default function DailyLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: { slug: string[] };
}) {
  return (
    <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">

      {/* 左側：固定導覽 + 資訊卡 */}
      <aside className="hidden lg:block">
        <TrekTwNav className="fixed top-24 w-[250px] h-[80vh] overflow-y-auto" />
      </aside>

      {/* 主體：相簿輪播 + 文章內容 + 上下篇 */}
      <main className="col-span-1 lg:col-span-2 space-y-12">
        {children}
      </main>
    </div>
  );
}
