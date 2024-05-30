import { ARTICLES_VIEW_TITLE, TAGS_TREK_TW } from "@/lib/constants";
import ArticlePreview from "./article-preview";
import { getArticles } from "@/lib/articleApi";

type Props = {
  topic_id: number;
};

export function ArticlesView({topic_id}: Props) {
  const articles = getArticles(TAGS_TREK_TW);
  
  return (
    <section>
      <h2 className="mb-8 text-5xl md:text-7xl font-bold tracking-tighter leading-tight">
        {ARTICLES_VIEW_TITLE}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-16 lg:gap-x-32 gap-y-20 md:gap-y-32 mb-32">
        {articles.map((article) => (
          <ArticlePreview
            key={article.id}
            title={article.title}
            topic_id={article.topic_id}
            coverImage={article.coverImg}
            date={article.modified_date ?? article.created_date}
            author={article.author}
            slug={article.slug}
            excerpt={article.description}
          />
        ))}
      </div>
    </section>
  );
}
function getArticlesByTags(TAGS_TREK_TW: string[]) {
  throw new Error("Function not implemented.");
}

