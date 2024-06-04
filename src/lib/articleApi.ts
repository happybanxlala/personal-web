import { Article, Attribute, allArticles } from "contentlayer/generated";

// sort
const sort_infunc = (a: Article, b:Article) => {
    if(a.order_index && b.order_index){
        if(a.order_index > b.order_index)
            return 1;
        else if (a.order_index < b.order_index)
            return -1;
    }
    else if(a.order_index) 
        return 1;

    return a.created_date > b.created_date? 1: -1;
};

// target
export const getArticleBySlug = (slug: string) => {
    return allArticles.find((article) => article.slug === slug);
}

// filter by tags
export const getArticles = (tags: string[] = []) => {
    return allArticles.filter((article) => tags.every(tag => article.tags.includes(tag)))
        .sort((a,b) => sort_infunc(a,b));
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