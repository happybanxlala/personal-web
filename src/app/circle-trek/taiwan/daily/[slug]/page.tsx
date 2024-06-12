'use client';

import { useEffect, useMemo } from 'react'
import { useRouter } from "next/navigation";
import { TAGS_TREK_TW } from '@/lib/constants';
import { useTrekTwArticle } from '@/lib/hooks/TrekTwArticleHook';

type Params = {
  params: { slug: string;};
};

export default function TrekTwDailySlug({ params }: Params) {
  const { article, setArticle, index, articles} = useTrekTwArticle();

  const router = useRouter();

  useEffect(() => {
    const article = articles.findBySlug(params.slug);
    if (article)
      setArticle(article);
    else
      router.push('/circle-trek/taiwan');

  }, []);

  useEffect(() => {
    router.push('/circle-trek/taiwan');
  }, [article]);

  return null;
}
