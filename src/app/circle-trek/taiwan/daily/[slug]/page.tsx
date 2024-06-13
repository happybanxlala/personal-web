/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { useEffect, useMemo } from 'react'
import { useRouter } from "next/navigation";
import { useTrekTwArticle } from '@/lib/hooks/TrekTwArticleHook';

type Params = {
  params: { slug: string;};
};

// FIXME: router push to redirect to the same page is bad practice
export default function TrekTwDailySlug({ params }: Params) {
  const { setIndex, articles} = useTrekTwArticle();

  const router = useRouter();
  useEffect(() => {
    const index = articles.findIndexBySlug(params.slug);

    if (index >= 0)
      setIndex(index);
    
    router.push('/circle-trek/taiwan');

  }, []);

  return null;
}
