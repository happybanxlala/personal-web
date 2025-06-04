import { MyLightbox } from "@/components/ui/myLightbox";
import { classNameProps } from "@/types/props"
import { useEffect, useState } from "react";

interface Props extends classNameProps {
  slug: string
};

export const DailyGallery = ({ className: outerCss, slug }: Props) => {
  const [albums, setAlbums] = useState([]);

  useEffect(() => {
    // fetch(`/api/albums/circle-trek/taiwan/${slug}`) //請求 API 獲取圖片列表
    fetch(`/assets/albums/circle-trek/taiwan/${slug}/albums.json`) //read JSON 
      .then((res) => res.json())
      .then((data) => setAlbums(data));
  }, [slug]);

  return (
    <aside className={outerCss}>
      <h2 className="px-5 text-lg font-medium">日誌相集</h2>
      <MyLightbox className="grid grid-cols-1 gap-2 px-5"
        height={60}
        images={albums.map((img: string) => (
          {
            src: img,
            alt: `Cover Image`,
          }
        ))
        } />
    </aside>
  )
}