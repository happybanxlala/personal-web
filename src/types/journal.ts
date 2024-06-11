import { Article, allArticles } from "contentlayer/generated";

export class Journal{
    articles: Article[];
    count: number;
    tags: string[];

    constructor(tags: string[] = []) {
        this.articles = Journal.getArticles(tags) || [];
        this.count = this.articles.length;
        this.tags = tags;
    }

    get = (index: number) => this.articles[index];
    first = () => this.articles[0];
    last = () => this.articles[this.count - 1];
    findIndexBySlug = (slug: string) => this.articles.findIndex((article) => article.slug === slug);

    static getArticles(tags: string[], sortInfunc?: (a: Article, b: Article) => number): Article[] {
        if (tags.length === 0)
            return allArticles;

        const articles = allArticles.filter((article) => tags.every((tag) => article.tags.includes(tag)))
            .sort(sortInfunc || this.defaultSortInfunc);

        return articles;
    }

    static getFullJournal() {
        return new Journal([]);
    }

    static getArticleBySlug(slug: string): Article | undefined {
        return allArticles.find((article) => article.slug === slug); 
    }

    private static defaultSortInfunc(a: Article, b: Article): number {
        if (a.order_index && b.order_index)
            return a.order_index - b.order_index;

        if (a.order_index)
            return 1;

        return a.created_date > b.created_date ? 1 : -1;
    }
}

