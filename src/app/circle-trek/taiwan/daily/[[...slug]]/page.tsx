
import { Metadata } from "next";
import { allArticles } from "contentlayer/generated";
import TrekTwArticleView from "@/components/layout/trek-tw/TrekTwArticleView";
import ArticleList from "@/types/ArticleList";
import { TAGS_TREK_TW } from "@/lib/constants";
import TrekTwNav from "@/components/layout/trek-tw/TrekTwNav";
import { useTrekTwArticle } from "@/lib/hooks/TrekTwArticleHook";
import ArticleHelper from "@/lib/ArticleHelper";

export function generateMetadata({ params }: { params: { slug: string[] } }): Metadata {
  const articles = new ArticleList(TAGS_TREK_TW);

  const article = params.slug? 
    articles.findBySlug(params.slug[0]):
    articles.first();

  const title = ArticleHelper.metaTitle(article);
  const description = ArticleHelper.metaDescription(article);
  return {
    title,
    description
  };
}

export default function TrekTwDailySlug({ params }: { params: { slug: string[] } }) {

  return (
    <div>
      <TrekTwNav className="hidden xl:block fixed h-[80%] overflow-y-auto"/>
      <TrekTwArticleView params={params} />
    </div>
  )
}

