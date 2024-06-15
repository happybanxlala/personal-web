import { Article, Attribute } from "contentlayer/generated";
import { formatDate } from "./dateFormat";

// Helper functions
module ArticleHelper {
  export function getText(attr?: Attribute) {
    if (!attr) return undefined;

    const { value, date, unit } = attr;
    return formatDate(date) || `${value} ${unit || ""}`;
  }

  export function getAttr(article: Article, key: string) {
    const attr = article.attributes.find((i) => i.key === key);
    return {
      key,
      value: getText(attr),
      icon: attr?.icon,
    };
  }

  export function getAttrText(article: Article, key: string) {
    const attr = article.attributes.find((i) => i.key === key);
    return getText(attr);
  }

  export function ViewParams(article: Article) {
    const params: { [key: string]: { text?: string; icon?: string } } = {};

    article.attributes.forEach(
      (attr) =>
        (params[attr.key] = {
          text: getText(attr),
          icon: attr.icon,
        })
    );

    return params;
  }
}

export default ArticleHelper;
