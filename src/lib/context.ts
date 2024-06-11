import { Dispatch, SetStateAction, createContext } from "react";

interface TrekTaiwanContextInterface {
    page: number,
    setPage: Dispatch<SetStateAction<number>>,
  }
  
export const TrekTaiwanBlogContext = createContext<TrekTaiwanContextInterface>({} as TrekTaiwanContextInterface);
  