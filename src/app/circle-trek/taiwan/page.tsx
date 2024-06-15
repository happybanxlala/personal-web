'use client';

import Image from "next/image";
import { ASSETS_PHOTO_NOT_FOUND } from '@/lib/constants';
import { useTrekTwArticle } from "@/lib/hooks/TrekTwArticleHook";
import ArticleHelper from "@/lib/ArticleHelper";
import { svgSourceDict } from "@/lib/svgSourceDict";

interface classNameProps {
  className?: string
}

export default function TrekTwDaily() {
  const { article } = useTrekTwArticle();
  const { title, subtitle, attributes, coverImg, content } = article;
  const viewParams = ArticleHelper.ViewParams(article);

  const CoverImgView = () => {
    return (
      <div className="relative mx-auto w-[80%] h-[600px]">
        <Image
          src={coverImg || ASSETS_PHOTO_NOT_FOUND}
          alt={`Cover Image`}
          sizes="srcset"
          fill
          className="shadow-lg object-cover"
        />
      </div>
    );
  }

  const LightTitleBar = () => {
    return (
      <div className="flex flex-col my-8 items-center">
        <hr className="m-5 w-1/12" />
        <h1 className="mb-3 text-5xl font-bold">{subtitle}</h1>
        <p className="mb-10 text-3xl font-normal text-gray-500">Day{article.id}</p>
        <p className="mb-2 text-xl font-normal text-gray-900">
          {`${viewParams['出發點']?.text}`}
          {'    --    '}
          {`${viewParams['目的地']?.text}`}
        </p>
        <p className="mb-2 text-sm font-normal text-gray-500 ">出發日期: {viewParams['出發日期']?.text}</p>
        <hr className="mt-5 w-1/12" />
      </div>
    );
  }

  const AttributeBar = () => {
    const list = ['出發點', '目的地', '落腳處', '里程', '天氣', '專輯'];
    const hideNamelist = ['天氣', '專輯']

    return (
      <div className="px-5 mb-5 grid grid-cols-2">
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
    )
  }

  const AlbumView = () => {
    return (
      // TODO: Parallel Router for Image
      <div className="px-20 pt-10 pb-20 bg-gray-800 ">
        <Image
          src={coverImg || ASSETS_PHOTO_NOT_FOUND}
          alt={`Cover Image for ${title}`}
          className="w-full shadow-sm rounded-lg"
          width={400}
          height={100}
        />
      </div>
    )
  }

  const BobyView = ({ className: outerCss = "" }: classNameProps) => {
    return (
      <article className={`${outerCss} prose p-5 overflow-y-auto`}>
        <div className="" dangerouslySetInnerHTML={{ __html: content.html }} />
      </article>

    );
  }

  return (
    <main className="px-10">
      <DemoButton className="fixed bottom-5 right-24" />
      <CoverImgView />
      <LightTitleBar />
      <div className="flex h-[95vh]">
        <div className="w-[3/7]">
          <AttributeBar />
          <BobyView className="h-[80vh] bg-gray-100 rounded-lg"/>

        </div>
        <div className="flex-1 w-[4/7]">
          <AlbumView />
        </div>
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

