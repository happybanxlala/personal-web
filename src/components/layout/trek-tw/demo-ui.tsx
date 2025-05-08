import { useTrekTwArticle } from "@/lib/hooks/TrekTwArticleHook";
import { classNameProps } from "@/types/props";
import { useRouter } from "next/navigation";

export function DemoButton({ className: outerCss = "" }: classNameProps) {
  const { index, articles } = useTrekTwArticle();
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
      router.push(`/circle-trek/taiwan/daily/${articles.getAtIndex(newIndex).slug}`);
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
