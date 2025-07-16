import { useTrekTwArticle } from "@/lib/hooks/provider/TrekTwArticleHook";
import { classNameProps } from "@/types/props";
import clsx from "clsx";
import Link from "next/link";

interface Props extends classNameProps {
  withSubtitle?: boolean
}

export default function DailyPrevNext({ className: outerCss, withSubtitle = true }: Props) {
  const { index, articles } = useTrekTwArticle();

  const prevArticle = articles.get(index - 1);
  const nextArticle = articles.get(index + 1);

  const prevTitle = prevArticle?.title ?? "這是第一篇了";
  const nextTitle = nextArticle?.title ?? "己經是最後一篇了UwU";

  return (
    <div className={outerCss}>
      <div className={`flex justify-between ${withSubtitle ? "items-start" : "items-center"}`}>
        <Link href={`/circle-trek/taiwan/daily/${prevArticle?.slug}`}
          className={clsx(
            "group max-w-[50%] space-y-1 rounded-lg px-5 py-2 transition-colors hover:bg-gray-200 text-gray-700",
            // { "pointer-events-none text-gray-400 bg-gray-200": !prevArticle },
            { "invisible": !prevArticle }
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
          {withSubtitle && prevArticle && <p className="italic text-sm text-gray-500">{prevArticle.subtitle}</p>}
        </Link>

        <Link href={`/circle-trek/taiwan/daily/${nextArticle?.slug}`}
          className={clsx(
            "group max-w-[50%] text-right space-y-1 rounded-lg px-5 py-2 transition-colors hover:bg-gray-200 text-gray-700",
            // { "pointer-events-none text-gray-400 bg-gray-200": !nextArticle }
            { "invisible": !nextArticle }
          )}
        >
          <p>{nextTitle}
            {nextTitle &&
              <span className="inline-block ml-2 transition-transform group-hover:translate-x-2 motion-reduce:transform-none">
                {"->"}
              </span>
            }
          </p>
          {withSubtitle && nextArticle && <p className="italic text-sm text-gray-500">{nextArticle.subtitle}</p>}
        </Link>

      </div>
    </div>

  );
}