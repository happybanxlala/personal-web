import { allArticles } from "contentlayer/generated";

// sort
const sortedArticles = allArticles.sort((a,b) => a.id > b.id? 1: -1);

// target
export const getArticleBySlug = (slug: string) => {
    return allArticles.find((article) => article.slug === slug);
}

// filter
export const getArticlesByTag = (tag: string) => {
    return sortedArticles.filter((article) => article.tags.includes(tag));
}

export const getArticlesByTopic = (topic_id: number) => {
    return sortedArticles.filter((article) => article.topic_id === topic_id);
}