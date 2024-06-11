'use client';

import { TrekTaiwanBlogContext } from '@/lib/context';
import { useContext, useEffect } from 'react'
import { getArticles } from '@/lib/articleApi';
import { TAGS_TREK_TW } from '@/lib/constants';
import { useRouter } from "next/navigation";


type Params = {
  params: { slug: string;};
};

export default function TrekTwDailySlug({ params }: Params) {
  const { blog, setBlog } = useContext(TrekTaiwanBlogContext);
  const router = useRouter();

  useEffect(() => {
    const article = getArticles(TAGS_TREK_TW).find(article => article.slug === params.slug);
    if (article)
      setBlog(article);
    else
      router.push('/circle-trek/taiwan');

  }, []);

  useEffect(() => {
    router.push('/circle-trek/taiwan');
  }, [blog]);

  return null;
}
