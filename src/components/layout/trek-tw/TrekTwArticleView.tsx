/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import Image from "next/image";
import { ASSETS_PHOTO_NOT_FOUND } from '@/lib/constants';
import { useTrekTwArticle } from "@/lib/hooks/TrekTwArticleHook";
import ArticleHelper from "@/lib/ArticleHelper";
import { svgSourceDict } from "@/lib/svgSourceDict";
import { formatDate } from "@/lib/dateFormat";
import { useEffect } from "react";
import NotFound from "@/app/not-found";
import Link from "next/link";
import clsx from "clsx";
import MySwiper from "@/components/ui/MySwiper";

interface classNameProps {
  className?: string
}

export default function TrekTwArticleView({ params }: { params: { slug: string[] } }) {
  const { setIndex, articles } = useTrekTwArticle();
  
  const index = params.slug ? articles.findIndexBySlug(params.slug[0]) : 0;
  useEffect(() => setIndex(index), []);

  if (index < 0)
    return NotFound();
  const article = articles.get(index);
  const { title, subtitle, coverImg, content } = article;
  const viewParams = ArticleHelper.viewParams(article);

  // TODO Params HashTag #

  const CoverImgView = () => {
    return (
      <div className="mx-auto">
        <Image
          src={coverImg || ASSETS_PHOTO_NOT_FOUND}
          alt={`Cover Image`}
          width={1280} height={960}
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
        <div className="ml-1 text-gray-700">{text}</div>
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
    const { text: sText, icon: sIcon } = viewParams['落腳處'] ?? {};
    const { text: spText, icon: spIcon } = viewParams['出發點'] ?? {};
    const { text: epText, icon: epIcon } = viewParams['目的地'] ?? {};

    const day = title.split(' ')[0];
    return (
      <div className={`${outerCss}`}>
        <div className="hidden sm:block sm:text-2xl px-2 text-gray-500">#{day}</div>
        <div className="text-2xl sm:text-4xl font-bold">
          {subtitle ?? title.replace(day, '')}
          <span className="sm:hidden text-lg text-gray-500 font-normal">{` #${day}`}</span>
        </div>

        <div className="mt-2 md:mt-10 flex flex-wrap">
          <div className="flex-none flex flex-col justify-end">
            <div className="font-normal text-gray-700 ">
              {rText ? `休息天: ` : `出發日期: `}
              <span className="font-medium">{rText ?? viewParams['出發日期'].text}</span>
            </div>
            <div className="mt-1 flex pl-3 pr-4 py-1 space-x-2 text-gray-900 rounded-lg bg-gray-300">
              {
                rText ?
                  <AttrVertView keyname={'落腳點'} text={sText} icon={sIcon} /> :
                  <>
                    <AttrVertView keyname={'出發點'} text={spText} icon={spIcon} />
                    <div>{'->'}</div>
                    <AttrVertView keyname={'目的地'} text={epText} icon={epIcon} />
                  </>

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

  const PageNavHeader = ({ className: outerCss = "" }: classNameProps) => {
    const prevArticle = articles.get(index - 1);
    const nextArticle = articles.get(index + 1);

    const prevTitle = prevArticle?.title ?? "這是第一篇了";
    const nextTitle = nextArticle?.title ?? "己經是最後一篇了UwU";

    return (
      <footer className={`${outerCss}`}>

        <div className="flex py-1 justify-between items-center">

          <Link href={`/circle-trek/taiwan/daily/${prevArticle?.slug}`}
            className={clsx(
              "group max-w-[50%] space-y-1 rounded-lg px-5 py-2 transition-colors hover:bg-gray-200 text-gray-700",
              { "pointer-events-none text-gray-400 bg-gray-100": !prevArticle },
            )}
          >
            <p>
              {prevArticle &&
                <span className="inline-block mr-2 transition-transform group-hover:-translate-x-2 motion-reduce:transform-none">
                  {"<-"}
                </span>
              }
              {prevTitle}
            </p>

          </Link>

          <Link href={`/circle-trek/taiwan/daily/${nextArticle?.slug}`}
            className={clsx(
              "group max-w-[50%] text-right space-y-1 rounded-lg px-5 py-2 transition-colors hover:bg-gray-200 text-gray-700",
              { "pointer-events-none text-gray-400 bg-gray-100": !nextArticle }
            )}
          >
            <p>{nextTitle}
              {nextArticle &&
                <span className="inline-block ml-2 transition-transform group-hover:translate-x-2 motion-reduce:transform-none">
                  {"->"}
                </span>
              }
            </p>
          </Link>

        </div>
      </footer>
    )
  }

  const PageNavFooter = ({ className: outerCss = "" }: classNameProps) => {
    const prevArticle = articles.get(index - 1);
    const nextArticle = articles.get(index + 1);

    const prevTitle = prevArticle?.title ?? "這是第一篇了";
    const nextTitle = nextArticle?.title ?? "己經是最後一篇了UwU";

    return (
      <footer className={`${outerCss} pb-10`}>
        <hr className="mx-auto py-1 border-gray-300" />
        <div className="flex justify-between items-start">

          <Link href={`/circle-trek/taiwan/daily/${prevArticle?.slug}`}
            className={clsx(
              "group max-w-[50%] space-y-1 rounded-lg px-5 py-2 transition-colors hover:bg-gray-200 text-gray-700",
              { "pointer-events-none text-gray-400 bg-gray-200": !prevArticle },
            )}
          >
            <p>
              {prevArticle &&
                <span className="inline-block mr-2 transition-transform group-hover:-translate-x-2 motion-reduce:transform-none">
                  {"<-"}
                </span>
              }
              {prevTitle}
            </p>
            {prevArticle && <p className="italic text-sm text-gray-500">{prevArticle.subtitle}</p>}
          </Link>

          <Link href={`/circle-trek/taiwan/daily/${nextArticle?.slug}`}
            className={clsx(
              "group max-w-[50%] text-right space-y-1 rounded-lg px-5 py-2 transition-colors hover:bg-gray-200 text-gray-700",
              { "pointer-events-none text-gray-400 bg-gray-200": !nextArticle }
            )}
          >
            <p>{nextTitle}
              {nextTitle &&
                <span className="inline-block ml-2 transition-transform group-hover:translate-x-2 motion-reduce:transform-none">
                  {"->"}
                </span>
              }
            </p>
            {nextArticle && <p className="italic text-sm text-gray-500">{nextArticle.subtitle}</p>}
          </Link>

        </div>
      </footer>
    )
  }



  return (
    <main className="mx-auto md:w-[740px]">
      {/* <DemoButton className="fixed bottom-5 right-24 z-10" /> */}
      <PageNavHeader className="mx-1" />
      {/* <CoverImgView /> */}
      <MySwiper/>
      <div className="mx-auto bg-gray-100">
        {/* <hr className="mx-auto w-[80%]" /> */}
        <HeaderBar className="sticky z-10 top-0 px-5 md:px-10 py-5 bg-gray-100 border-b" />
        <BobyView className="mx-5 md:mx-10 my-5" />
        <PageNavFooter className="mx-5 md:mx-10" />
      </div>
    </main>
  )
}

