import { TrekTaiwanBlogContext } from "@/app/circle-trek/taiwan2/page";
import { useContext, useEffect, useState } from "react";
import CoverImage from "../ui/cover-image";
import Link from "next/link";
import { getUser } from "@/lib/userApi";
import User from "@/types/user";
import ArticlePreview from "./articles-page/article-preview";

export default function TrekArticleView() {
  const {blog} = useContext(TrekTaiwanBlogContext)

  useEffect(() => {}, [blog]);

  return (
    <article>
      <ArticlePreview
        key={blog.id}
        title={blog.title}
        topic_id={blog.topic_id}
        coverImage={blog.coverImg}
        date={blog.modified_date ?? blog.created_date}
        author={blog.author}
        slug={blog.slug}
        excerpt={blog.description}></ArticlePreview>
      <div>
      </div>
      <section></section>
    </article>
  );
}
