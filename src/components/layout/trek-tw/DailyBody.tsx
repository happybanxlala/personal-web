import { formatDate } from "@/lib/utils/dateFormat";
import { classNameProps } from "@/types/props";
import Image from "next/image";
import DailyPrevNext from "./DailyPrevNext";

type BodyViewProps = {
  title: string,
  subtitle?: string,
  created_date: Date,
  modified_date?: Date,
  content: { html: string },
  wordCount: number
}
interface Props extends classNameProps {
  props: BodyViewProps
}

export default function DailyBody({ className: outerCss, props }: Props) {
  const { title, subtitle, created_date, modified_date, content, wordCount } = props;
  const day = title.split(' ')[0];

  const CoverImage = () => {
    return (
      <div className="mx-auto w-[95%]">
        <Image
          src={`/assets/albums/circle-trek/taiwan/day2/IMG_0154.JPG`}
          alt={`Cover Image`}
          width={1280} height={960}
        />
      </div>
    );
  }

  return (
    <article className={outerCss} >
      <DailyPrevNext withSubtitle={false} />
      <hr className="mx-10 my-2 border-gray-300" />

      <CoverImage />

      <div className="p-5 w-full "/>

      <div className="hidden sm:block sm:text-2xl px-2 text-gray-500">#{day}</div>
      <div className="text-2xl sm:text-4xl font-bold">
        {subtitle ?? title.replace(day, '')}
        <span className="sm:hidden text-lg text-gray-500 font-normal">{` #${day}`}</span>
      </div>

      <hr className="mx-5 md:mx-10 my-4 border-gray-300" />

      <div className="p-5 rounded-lg">
        <div className="mb-2 text-right text-sm italic text-gray-500">
          發佈日期: {formatDate(created_date.toISOString())}
        </div>
        <div className="prose" dangerouslySetInnerHTML={{ __html: content.html }} />

        <br /><br />
        <div className="mb-1 text-right text-sm italic text-gray-500"> 字數: {wordCount} </div>
        {modified_date &&
          <div className="mb-1 text-right text-sm italic text-gray-500">
            {`(修改日期: ${formatDate(modified_date?.toISOString() || '')})`}
          </div>
        }
      </div>
    </article>

  );
}