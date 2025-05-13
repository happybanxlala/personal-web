import { Article} from './article'

export default class ArticleList {
  articles: Article[];
  count: number;
  tags: string[];

  constructor(tags: string[] = [], articles: Article[] = []) {
    this.tags = tags;
    this.articles = articles;
    this.count = this.articles.length;
  }

  get = (idx: number) => this.articles[idx];
  first = () => this.articles[0];
  last = () => this.articles[this.count - 1];

  findBySlug = (slug: string) =>
    this.articles.find((a) => a.slug === slug);

  findIndexBySlug = (slug: string) =>
    this.articles.findIndex((a) => a.slug === slug)

  filterByTags = (tags: string[]): ArticleList => {
    const filteredArticles = this.articles.filter((article) =>
      tags.every((tag) => article.tags.includes(tag))  
  );
    return new ArticleList(tags, filteredArticles);
  }
}
