'use client';

import { getArticlesFirst } from '@/lib/articleApi';
import { TAGS_TREK_TW } from '@/lib/constants';
import { TrekTaiwanBlogContext } from '@/lib/context';
import { useState } from 'react'

export default function TrekTwLayout({ children }: Readonly<{ children: React.ReactNode; }>) {
    const [blog, setBlog] = useState(getArticlesFirst(TAGS_TREK_TW));

    return (
        <TrekTaiwanBlogContext.Provider value={{ blog, setBlog }}>
            {children}
        </TrekTaiwanBlogContext.Provider>
    );
}
