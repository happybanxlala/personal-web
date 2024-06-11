import { Article, Attribute, Markdown } from "contentlayer/generated";
import { RawDocumentData } from "contentlayer/source-files";

export class MyArticle implements Article {
  _id: string;
  _raw: RawDocumentData;
  type: "Article";
  id: number;
  title: string;
  author?: string;
  attributes: Attribute[];
  coverImg?: string;
  description: string;
  meta_description: string;
  tags: string[];
  created_date: string;
  modified_date?: string;
  order_index?: number;
  slug: string;
  content: Markdown;
  url: string;

  constructor({_id, _raw, type, id, title, author, attributes, coverImg, description, meta_description, tags, created_date, modified_date, order_index, slug, content, url}: Article) {
    this._id = _id;
    this._raw = _raw;
    this.type = type;
    this.id = id;
    this.title = title;
    this.author = author;
    this.attributes = attributes;
    this.coverImg = coverImg;
    this.description = description;
    this.meta_description = meta_description;
    this.tags = tags;
    this.created_date = created_date;
    this.modified_date = modified_date;
    this.order_index = order_index;
    this.slug = slug;
    this.content = content;
    this.url = url;
    
  }

  public getAttrValue(key: string){
    const attr = this.attributes.find((i) => i.key === key);
    return attr?.date ?? attr?.value;
  }
}
