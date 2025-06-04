import { classNameProps } from "@/types/props";
import { useEffect, useState, useRef } from "react";

interface Props extends classNameProps {
  slug: string;
  speed?: number; // 可選：滾動速度 (px per interval)
  interval?: number; // 可選：間隔 (ms)
}

// DailyCarousel: 自訂走馬燈，支援滑入暫停與 hover 放大效果
export default function DailyCarousel({ className: outerCss, slug, speed = 1, interval = 16 }: Props) {
  const [albums, setAlbums] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);

  // 載入圖片清單
  useEffect(() => {
    fetch(`/assets/albums/circle-trek/taiwan/${slug}/albums.json`)
      .then(res => res.json())
      .then((data: string[]) => setAlbums(data));
  }, [slug]);

  // 走馬燈自動滾動
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    let rafId: number;
    let lastTime = performance.now();

    const step = (time: number) => {
      if (!pausedRef.current) {
        const delta = time - lastTime;
        el.scrollLeft += speed * (delta / interval);
        if (el.scrollLeft >= el.scrollWidth - el.clientWidth) {
          el.scrollLeft = 0;
        }
      }
      lastTime = time;
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [albums, speed, interval]);

  // 鼠標進入/離開控制暫停
  const handleMouseEnter = () => { pausedRef.current = true; };
  const handleMouseLeave = () => { pausedRef.current = false; };

  return (
    <div className={outerCss}>
      {/* <h2 className="px-5 text-lg font-medium">日誌相集</h2> */}
      <div
        ref={containerRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="flex overflow-hidden whitespace-nowrap space-x-2 px-5"
      >
        {albums.map((src) => (
          <div
            key={src}
            className="flex-shrink-0 transform transition-transform duration-300 hover:scale-105"
          >
            <img
              src={src}
              alt="Cover Image"
              className="h-40 w-auto object-cover rounded"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
