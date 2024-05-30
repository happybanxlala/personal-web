import { Article } from "contentlayer/generated";
import { Dispatch, SetStateAction, createContext } from "react";

interface TrekTaiwanContextInterface {
    blog: Article,
    setBlog: Dispatch<SetStateAction<Article>>,
  }
  
export const TrekTaiwanBlogContext = createContext<TrekTaiwanContextInterface>({} as TrekTaiwanContextInterface);
  