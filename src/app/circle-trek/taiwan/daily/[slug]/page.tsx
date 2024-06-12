'use client';

import { TrekTaiwanBlogContext } from '@/lib/context';
import { useContext, useEffect, useMemo } from 'react'
import { useRouter } from "next/navigation";
import { ArticleList } from '@/types/ArticleList';
import { TAGS_TREK_TW } from '@/lib/constants';

type Params = {
  params: { slug: string;};
};

export default function TrekTwDailySlug({ params }: Params) {
  const { page, setPage } = useContext(TrekTaiwanBlogContext);
  const articles = useMemo(() => new ArticleList(TAGS_TREK_TW), []);

  const router = useRouter();

  useEffect(() => {
    const newPage = articles.findIndexBySlug(params.slug);
    if (newPage >= 0)
      setPage(newPage);
    else
      router.push('/circle-trek/taiwan');

  }, []);

  useEffect(() => {
    router.push('/circle-trek/taiwan');
  }, [page]);

  return null;
}
