// src/app/circle-trek/taiwan/daily/[[...slug]]/page.tsx
import TrekTwArticleView from "@/components/layout/trek-tw/TrekTwArticleView";
import ArticleHelper from "@/lib/ArticleHelper";
import { TAGS_TREK_TW } from "@/lib/constants";
import { getAllArticles, getArticleBySlug } from "@/types/article";
import { Metadata } from "next";

const FIRST_SLUG = 'day1';

export async function generateMetadata({ params }: { params: { slug: string[] } }): Promise<Metadata> {

  const article = getArticleBySlug(params.slug?.at(0) ?? FIRST_SLUG);
  return {
    title: ArticleHelper.metaTitle(article),
    description: ArticleHelper.metaDescription(article),
  };
}

export default function DailyPage({ params }: { params: { slug: string[] } }) {
  return <TrekTwArticleView params={params} />;
}