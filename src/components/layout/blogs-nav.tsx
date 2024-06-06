import { getArticles } from "@/lib/articleApi";
import { TrekTaiwanBlogContext } from "@/lib/context";
import clsx from "clsx";
import { Article } from "contentlayer/generated";
import { useContext, useEffect } from "react";

type Props = {
    tags: string[];
}

export default function BlogsNav({ tags }: Props) {
    const blogs = getArticles(tags);
    const { blog, setBlog } = useContext(TrekTaiwanBlogContext);

    let stripe: boolean = false;

    const click = (target: Article) => {
        setBlog(target);
    }
    
    return <nav className="flex-none z-20 w-[16rem] max-h-[87vh] overflow-y-auto">
        {
            blogs.length != 0 &&
                blogs.map(i => {
                    stripe = !stripe;
                    return (
                        <div key={i.slug}
                            className={clsx(
                                'p-2 hover:underline',
                                i.slug === blog.slug ? 'bg-gray-600 text-white' :
                                    stripe ? 'bg-gray-400' : 'bg-gray-300'
                            )}
                            onClick={() => click(i)}
                        >
                            <p className="pl-5">{i.title}</p>
                        </div>
                    )
                }
                )
        }
    </nav>;
}
