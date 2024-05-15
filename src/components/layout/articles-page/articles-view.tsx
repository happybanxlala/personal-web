import { ARTICLES_VIEW_TITLE } from "@/lib/constants";
import { getArticlesByTopic } from "@/lib/articleApi";
import ArticlePreview from "./article-preview";

type Props = {
  topic_id: number;
};

export function ArticlesView({topic_id}: Props) {
  const articles = getArticlesByTopic(topic_id);
  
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
