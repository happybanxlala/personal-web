import { TAGS_TREK_TW_C1, TAGS_TREK_TW_C2, TAGS_TREK_TW_C3, TAGS_TREK_TW_C4 } from '@/lib/constants';
import { useTrekTwArticle } from '@/lib/hooks/provider/TrekTwArticleHook'
import clsx from 'clsx';
import Link from 'next/link';
import { classNameProps } from '@/types/props';
import { forwardRef } from 'react';

function DaliyNavImpl(
  { className: outerCss }: classNameProps,
  ref: React.Ref<HTMLDivElement>
) {const { article: currArticle, articles } = useTrekTwArticle();
  const articleChapters = [
    { chapter: articles.filterByTags(TAGS_TREK_TW_C1), title: '初心躍動－北宜篇' },
    { chapter: articles.filterByTags(TAGS_TREK_TW_C2), title: '獨處尋路－花東篇' },
    { chapter: articles.filterByTags(TAGS_TREK_TW_C3), title: '甜苦共味－東屏篇' },
    { chapter: articles.filterByTags(TAGS_TREK_TW_C4), title: '歸心似箭－南中篇' },
  ]

  // const [isDisplaySvg, setIsDisplaySvg] = useState(false)

  return (
    <nav className={outerCss} ref={ref}>
      <div className='bg-gray-100 border rounded-md'>

        {/* TODO: svg map */}
        {/* <button className="m-2 px-3 py-1 rounded-lg bg-gray-300"
        onClick={() => setIsDisplaySvg(!isDisplaySvg)}>
        看看小地圖
        </button>
        {isDisplaySvg &&
        <div className="fixed z-30 left-[17rem] w-[600px] bg-white border-gray-200 border-4">
        <TrekTwMapSvg />
        </div>
        } */}

        <ul className="pl-4 pt-4">
          {articleChapters.map(({ chapter, title }) => (
            <li key={title} className="mb-8">
              <h5 className="mb-3 font-semibold text-slate-900">{title}</h5>
              <ul className="space-y-2 border-l border-slate-100">
                {chapter.articles.map(({ title, slug }) => {
                  const isTarget = slug === currArticle?.slug;
                  return (<li key={slug} data-active={isTarget}>
                    <Link className={
                      clsx("block pl-4 -ml-px border-l-2 border-transparent hover:border-slate-400 text-slate-700 hover:text-slate-900",
                        isTarget && "border-slate-400 text-slate-900 font-bold bg-gray-300"
                      )}
                      href={`/circle-trek/taiwan/daily/${slug}`} scroll={false}
                    >
                      {title}
                    </Link>
                  </li>
                  )
                })}

              </ul>

            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
const DailyNav = forwardRef<HTMLDivElement, classNameProps>(DaliyNavImpl);
export default DailyNav;