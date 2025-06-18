import { classNameProps } from "@/types/props";
import { useCallback, useEffect, useState } from "react";
import Image from 'next/image';

import useEmblaCarousel, { UseEmblaCarouselType } from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import { PrevButton, NextButton, usePrevNextButtons, } from "./EmblaCarouselArrowButtons";

interface Props extends classNameProps {
  slug: string;
}

// DailyCarousel: 使用 Embla Carousel

export default function DailyCarousel({ className: outerCss, slug }: Props) {
  const [albums, setAlbums] = useState<string[]>([]);

  useEffect(() => {
    fetch(`/assets/albums/circle-trek/taiwan/${slug}/albums.json`)
      .then((res) => res.json())
      .then((data: string[]) => setAlbums(data));
  }, [slug]);

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' }, [
    AutoScroll({ playOnInit: true, speed: 0.5 }),
  ]);

  // Embla Carousel 的狀態和控制
  const [isPlaying, setIsPlaying] = useState(true);

  const {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick,
  } = usePrevNextButtons(emblaApi as UseEmblaCarouselType | undefined);

  const toggleAutoplay = useCallback(() => {
    const autoScroll = emblaApi?.plugins()?.autoScroll;
    if (!autoScroll) return;

    if (autoScroll.isPlaying()) {
      autoScroll.stop();
      setIsPlaying(false);
    } else {
      autoScroll.play();
      setIsPlaying(true);
    }
  }, [emblaApi]);

  return (
    <div className={outerCss}>
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          <div className="text-white" > 1 </div>
          {albums.map((src) => (
            <div className="flex-none px-1" key={src}>
              <div className="relative h-40 w-auto">
                <Image
                  src={src}
                  alt="Cover Image"
                  height={160} // 約等於 h-40
                  width={0}    // 寬度設為 0 → 讓比例由圖片原始尺寸決定
                  className="h-40 w-auto rounded object-cover"
                  unoptimized // 可選，用來略過圖片優化階段
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Control  */}
      <div className="hidden">
        <div className="mt-4 flex items-center justify-between">
          <div className="flex gap-2">
            <PrevButton
              onClick={onPrevButtonClick}
              disabled={prevBtnDisabled}
            />
            <NextButton
              onClick={onNextButtonClick}
              disabled={nextBtnDisabled}
            />
          </div>
          <button
            onClick={toggleAutoplay}
            className="rounded-full border px-4 py-1"
            type="button"
          >
            {isPlaying ? "Stop" : "Start"}
          </button>
        </div>
      </div>
    </div>
  );
}
