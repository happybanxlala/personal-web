export type Article = {
    id: number;
    title: string;
    author?: string;
    coverImg?: string;
    content: string;
    attributes: ArticleAttribute[];
    description: string;
    meta_description: string;
    topic_id: number;
    created_date: string;
    modified_date?: string;
    slug: string;
}

export type ArticleAttribute = {
    key: string;
    content: string;
}
