'use client';

import Image from "next/image";
import { ASSETS_PHOTO_NOT_FOUND } from '@/lib/constants';
import { useTrekTwArticle } from "@/lib/hooks/TrekTwArticleHook";
import ArticleHelper from "@/lib/ArticleHelper";
import { svgSourceDict } from "@/lib/svgSourceDict";
import { formatDate } from "@/lib/dateFormat";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

interface classNameProps {
  className?: string
}

export default function TrekTwDailySlug({params}: { params: { slug: string[] } }) {
  const { setIndex, articles } = useTrekTwArticle();

  const index = params.slug ? articles.findIndexBySlug(params.slug[0]) : 0;
  const article = articles.get(index);
  const { title, subtitle, coverImg, content } = article;
  const viewParams = ArticleHelper.ViewParams(article);

  useEffect(() => setIndex(index), []);

  const CoverImgView = () => {
    return (
      <div className="mx-auto">
        <Image
          src={coverImg || ASSETS_PHOTO_NOT_FOUND}
          alt={`Cover Image`}
          width={1280} height={960}
          className="rounded-lg"
        />
      </div>
    );
  }

  const AttrVertView = ({ keyname, text, icon }: {
    keyname: string, text?: string, icon?: string
  }) => {
    return (
      <div className="flex items-center">
        {icon && <Image src={svgSourceDict[icon]} alt={keyname} width={25} height={25} />}
        <div className="ml-1 text-md text-gray-700">{text}</div>
      </div>
    );
  }


  const AttrHoriView = ({ keyname, text, icon }: {
    keyname: string, text?: string, icon?: string
  }) => {
    return (
      <div className="flex flex-col items-center">
        <Image src={svgSourceDict[icon ?? '']} alt={keyname} width={35} height={35} />
        <div className="text-sm">{text}</div>
      </div>
    );
  }

  const AttrsHoriBar = ({ className: outerCss = "" }: classNameProps) => {
    const viewList = viewParams['休息天'] ? ['里程', '天氣', '專輯'] : ['里程', '天氣', '落腳處', '專輯'];

    // TODO: remark alt
    return (
      <div className={`${outerCss} flex ml-2 mt-5 space-x-6 justify-start sm:justify-end`}>
        {viewList.map(attr => {

          const { text, icon } = viewParams[attr] ?? {};
          return (
            text && <AttrHoriView key={attr} keyname={attr} text={text} icon={icon} />
          );
        })}
      </div>
    )
  }


  const HeaderBar = ({ className: outerCss = "" }: classNameProps) => {
    const { text: rText } = viewParams['休息天'] ?? {};
    const day = title.split(' ')[0];
    return (
      <div className={`${outerCss}`}>
        <div className="text-2xl px-2 text-gray-500">#{day}</div>
        <div className="text-4xl font-bold">{subtitle ?? title.replace(day, '')}</div>

        <div className="mt-10 flex flex-wrap">
          <div className="flex-none flex flex-col justify-end">
            <div className="text-md font-normal text-gray-700 ">
              {rText ? `休息天: ` :`出發日期: `}
              <span className="text-md font-medium">{rText ?? viewParams['出發日期'].text}</span>
            </div>
            <div className="mt-1 flex pl-3 pr-4 py-1 space-x-2 text-gray-900 rounded-lg bg-gray-300">
              {
                rText ? (() => {
                  const { text: sText, icon: sIcon } = viewParams['落腳處'] ?? {};
                  return (
                    <AttrVertView keyname={'落腳點'} text={sText} icon={sIcon} />
                  )
                })() :
                  (() => {
                    const { text: spText, icon: spIcon } = viewParams['出發點'] ?? {};
                    const { text: epText, icon: epIcon } = viewParams['目的地'] ?? {};
                    return (
                      <>
                        <AttrVertView keyname={'出發點'} text={spText} icon={spIcon} />
                        <div>{'=>'}</div>
                        <AttrVertView keyname={'目的地'} text={epText} icon={epIcon} />
                      </>
                    )
                  })()
              }
            </div>
          </div>
          
          <AttrsHoriBar className="flex-auto mt-2" />

        </div>
      </div>

    );
  }


  const BobyView = ({ className: outerCss = "" }: classNameProps) => {
    const wordCount = ArticleHelper.contentWordCount(article);
    return (
      <article className={`${outerCss} p-5 rounded-lg`}>
        <div className="mb-2 text-right text-sm italic text-gray-500">
          發佈日期: {formatDate(article.created_date)}
        </div>
        <div className="prose" dangerouslySetInnerHTML={{ __html: content.html }} />

        <br /><br />
        <div className="mb-1 text-right text-sm italic text-gray-500"> 字數: {wordCount} </div>
        {article.modified_date &&
          <div className="mb-1 text-right text-sm italic text-gray-500">
            {`(修改日期: ${formatDate(article.modified_date)})`}
          </div>
        }
      </article>

    );
  }

  return (
    <main className="mx-auto md:w-[740px]">
      <DemoButton className="fixed bottom-5 right-24 z-10" />
      <CoverImgView />
      <div className="mx-auto bg-gray-100">
        <hr className="mx-auto w-[80%]" />
        <HeaderBar className="sticky top-0 px-5 md:px-10 py-5 bg-gray-100 border-b" />
        <BobyView className="mx-5 md:mx-10 my-5" />
      </div>
    </main>
  )
}

const DemoButton = ({ className: outerCss = "" }: classNameProps) => {
  const { index, setIndex, articles } = useTrekTwArticle();
  const router = useRouter();

  const handlePageChange = (action: string) => {
    const newIndex = {
      next: index + 1,
      prev: index - 1,
      first: 0,
      last: articles.count - 1,
    }[action] ?? (+action - 1); //dict

    if (newIndex >= 0 && newIndex < articles.count)
      // setIndex(newIndex);
      router.push(`/circle-trek/taiwan/daily/${articles.get(newIndex).slug}`);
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
