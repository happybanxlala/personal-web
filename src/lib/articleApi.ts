import { Article } from "@/Types/article";
import jsonArticles from "./articles.json";
import { ASSETS_ARTICLES_COVIMG_PRELOC, ASSETS_PHOTO_NOT_FOUND } from "./constants";

export const getArticlesByJson = () => {
    const articles = jsonArticles as unknown as Article[];
    return articles.map(i => {
        return {
            ...i,
            coverImg: i.coverImg ?
                ASSETS_ARTICLES_COVIMG_PRELOC + i.coverImg :
                ASSETS_PHOTO_NOT_FOUND,
        }
    }) as Article[];
    // remark: 不能直接於articles 對每個element 修改，修改結果會被存於 jsonArticles內；
}

export const getArticleBySlug = (slug: string) => {
    const articles = getArticlesByJson();
    return articles.find((article) => article.slug === slug);
}
