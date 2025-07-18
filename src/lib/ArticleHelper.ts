import { Article, Attribute } from "@/types/article";
import { formatDate } from "./utils/dateFormat";

export type AttributeViewDict = {[key: string]: { text?: string; icon?: string }};

// Helper functions
namespace ArticleHelper {
  
  export function getText(attr?: Attribute) {
    if (!attr) return undefined;

    const { value, date, unit } = attr;
    return formatDate(date?.toISOString()) || `${value} ${unit || ""}`;
  }

  export function getAttr(article: Article, key: string) {
    const attr = article.attributes.find((i) => i.key === key);
    return {
      key,
      text: getText(attr),
      icon: attr?.icon,
    };
  }

  export function getAttrText(article: Article, key: string) {
    const attr = article.attributes.find((i) => i.key === key);
    return getText(attr);
  }

  export function viewParams(article: Article) {
    const params:  AttributeViewDict = {};

    article.attributes.forEach(
      (attr) =>
        (params[attr.key] = {
          text: getText(attr),
          icon: attr.icon,
        })
    );

    return params;
  }

  export function metaTitle(article?: Article) {
    if (!article) 
      return "找不到文章";
    else if(article.subtitle)
      return `${article.title} | ${article.subtitle}`;
    else
      return article.title;
  }
  
  export function metaDescription(article?: Article) {
    if (!article) 
      return "Please return to the homepage";
    else if(article.meta_description)
      return article.meta_description;
    else{
      const restText = getAttrText(article, '休息日');
      const travelDateText = getAttrText(article, '出發日期');
      const distanceText = getAttrText(article, '里程');
      const weatherText = getAttrText(article, '天氣');

      return `旅行日期： ${restText ?? travelDateText} | 里程： ${distanceText} | 天氣： ${weatherText} ...`;
    }
  }

  export function contentWordCount(article: Article): number {
    const text = article.content;

    const symbolRegex = /[\u3002\uFF1F\uFF01\uFF0C\u3001]/gu;
    const chineseRegex = /[\u4e00-\u9fa5]/gu;
    const numberRegex = /\b\d+(\.\d+)?\b/gu;
    const englishRegex = /[^\s]+/gu;

    const symbolCount = (text.match(symbolRegex) || []).length;
    const chineseCount = (text.match(chineseRegex) || []).length;
    const numberCount = (text.match(numberRegex) || []).length;
    const englishCount = (text.match(englishRegex) || []).length;

    //without symbol count
    return chineseCount + numberCount + englishCount;
  }
}

export default ArticleHelper;
