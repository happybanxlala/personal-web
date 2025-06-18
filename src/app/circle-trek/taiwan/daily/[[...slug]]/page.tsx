import DailyView from "@/components/layout/trek-tw/DailyView";
import ArticleHelper from "@/lib/ArticleHelper";
import { getArticleBySlug } from "@/types/article";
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
  const slug = params.slug?.at(0) ?? FIRST_SLUG;
  return (
    <DailyView params={{ slug: [slug] }} />
  )
}
