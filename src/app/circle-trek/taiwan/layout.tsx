import TrekTwTabs from '@/components/layout/trek-tw/TrekTwTabs';
import { TAGS_TREK_TW } from '@/lib/constants';
import { TrekTwArticleProvider } from '@/lib/hooks/TrekTwArticleHook';
import { getAllArticles } from '@/types/article';
import { get } from 'http';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: '用腳畫圓圈 | 徒步環台',
    template: '%s | 用腳畫圓圈'
  },
  description: "「用腳」代表走路，「畫圓圈」代表環繞，拼起來就是走圈圈。再灑點力量、勇敢與堅定，就成為「徒步環島」啦！！"
}

export default function TrekTwLayout({children}: {children: React.ReactNode}) {
  const articles = getAllArticles(TAGS_TREK_TW);
  
  return (
    <TrekTwArticleProvider articles={articles}>
      <div className="w-full ">
        {/* <TrekTwTabs /> */}
        {children}
      </div>
    </TrekTwArticleProvider>
  );
}
