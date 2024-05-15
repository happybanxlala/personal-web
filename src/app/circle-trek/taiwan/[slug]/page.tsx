import { ArticleBody } from "@/components/layout/articles-page/article-body";
import { ArticleHeader } from "@/components/layout/articles-page/article-header";
import { getArticleBySlug } from "@/lib/articleApi";
import { notFound } from "next/navigation";

type Params = {
    params: { slug: string;};
};

export default function Blog({ params }: Params) {
    const article = getArticleBySlug(params.slug);
    if (!article)
      return notFound();
  
    return (
      <main>
          <article className="mb-32">
            <ArticleHeader
              title={article.title}
              coverImage={article.coverImg}
              date={article.modified_date ?? article.created_date}
              author={article.author}
            />
            <ArticleBody content={article.content.html} />
          </article>
      </main>
    );
  }