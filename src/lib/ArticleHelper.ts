import { Article } from "contentlayer/generated";

// Helper functions
module ArticleHelper {
  export function getAttrValue(article: Article, key: string) {
    const attr = article.attributes.find((i) => i.key === key);
    return attr?.date ?? attr?.value;
  }
}

export default ArticleHelper;
