import { Attribute, allArticles } from "contentlayer/generated";

// sort
const sortedArticles = allArticles.sort((a,b) => a.created_date > b.created_date? 1: -1);

// target
export const getArticleBySlug = (slug: string) => {
    return allArticles.find((article) => article.slug === slug);
}

// filter by tags
export const getArticles = (tags: string[] = []) => {
    return sortedArticles.filter((article) => tags.every(tag => article.tags.includes(tag)));
}

export const getArticlesFirst = (tags: string[] = []) => {
    return getArticles(tags)[0];
}

export const getAttrValue = (obj: any, key: string) => {
    
    if(obj.type === 'Article'){
        let attr = obj.attributes.find((i: Attribute) => i.key == key) as Attribute;
        return (attr?.date) ?? (attr?.value);
    }
    return undefined;
}