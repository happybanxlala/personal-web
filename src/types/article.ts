import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import rehypeStringify from "rehype-stringify";

export class Frontmatter {
  id: number;
  title: string;
  subtitle?: string;
  author?: string;
  category?: string; // TODO
  status: string;
  attributes: Attribute[];
  og_image?: string;
  description: string;
  meta_title?: string;
  meta_description?: string;
  tags: string[];
  created_date: Date;
  modified_date?: Date;
  order_index?: number;
  series?: number; // TODO
  slug: string;
  prequel?: string; // TODO
  sequel?: string; // TODO
  is_featured: boolean;

  constructor(data: Partial<Frontmatter> = {}) {
    this.id = -1;
    this.title = '';
    this.status = 'published';
    this.attributes = [];
    this.description = '';
    this.tags = [];
    this.created_date = new Date();
    this.slug = '';
    this.is_featured = false;

    Object.assign(this, data);
  }
}

export interface Attribute {
  key: string;
  value: string | number;
  date?: Date;
  unit?: string;
  icon?: string;
  remark?: string;
}

export interface Article extends Frontmatter {
  slug: string;
  content: string;
  html: string;
}

const ARTICLES_DIR = path.join(process.cwd(), "public/assets/articles/circle-trek/taiwan/");

/** 讀所有 .md 檔名 */
export function getArticleSlugs(): string[] {
  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}

/** 根據 slug 讀 raw Markdown & frontmatter + 轉 HTML */
export function getArticleBySlug(slug: string): Article {
  const fullPath = path.join(ARTICLES_DIR, `${slug}.md`);
  const raw = fs.readFileSync(fullPath, "utf-8");

  const { data, content } = matter(raw);

  const frontmatter = new Frontmatter(data);

  const html = String(
    unified()
      .use(remarkParse)
      .use(remarkRehype)
      .use(rehypeStringify)
      .processSync(content)
  );
  return {
    content,
    html,
    ...frontmatter,
  };
}

/** 讀全部文章（可加上 tag 篩選、排序） */
export function getAllArticles(
    tags: string[] = [],
    sortInfunc?: (a: Article, b: Article) => number
): Article[] {
  console.log("getAllArticles", tags);
  const slugs = getArticleSlugs();
  let articles = slugs.map((s) => getArticleBySlug(s));
  if (tags.length) {
    articles = articles.filter((a) => tags.every((t) => a.tags.includes(t)));
  }
  
  articles.sort(sortInfunc || ((a, b) => {
    // FIXME
    if (a.order_index && b.order_index) return a.order_index - b.order_index;
    
    if (a.order_index) return 1;

    return a.created_date > b.created_date ? 1 : -1;
  }));

  return articles;
}
