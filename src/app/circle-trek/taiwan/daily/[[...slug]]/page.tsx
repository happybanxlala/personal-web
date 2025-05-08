// src/app/circle-trek/taiwan/daily/[[...slug]]/page.tsx
import TrekTwArticleView from "@/components/layout/trek-tw/TrekTwArticleView";

export default function DailyPage({ params }: { params: { slug: string[] } }) {
  return <TrekTwArticleView params={params} />;
}