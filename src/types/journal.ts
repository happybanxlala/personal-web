import { allArticles } from "contentlayer/generated";
import { MyArticle } from "./MyArticle";

export class Journal{
    public articles: MyArticle[];
    public length: number;
    public tags: string[];

    public static fullArticles: MyArticle[] = [];

    public constructor(tags: string[] = []) {
        this.articles = Journal.getArticles(tags) || [];
        this.length = this.articles.length;
        this.tags = tags;
    }

    public get = (index: number) => this.articles[index];
    public first = () => this.articles[0];
    public last = () => this.articles[this.length - 1];
    public findIndexBySlug = (slug: string) => this.articles.findIndex((article) => article.slug === slug);

    public static getArticles(tags: string[], sortInfunc?: (a: MyArticle, b: MyArticle) => number): MyArticle[] {
        if(this.fullArticles.length === 0) 
            this.fullArticles = allArticles.map(i => new MyArticle(i));

        if (tags.length === 0)
            return this.fullArticles;

        const articles = this.fullArticles.filter((article) => tags.every((tag) => article.tags.includes(tag)))
            .sort(sortInfunc || this.defaultSortInfunc);

        return articles;
    }

    public static getFullJournal() {
        return new Journal([]);
    }

    public static getArticleBySlug(slug: string): MyArticle | undefined {
        return this.fullArticles.find((article) => article.slug === slug) as MyArticle; 
    }

    private static defaultSortInfunc(a: MyArticle, b: MyArticle): number {
        if (a.order_index && b.order_index)
            return a.order_index - b.order_index;

        if (a.order_index)
            return 1;

        return a.created_date > b.created_date ? 1 : -1;
    }
}

