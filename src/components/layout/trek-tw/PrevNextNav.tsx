import { classNameProps } from "@/types/props";
import clsx from "clsx";
import Link from "next/link";

type PrevNextNavProps = {
    prev? : { slug: string, title: string, subtitle?: string },
    next? : { slug: string, title: string, subtitle?: string },
    withSubtitle?: boolean
}

interface Props extends classNameProps {
    props : PrevNextNavProps,
}


export function PrevNextNav({ className: outerCss, props: { prev, next, withSubtitle = true } }: Props) {

    const prevTitle = prev?.title ?? "這是第一篇了";
    const nextTitle = next?.title ?? "己經是最後一篇了UwU";

return (
      <div className={outerCss}>
        <div className={`flex justify-between ${withSubtitle ? "items-start" : "items-center"}`}>
          <Link href={`/circle-trek/taiwan/daily/${prev?.slug}`}
            className={clsx(
              "group max-w-[50%] space-y-1 rounded-lg px-5 py-2 transition-colors hover:bg-gray-200 text-gray-700",
              // { "pointer-events-none text-gray-400 bg-gray-200": !prevArticle },
              { "invisible": !prev }
            )}
          >
            <p>
              {prev &&
                <span className="inline-block mr-2 transition-transform group-hover:-translate-x-2 motion-reduce:transform-none">
                  {"<-"}
                </span>
              }
              {prevTitle}
            </p>
            {withSubtitle && prev && <p className="italic text-sm text-gray-500">{prev.subtitle}</p>}
          </Link>

          <Link href={`/circle-trek/taiwan/daily/${next?.slug}`}
            className={clsx(
              "group max-w-[50%] text-right space-y-1 rounded-lg px-5 py-2 transition-colors hover:bg-gray-200 text-gray-700",
              // { "pointer-events-none text-gray-400 bg-gray-200": !nextArticle }
              { "invisible": !next }
            )}
          >
            <p>{nextTitle}
              {nextTitle &&
                <span className="inline-block ml-2 transition-transform group-hover:translate-x-2 motion-reduce:transform-none">
                  {"->"}
                </span>
              }
            </p>
            {withSubtitle && next && <p className="italic text-sm text-gray-500">{next.subtitle}</p>}
          </Link>

        </div>
      </div>

    );
}
