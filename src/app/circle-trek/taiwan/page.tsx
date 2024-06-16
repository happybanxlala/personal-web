'use client';

import Image from "next/image";
import { ASSETS_PHOTO_NOT_FOUND } from '@/lib/constants';
import { useTrekTwArticle } from "@/lib/hooks/TrekTwArticleHook";
import ArticleHelper from "@/lib/ArticleHelper";
import { svgSourceDict } from "@/lib/svgSourceDict";
import { formatDate } from "@/lib/dateFormat";

interface classNameProps {
  className?: string
}

export default function TrekTwDaily() {
  const { article } = useTrekTwArticle();
  const { title, subtitle, attributes, coverImg, content } = article;
  const viewParams = ArticleHelper.ViewParams(article);

  const CoverImgView = () => {
    return (
      <div className="mx-auto w-[720px]">
        <Image
          src={coverImg || ASSETS_PHOTO_NOT_FOUND}
          alt={`Cover Image`}
          // sizes="srcset"
          // fill
          width={1280} height={960}
          className="rounded-lg"
        />
      </div>
    );
  }



  const AttributeBar = ({ className: outerCss = "" }: classNameProps) => {
    const list = ['出發點', '目的地', '落腳處', '里程', '天氣', '專輯'];
    const hideNamelist = ['天氣', '專輯']

    return (
      <div className={`${outerCss} flex px-3 border-l-[5px] border-gray-300`}>
        <div className="grid grid-cols-2 gap-x-24">
          {list.map(attr => {
            const { value, icon } = ArticleHelper.getAttr(article, attr);
            const isHideName = hideNamelist.includes(attr);
            return (
              <div key={attr} className="items-end">
                {icon && <Image className="inline-block mr-2" src={svgSourceDict[icon]} alt={attr} width={40} height={40} />}
                {isHideName || <span className="font-b">{attr}: </span>}
                <span>{value}</span>
              </div>
            );
          })
          }
        </div>

      </div>
    )
  }



  const BobyView = ({ className: outerCss = "" }: classNameProps) => {
    const wordCount = ArticleHelper.contentWordCount(article);
    return (
      <article className={`${outerCss} p-5 rounded-lg`}>
        <div className="mb-1 text-sm text-gray-500">
          發佈日期: {formatDate(article.created_date)}
        </div>
        <div className="prose" dangerouslySetInnerHTML={{ __html: content.html }} />
        <div className="mb-1 text-sm text-gray-500"> 字數: {wordCount} </div>
        {article.modified_date &&
          <div className="mb-1 text-sm text-gray-500">
            {`(修改日期: ${formatDate(article.modified_date)})`}
          </div>
        }
      </article>

    );
  }

  const HeaderBar = ({ className: outerCss = "" }: classNameProps) => {
    return (
      <div className={`${outerCss} flex flex-col items-start`}>
        <p className="mb-0 text-2xl font-normal text-gray-500">Day{article.id}</p>
        <p className="mb-3 text-4xl font-bold">{subtitle}</p>
        <p className="mb-2 text-xl font-normal text-gray-900">
          {`${viewParams['出發點']?.text}`}
          {'    --    '}
          {`${viewParams['目的地']?.text}`}
        </p>
        <p className="mb-5 text-sm font-normal text-gray-500 ">出發日期: {viewParams['出發日期']?.text}</p>
        {/* <hr className="mt-5 w-1/12" /> */}
      </div>
    );
  }

  return (
    <main className="mx-auto w-[740px]">
      <DemoButton className="fixed bottom-5 right-24" />

      <CoverImgView />
      {/* <LightTitleBar /> */}
      <div className="mx-auto py-5 bg-gray-100 bg-opacity-80">
        <hr className="mx-auto mb-3 w-[80%]" />
        <div className="sticky top-0 bg-gray-100">
          <HeaderBar className="ml-10" />
          <AttributeBar className="mx-10" />
        </div>

        <BobyView className="mx-10 my-5 bg-gray-200" />

      </div>
    </main>
  )
}

const DemoButton = ({ className: outerCss = "" }: classNameProps) => {
  const { index, setIndex, articles } = useTrekTwArticle();

  const handlePageChange = (action: string) => {
    const newIndex = {
      next: index + 1,
      prev: index - 1,
      first: 0,
      last: articles.count - 1,
    }[action] ?? (+action - 1); //dict

    if (newIndex >= 0 && newIndex < articles.count)
      setIndex(newIndex);
  };

  const inputCss = "px-2 w-15 border-2 rounded-md hover:border-gray-400"
  const buttonCss = "px-2 w-15 border-2 rounded-md hover:border-gray-400 hover:bg-gray-400 hover:ring hover:outline-2 hover:ring-4";

  return (

    <div className={`${outerCss} flex gap-2 my-1 p-2 bg-gray-100 border rounded-md items-center justify-end`}>
      <p>Demo: </p>
      <button className={buttonCss} onClick={() => handlePageChange('first')}>First</button>
      <button className={buttonCss} onClick={() => index > 0 && handlePageChange('prev')}>Prev</button>
      <input className={inputCss} type="number" value={index + 1} min={1} max={articles.count}
        onChange={(e) => handlePageChange(e.target.value)} />
      <button className={buttonCss} onClick={() => index < articles.count - 1 && handlePageChange('next')}>Next</button>
      <button className={buttonCss} onClick={() => handlePageChange('last')}>Last</button>

    </div>
  )
}

