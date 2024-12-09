import { Metadata } from "next";

import TrekTwArticleView from "@/components/layout/trek-tw/TrekTwArticleView";
import ArticleList from "@/types/ArticleList";
import { TAGS_TREK_TW } from "@/lib/constants";
import TrekTwNav from "@/components/layout/trek-tw/TrekTwNav";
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

export default async function TrekTwDailySlug({ params }: { params: { slug: string[] } }) {

  return (
    <div>
      <TrekTwNav className="hidden xl:block fixed w-[250px] h-[90vh] overflow-y-auto"/>
      <TrekTwArticleView params={params} />
    </div>
  )
}

