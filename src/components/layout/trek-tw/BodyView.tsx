import { formatDate } from "@/lib/utils/dateFormat";
import { classNameProps } from "@/types/props";

type BodyViewProps = {
  created_date: Date,
  modified_date?: Date,
  content: { html: string },
  wordCount: number
}
interface Props extends classNameProps {
  props: BodyViewProps
}

export function BobyView({ className: outerCss, props: { created_date, modified_date, content, wordCount } }: Props) {
  return (
    <article className={outerCss}>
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